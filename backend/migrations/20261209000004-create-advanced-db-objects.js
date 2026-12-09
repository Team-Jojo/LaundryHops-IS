'use strict';

/**
 * Advanced database layer: the 5 user-defined functions, 5 stored procedures,
 * 5 triggers, and 5 views described in the corrected project proposal.
 *
 * All write procedures set `app.current_user_id` so the shared audit trigger and
 * the status-history trigger can attribute the change to the authenticated user.
 */

const UP_SQL = `
-- ---------------------------------------------------------------------------
-- User-defined functions
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION fn_calc_booking_total(p_service_id INTEGER, p_quantity NUMERIC)
RETURNS NUMERIC(10,2) AS $$
DECLARE
  v_price NUMERIC(10,2);
  v_available BOOLEAN;
BEGIN
  IF p_quantity IS NULL OR p_quantity < 0.5 THEN
    RAISE EXCEPTION 'quantity must be at least 0.5' USING ERRCODE = 'LH400';
  END IF;

  SELECT price, is_available INTO v_price, v_available
  FROM services
  WHERE id = p_service_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Service not found.' USING ERRCODE = 'LH404';
  END IF;
  IF NOT v_available THEN
    RAISE EXCEPTION 'This service is currently unavailable.' USING ERRCODE = 'LH400';
  END IF;

  RETURN ROUND(v_price * p_quantity, 2);
END;
$$ LANGUAGE plpgsql STABLE;

CREATE OR REPLACE FUNCTION fn_available_slots(p_date DATE)
RETURNS TABLE(time_slot VARCHAR, booked INTEGER, capacity INTEGER, available BOOLEAN) AS $$
BEGIN
  RETURN QUERY
  SELECT s.slot::VARCHAR,
         COALESCE(b.booked, 0)::INTEGER,
         5,
         (COALESCE(b.booked, 0) < 5)
  FROM (VALUES ('09:00-11:00'), ('13:00-15:00'), ('16:00-18:00')) AS s(slot)
  LEFT JOIN (
    SELECT bk.time_slot::VARCHAR AS slot, COUNT(*)::INTEGER AS booked
    FROM bookings bk
    WHERE bk.delivery_date = p_date
      AND bk.status <> 'cancelled'
    GROUP BY bk.time_slot
  ) b ON b.slot = s.slot
  ORDER BY s.slot;
END;
$$ LANGUAGE plpgsql STABLE;

CREATE OR REPLACE FUNCTION fn_is_payable(p_status VARCHAR)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN p_status IN ('ready', 'delivered', 'claimed');
END;
$$ LANGUAGE plpgsql IMMUTABLE;

CREATE OR REPLACE FUNCTION fn_customer_booking_summary(p_user_id INTEGER)
RETURNS TABLE(
  total_bookings BIGINT,
  active_bookings BIGINT,
  lifetime_value NUMERIC,
  last_booking_date DATE
) AS $$
BEGIN
  RETURN QUERY
  SELECT COUNT(b.id)::BIGINT,
         COUNT(b.id) FILTER (
           WHERE b.status NOT IN ('delivered', 'claimed', 'cancelled')
         )::BIGINT,
         COALESCE(SUM(p.amount) FILTER (WHERE p.status = 'paid'), 0)::NUMERIC,
         MAX(b.delivery_date)
  FROM bookings b
  LEFT JOIN payments p ON p.booking_id = b.id
  WHERE b.user_id = p_user_id;
END;
$$ LANGUAGE plpgsql STABLE;

CREATE OR REPLACE FUNCTION fn_revenue_between(p_start DATE, p_end DATE)
RETURNS NUMERIC(12,2) AS $$
BEGIN
  RETURN COALESCE((
    SELECT SUM(p.amount)
    FROM payments p
    WHERE p.status = 'paid'
      AND p.paid_at IS NOT NULL
      AND p.paid_at::date BETWEEN p_start AND p_end
  ), 0)::NUMERIC(12,2);
END;
$$ LANGUAGE plpgsql STABLE;

-- ---------------------------------------------------------------------------
-- Shared trigger functions
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION fn_write_audit()
RETURNS TRIGGER AS $$
DECLARE
  v_old JSONB;
  v_new JSONB;
  v_record_id BIGINT;
  v_actor INTEGER;
BEGIN
  IF TG_OP = 'DELETE' THEN
    v_old := to_jsonb(OLD);
    v_new := NULL;
    v_record_id := (to_jsonb(OLD)->>'id')::BIGINT;
  ELSIF TG_OP = 'INSERT' THEN
    v_old := NULL;
    v_new := to_jsonb(NEW);
    v_record_id := (to_jsonb(NEW)->>'id')::BIGINT;
  ELSE
    v_old := to_jsonb(OLD);
    v_new := to_jsonb(NEW);
    v_record_id := (to_jsonb(NEW)->>'id')::BIGINT;
  END IF;

  BEGIN
    v_actor := NULLIF(current_setting('app.current_user_id', true), '')::INTEGER;
  EXCEPTION WHEN OTHERS THEN
    v_actor := NULL;
  END;

  INSERT INTO audit_logs (table_name, record_id, action, old_data, new_data, changed_by, changed_at)
  VALUES (TG_TABLE_NAME, v_record_id, TG_OP, v_old, v_new, v_actor, NOW());

  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_bookings_validate_and_price()
RETURNS TRIGGER AS $$
DECLARE
  v_price NUMERIC(10,2);
  v_available BOOLEAN;
BEGIN
  IF NEW.quantity IS NULL OR NEW.quantity < 0.5 THEN
    RAISE EXCEPTION 'quantity must be at least 0.5' USING ERRCODE = 'LH400';
  END IF;
  IF NEW.delivery_date < CURRENT_DATE THEN
    RAISE EXCEPTION 'delivery_date cannot be in the past.' USING ERRCODE = 'LH400';
  END IF;

  SELECT price, is_available INTO v_price, v_available
  FROM services
  WHERE id = NEW.service_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Service not found.' USING ERRCODE = 'LH404';
  END IF;
  IF NOT v_available THEN
    RAISE EXCEPTION 'This service is currently unavailable.' USING ERRCODE = 'LH400';
  END IF;

  NEW.total_amount := ROUND(v_price * NEW.quantity, 2);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_bookings_status_history()
RETURNS TRIGGER AS $$
DECLARE
  v_actor INTEGER;
BEGIN
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    BEGIN
      v_actor := NULLIF(current_setting('app.current_user_id', true), '')::INTEGER;
    EXCEPTION WHEN OTHERS THEN
      v_actor := NULL;
    END;

    INSERT INTO booking_status_history (booking_id, old_status, new_status, changed_by, changed_at)
    VALUES (NEW.id, OLD.status::text, NEW.status::text, v_actor, NOW());
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- ---------------------------------------------------------------------------
-- Stored procedures
-- ---------------------------------------------------------------------------

CREATE OR REPLACE PROCEDURE sp_create_booking(
  p_user_id INTEGER,
  p_service_id INTEGER,
  p_quantity NUMERIC,
  p_delivery_date DATE,
  p_time_slot VARCHAR,
  p_notes TEXT,
  OUT p_booking_id INTEGER
)
LANGUAGE plpgsql
AS $$
DECLARE
  v_available BOOLEAN;
  v_total NUMERIC(10,2);
  v_booked INTEGER;
BEGIN
  IF p_quantity IS NULL OR p_quantity < 0.5 THEN
    RAISE EXCEPTION 'quantity must be at least 0.5' USING ERRCODE = 'LH400';
  END IF;
  IF p_delivery_date < CURRENT_DATE THEN
    RAISE EXCEPTION 'delivery_date cannot be in the past.' USING ERRCODE = 'LH400';
  END IF;
  IF p_time_slot NOT IN ('09:00-11:00', '13:00-15:00', '16:00-18:00') THEN
    RAISE EXCEPTION 'time_slot must be one of the fixed drop-off windows.' USING ERRCODE = 'LH400';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext('slot:' || p_delivery_date::text || ':' || p_time_slot));

  SELECT is_available INTO v_available
  FROM services
  WHERE id = p_service_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Service not found.' USING ERRCODE = 'LH404';
  END IF;
  IF NOT v_available THEN
    RAISE EXCEPTION 'This service is currently unavailable.' USING ERRCODE = 'LH400';
  END IF;

  SELECT COUNT(*) INTO v_booked
  FROM bookings
  WHERE delivery_date = p_delivery_date
    AND time_slot = p_time_slot::enum_bookings_time_slot
    AND status <> 'cancelled';

  IF v_booked >= 5 THEN
    RAISE EXCEPTION 'The % slot is full on %. Please pick another slot.', p_time_slot, p_delivery_date
      USING ERRCODE = 'LH409';
  END IF;

  v_total := fn_calc_booking_total(p_service_id, p_quantity);

  PERFORM set_config('app.current_user_id', p_user_id::text, true);

  INSERT INTO bookings (
    user_id, service_id, quantity, delivery_date, time_slot, status, total_amount, notes, created_at, updated_at
  )
  VALUES (
    p_user_id, p_service_id, p_quantity, p_delivery_date,
    p_time_slot::enum_bookings_time_slot, 'pending', v_total, NULLIF(p_notes, ''), NOW(), NOW()
  )
  RETURNING id INTO p_booking_id;

  INSERT INTO payments (booking_id, amount, method, status, created_at, updated_at)
  VALUES (p_booking_id, v_total, 'cash', 'unpaid', NOW(), NOW());
END;
$$;

CREATE OR REPLACE PROCEDURE sp_cancel_booking(
  p_booking_id INTEGER,
  p_actor_id INTEGER,
  p_actor_role VARCHAR
)
LANGUAGE plpgsql
AS $$
DECLARE
  v_booking bookings%ROWTYPE;
BEGIN
  SELECT * INTO v_booking FROM bookings WHERE id = p_booking_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Booking not found.' USING ERRCODE = 'LH404';
  END IF;

  IF v_booking.user_id <> p_actor_id AND p_actor_role <> 'admin' THEN
    RAISE EXCEPTION 'You can only cancel your own bookings.' USING ERRCODE = 'LH403';
  END IF;
  IF v_booking.status <> 'pending' THEN
    RAISE EXCEPTION 'Only pending bookings can be cancelled (current status: %).', v_booking.status
      USING ERRCODE = 'LH409';
  END IF;

  PERFORM set_config('app.current_user_id', p_actor_id::text, true);
  UPDATE bookings SET status = 'cancelled', updated_at = NOW() WHERE id = p_booking_id;
  DELETE FROM payments WHERE booking_id = p_booking_id;
END;
$$;

CREATE OR REPLACE PROCEDURE sp_advance_booking_status(
  p_booking_id INTEGER,
  p_new_status VARCHAR,
  p_actor_id INTEGER
)
LANGUAGE plpgsql
AS $$
DECLARE
  v_current VARCHAR(20);
  v_allowed BOOLEAN;
BEGIN
  SELECT status::text INTO v_current FROM bookings WHERE id = p_booking_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Booking not found.' USING ERRCODE = 'LH404';
  END IF;

  v_allowed := CASE v_current
    WHEN 'pending'   THEN p_new_status IN ('confirmed', 'cancelled')
    WHEN 'confirmed' THEN p_new_status IN ('received', 'cancelled')
    WHEN 'received'  THEN p_new_status = 'washing'
    WHEN 'washing'   THEN p_new_status = 'ready'
    WHEN 'ready'     THEN p_new_status IN ('delivered', 'claimed')
    ELSE FALSE
  END;

  IF NOT v_allowed THEN
    IF v_current IN ('delivered', 'claimed', 'cancelled') THEN
      RAISE EXCEPTION 'Booking is already in a final state (%).', v_current USING ERRCODE = 'LH409';
    END IF;
    RAISE EXCEPTION 'Cannot move from "%" to "%".', v_current, p_new_status USING ERRCODE = 'LH400';
  END IF;

  PERFORM set_config('app.current_user_id', p_actor_id::text, true);
  UPDATE bookings SET status = p_new_status::enum_bookings_status, updated_at = NOW()
  WHERE id = p_booking_id;
END;
$$;

CREATE OR REPLACE PROCEDURE sp_record_payment(
  p_payment_id INTEGER,
  p_actor_id INTEGER
)
LANGUAGE plpgsql
AS $$
DECLARE
  v_booking_id INTEGER;
  v_pay_status enum_payments_status;
  v_booking_status enum_bookings_status;
BEGIN
  SELECT booking_id, status INTO v_booking_id, v_pay_status
  FROM payments WHERE id = p_payment_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Payment not found.' USING ERRCODE = 'LH404';
  END IF;
  IF v_pay_status = 'paid' THEN
    RAISE EXCEPTION 'Payment is already marked as paid.' USING ERRCODE = 'LH409';
  END IF;

  SELECT status INTO v_booking_status FROM bookings WHERE id = v_booking_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Booking for this payment not found.' USING ERRCODE = 'LH404';
  END IF;
  IF NOT fn_is_payable(v_booking_status::text) THEN
    RAISE EXCEPTION 'Payment can only be recorded once the booking is ready, delivered or claimed (current status: %).', v_booking_status
      USING ERRCODE = 'LH409';
  END IF;

  PERFORM set_config('app.current_user_id', p_actor_id::text, true);
  UPDATE payments SET status = 'paid', paid_at = NOW(), updated_at = NOW() WHERE id = p_payment_id;
END;
$$;

CREATE OR REPLACE PROCEDURE sp_delete_or_archive_service(
  p_service_id INTEGER,
  p_actor_id INTEGER,
  OUT p_result VARCHAR
)
LANGUAGE plpgsql
AS $$
DECLARE
  v_booking_count INTEGER;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM services WHERE id = p_service_id) THEN
    RAISE EXCEPTION 'Service not found.' USING ERRCODE = 'LH404';
  END IF;

  PERFORM set_config('app.current_user_id', p_actor_id::text, true);

  SELECT COUNT(*) INTO v_booking_count FROM bookings WHERE service_id = p_service_id;

  IF v_booking_count > 0 THEN
    UPDATE services SET is_available = FALSE, updated_at = NOW() WHERE id = p_service_id;
    p_result := 'archived';
  ELSE
    DELETE FROM services WHERE id = p_service_id;
    p_result := 'deleted';
  END IF;
END;
$$;

-- ---------------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------------

DROP TRIGGER IF EXISTS trg_bookings_audit ON bookings;
CREATE TRIGGER trg_bookings_audit
AFTER INSERT OR UPDATE OR DELETE ON bookings
FOR EACH ROW EXECUTE FUNCTION fn_write_audit();

DROP TRIGGER IF EXISTS trg_payments_audit ON payments;
CREATE TRIGGER trg_payments_audit
AFTER INSERT OR UPDATE OR DELETE ON payments
FOR EACH ROW EXECUTE FUNCTION fn_write_audit();

DROP TRIGGER IF EXISTS trg_services_audit ON services;
CREATE TRIGGER trg_services_audit
AFTER INSERT OR UPDATE OR DELETE ON services
FOR EACH ROW EXECUTE FUNCTION fn_write_audit();

DROP TRIGGER IF EXISTS trg_bookings_validate_and_price ON bookings;
CREATE TRIGGER trg_bookings_validate_and_price
BEFORE INSERT OR UPDATE OF service_id, quantity ON bookings
FOR EACH ROW EXECUTE FUNCTION fn_bookings_validate_and_price();

DROP TRIGGER IF EXISTS trg_bookings_status_history ON bookings;
CREATE TRIGGER trg_bookings_status_history
AFTER UPDATE OF status ON bookings
FOR EACH ROW EXECUTE FUNCTION fn_bookings_status_history();

-- ---------------------------------------------------------------------------
-- Views
-- ---------------------------------------------------------------------------

CREATE OR REPLACE VIEW vw_booking_details AS
SELECT
  b.id,
  b.user_id,
  b.service_id,
  b.quantity,
  b.delivery_date,
  b.time_slot,
  b.status,
  b.total_amount,
  b.notes,
  b.created_at,
  b.updated_at,
  u.full_name AS customer_name,
  u.email AS customer_email,
  u.phone AS customer_phone,
  s.name AS service_name,
  s.price AS service_price,
  s.unit AS service_unit,
  s.is_available AS service_available,
  p.id AS payment_id,
  p.amount AS payment_amount,
  p.method AS payment_method,
  p.status AS payment_status,
  p.paid_at
FROM bookings b
JOIN users u ON u.id = b.user_id
JOIN services s ON s.id = b.service_id
LEFT JOIN payments p ON p.booking_id = b.id;

CREATE OR REPLACE VIEW vw_slot_availability AS
WITH days AS (
  SELECT (generate_series(CURRENT_DATE, CURRENT_DATE + INTERVAL '30 days', INTERVAL '1 day'))::date AS delivery_date
)
SELECT
  d.delivery_date,
  s.slot::VARCHAR AS time_slot,
  COALESCE(b.booked, 0)::INTEGER AS booked,
  5 AS capacity,
  (COALESCE(b.booked, 0) < 5) AS available
FROM days d
CROSS JOIN (VALUES ('09:00-11:00'), ('13:00-15:00'), ('16:00-18:00')) AS s(slot)
LEFT JOIN (
  SELECT bk.delivery_date, bk.time_slot::VARCHAR AS slot, COUNT(*)::INTEGER AS booked
  FROM bookings bk
  WHERE bk.status <> 'cancelled'
  GROUP BY bk.delivery_date, bk.time_slot
) b ON b.delivery_date = d.delivery_date AND b.slot = s.slot
ORDER BY d.delivery_date, s.slot;

CREATE OR REPLACE VIEW vw_customer_booking_summary AS
SELECT
  u.id AS user_id,
  u.full_name,
  u.email,
  u.phone,
  u.address,
  u.created_at,
  COUNT(b.id)::BIGINT AS total_bookings,
  COUNT(b.id) FILTER (
    WHERE b.status NOT IN ('delivered', 'claimed', 'cancelled')
  )::BIGINT AS active_bookings,
  COALESCE(SUM(p.amount) FILTER (WHERE p.status = 'paid'), 0)::NUMERIC(12,2) AS lifetime_value,
  MAX(b.delivery_date) AS last_booking_date
FROM users u
LEFT JOIN bookings b ON b.user_id = u.id
LEFT JOIN payments p ON p.booking_id = b.id
WHERE u.role = 'customer'
GROUP BY u.id, u.full_name, u.email, u.phone, u.address, u.created_at;

CREATE OR REPLACE VIEW vw_daily_revenue AS
SELECT
  p.paid_at::date AS revenue_date,
  p.method,
  COUNT(*)::BIGINT AS payment_count,
  SUM(p.amount)::NUMERIC(12,2) AS total_amount
FROM payments p
WHERE p.status = 'paid' AND p.paid_at IS NOT NULL
GROUP BY p.paid_at::date, p.method
ORDER BY p.paid_at::date DESC;

CREATE OR REPLACE VIEW vw_admin_dashboard AS
SELECT
  (SELECT COUNT(*) FROM users WHERE role = 'customer')::BIGINT AS total_customers,
  (SELECT COUNT(*) FROM services)::BIGINT AS total_services,
  (SELECT COUNT(*) FROM bookings)::BIGINT AS total_bookings,
  (SELECT COALESCE(SUM(amount), 0) FROM payments WHERE status = 'paid')::NUMERIC(12,2) AS total_revenue,
  (SELECT COALESCE(SUM(amount), 0) FROM payments WHERE status = 'unpaid')::NUMERIC(12,2) AS pending_payments,
  (SELECT COUNT(*) FROM bookings WHERE delivery_date = CURRENT_DATE AND status <> 'cancelled')::BIGINT AS today_bookings;
`;

const DOWN_SQL = `
DROP TRIGGER IF EXISTS trg_bookings_status_history ON bookings;
DROP TRIGGER IF EXISTS trg_bookings_validate_and_price ON bookings;
DROP TRIGGER IF EXISTS trg_services_audit ON services;
DROP TRIGGER IF EXISTS trg_payments_audit ON payments;
DROP TRIGGER IF EXISTS trg_bookings_audit ON bookings;

DROP VIEW IF EXISTS vw_admin_dashboard;
DROP VIEW IF EXISTS vw_daily_revenue;
DROP VIEW IF EXISTS vw_customer_booking_summary;
DROP VIEW IF EXISTS vw_slot_availability;
DROP VIEW IF EXISTS vw_booking_details;

DROP PROCEDURE IF EXISTS sp_delete_or_archive_service(INTEGER, INTEGER);
DROP PROCEDURE IF EXISTS sp_record_payment(INTEGER, INTEGER);
DROP PROCEDURE IF EXISTS sp_advance_booking_status(INTEGER, VARCHAR, INTEGER);
DROP PROCEDURE IF EXISTS sp_cancel_booking(INTEGER, INTEGER, VARCHAR);
DROP PROCEDURE IF EXISTS sp_create_booking(INTEGER, INTEGER, NUMERIC, DATE, VARCHAR, TEXT);

DROP FUNCTION IF EXISTS fn_revenue_between(DATE, DATE);
DROP FUNCTION IF EXISTS fn_customer_booking_summary(INTEGER);
DROP FUNCTION IF EXISTS fn_is_payable(VARCHAR);
DROP FUNCTION IF EXISTS fn_available_slots(DATE);
DROP FUNCTION IF EXISTS fn_calc_booking_total(INTEGER, NUMERIC);
DROP FUNCTION IF EXISTS fn_bookings_status_history();
DROP FUNCTION IF EXISTS fn_bookings_validate_and_price();
DROP FUNCTION IF EXISTS fn_write_audit();
`;

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.sequelize.query(UP_SQL);
  },

  down: async (queryInterface) => {
    await queryInterface.sequelize.query(DOWN_SQL);
  },
};
