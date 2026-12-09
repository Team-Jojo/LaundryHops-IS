const { sequelize, Booking, Service, Payment, User } = require('../models');
const {
  TIME_SLOTS,
  SLOT_CAPACITY,
  BOOKING_STATUSES,
} = require('../constants');
const {
  createError,
  todayStr,
  isDateStr,
  isValidDate,
} = require('../utils/helpers');

const bookingIncludes = [
  { model: Service, as: 'service' },
  { model: Payment, as: 'payment' },
  { model: User, as: 'customer', attributes: ['id', 'full_name', 'email', 'phone', 'address'] },
];

/** GET /api/bookings/slots?date=YYYY-MM-DD — protected */
exports.getSlots = async (req, res, next) => {
  try {
    const { date } = req.query;
    if (!isDateStr(date) || !isValidDate(date)) {
      return next(createError(400, 'Query param "date" must be a valid date (YYYY-MM-DD).'));
    }
    if (date < todayStr()) {
      return next(createError(400, 'Date cannot be in the past.'));
    }

    const [rows] = await sequelize.query(
      'SELECT time_slot, booked, capacity, available FROM fn_available_slots($1::date)',
      { bind: [date] }
    );
    const slots = rows.map((row) => ({
      slot: row.time_slot,
      booked: Number(row.booked),
      capacity: Number(row.capacity),
      available: row.available,
    }));

    return res.json({ date, capacity: SLOT_CAPACITY, slots });
  } catch (err) {
    return next(err);
  }
};

/** POST /api/bookings — protected */
exports.create = async (req, res, next) => {
  try {
    const { service_id, quantity, delivery_date, time_slot, notes } = req.body || {};

    if (!service_id || !quantity || !delivery_date || !time_slot) {
      return next(
        createError(400, 'service_id, quantity, delivery_date and time_slot are required.')
      );
    }
    if (!isDateStr(delivery_date) || !isValidDate(delivery_date)) {
      return next(createError(400, 'delivery_date must be a valid date (YYYY-MM-DD).'));
    }
    if (delivery_date < todayStr()) {
      return next(createError(400, 'delivery_date cannot be in the past.'));
    }
    if (!TIME_SLOTS.includes(time_slot)) {
      return next(createError(400, `time_slot must be one of: ${TIME_SLOTS.join(', ')}.`));
    }
    const qty = Number(quantity);
    if (!Number.isFinite(qty) || qty < 0.5) {
      return next(createError(400, 'quantity must be at least 0.5.'));
    }
    const svcId = Number(service_id);
    if (!Number.isInteger(svcId) || svcId <= 0) {
      return next(createError(400, 'service_id must be a valid integer.'));
    }

    const trimmedNotes = typeof notes === 'string' ? notes.trim() : null;

    // sp_create_booking locks the slot, validates capacity/availability, computes
    // the total through fn_calc_booking_total, and inserts booking + payment atomically.
    const [rows] = await sequelize.transaction(async (transaction) => {
      return sequelize.query(
        'CALL sp_create_booking($1::int, $2::int, $3::numeric, $4::date, $5::varchar, $6::text, NULL)',
        { bind: [req.user.id, svcId, qty, delivery_date, time_slot, trimmedNotes], transaction }
      );
    });

    const bookingId = rows[0] && rows[0].p_booking_id;
    const full = await Booking.findByPk(bookingId, { include: bookingIncludes });

    return res.status(201).json({
      message: 'Booking created. Please deliver your laundry on the scheduled date and slot.',
      booking: full,
    });
  } catch (err) {
    return next(err);
  }
};

/** GET /api/bookings — protected (own bookings) */
exports.listMine = async (req, res, next) => {
  try {
    const bookings = await Booking.findAll({
      where: { user_id: req.user.id },
      include: bookingIncludes,
      order: [
        ['delivery_date', 'DESC'],
        ['id', 'DESC'],
      ],
    });
    return res.json({ bookings });
  } catch (err) {
    return next(err);
  }
};

/** GET /api/bookings/:id — owner or admin */
exports.detail = async (req, res, next) => {
  try {
    const booking = await Booking.findByPk(req.params.id, { include: bookingIncludes });
    if (!booking) return next(createError(404, 'Booking not found.'));

    const isOwner = booking.user_id === req.user.id;
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin) {
      return next(createError(403, 'You can only view your own bookings.'));
    }

    return res.json({ booking });
  } catch (err) {
    return next(err);
  }
};

/** PATCH /api/bookings/:id/cancel — owner (pending only) or admin */
exports.cancel = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return next(createError(400, 'Invalid booking id.'));

    await sequelize.transaction(async (transaction) => {
      await sequelize.query('CALL sp_cancel_booking($1::int, $2::int, $3::varchar)', {
        bind: [id, req.user.id, req.user.role],
        transaction,
      });
    });

    const full = await Booking.findByPk(id, { include: bookingIncludes });
    return res.json({ message: 'Booking cancelled.', booking: full });
  } catch (err) {
    return next(err);
  }
};

/** PATCH /api/bookings/:id/status — admin */
exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body || {};
    if (!status) return next(createError(400, 'status is required.'));
    if (!BOOKING_STATUSES.includes(status)) {
      return next(createError(400, `status must be one of: ${BOOKING_STATUSES.join(', ')}.`));
    }
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return next(createError(400, 'Invalid booking id.'));

    await sequelize.transaction(async (transaction) => {
      await sequelize.query('CALL sp_advance_booking_status($1::int, $2::varchar, $3::int)', {
        bind: [id, status, req.user.id],
        transaction,
      });
    });

    const full = await Booking.findByPk(id, { include: bookingIncludes });
    return res.json({ message: `Booking marked as ${status}.`, booking: full });
  } catch (err) {
    return next(err);
  }
};

/** GET /api/bookings/:id/history — owner or admin */
exports.history = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return next(createError(400, 'Invalid booking id.'));

    const booking = await Booking.findByPk(id, { attributes: ['id', 'user_id'] });
    if (!booking) return next(createError(404, 'Booking not found.'));

    const isOwner = booking.user_id === req.user.id;
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin) {
      return next(createError(403, 'You can only view your own bookings.'));
    }

    const [rows] = await sequelize.query(
      `SELECT h.id, h.booking_id, h.old_status, h.new_status, h.changed_by,
              h.changed_at, h.note, u.full_name AS changed_by_name
       FROM booking_status_history h
       LEFT JOIN users u ON u.id = h.changed_by
       WHERE h.booking_id = $1
       ORDER BY h.changed_at ASC, h.id ASC`,
      { bind: [id] }
    );

    return res.json({ booking_id: id, history: rows });
  } catch (err) {
    return next(err);
  }
};
