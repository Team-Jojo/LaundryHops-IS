const { Booking, Payment, Service, User, sequelize } = require('../models');
const { BOOKING_STATUSES } = require('../constants');
const { createError, todayStr, isValidDate } = require('../utils/helpers');

const bookingIncludes = [
  { model: Service, as: 'service' },
  { model: Payment, as: 'payment' },
  { model: User, as: 'customer', attributes: ['id', 'full_name', 'email', 'phone'] },
];

/** GET /api/admin/bookings?status=&date=&user_id= — admin */
exports.listBookings = async (req, res, next) => {
  try {
    const where = {};
    const { status, date, user_id } = req.query;

    if (status) {
      if (!BOOKING_STATUSES.includes(status)) {
        return next(createError(400, `status must be one of: ${BOOKING_STATUSES.join(', ')}.`));
      }
      where.status = status;
    }
    if (date) {
      if (!isValidDate(date)) {
        return next(createError(400, 'date must be a valid date in YYYY-MM-DD format.'));
      }
      where.delivery_date = date;
    }
    if (user_id) {
      const uid = Number(user_id);
      if (!Number.isInteger(uid) || uid <= 0) {
        return next(createError(400, 'user_id must be a valid integer.'));
      }
      where.user_id = uid;
    }

    const bookings = await Booking.findAll({
      where,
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

/** GET /api/admin/stats — admin (dashboard numbers) */
exports.stats = async (req, res, next) => {
  try {
    const [[dashboard], statusCountsRaw] = await Promise.all([
      sequelize.query('SELECT * FROM vw_admin_dashboard', { type: sequelize.QueryTypes.SELECT }),
      Booking.findAll({
        attributes: ['status', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
        group: ['status'],
      }),
    ]);

    const byStatus = {};
    BOOKING_STATUSES.forEach((s) => {
      byStatus[s] = 0;
    });
    statusCountsRaw.forEach((row) => {
      byStatus[row.status] = Number(row.count);
    });

    return res.json({
      totals: {
        customers: Number(dashboard.total_customers),
        services: Number(dashboard.total_services),
        bookings: Number(dashboard.total_bookings),
        revenue: Number(dashboard.total_revenue) || 0,
        pendingPayments: Number(dashboard.pending_payments) || 0,
        todayBookings: Number(dashboard.today_bookings),
      },
      byStatus,
    });
  } catch (err) {
    return next(err);
  }
};

/** GET /api/users — admin (customer list with booking counts + lifetime value) */
exports.listUsers = async (req, res, next) => {
  try {
    const users = await sequelize.query(
      `SELECT user_id AS id, full_name, email, phone, address, created_at,
              total_bookings, active_bookings, lifetime_value, last_booking_date
       FROM vw_customer_booking_summary
       ORDER BY created_at DESC`,
      { type: sequelize.QueryTypes.SELECT }
    );

    return res.json({
      users: users.map((u) => ({
        ...u,
        booking_count: Number(u.total_bookings),
        total_bookings: Number(u.total_bookings),
        active_bookings: Number(u.active_bookings),
        lifetime_value: Number(u.lifetime_value),
      })),
    });
  } catch (err) {
    return next(err);
  }
};

/** GET /api/admin/revenue?start=&end= — admin (revenue summary + daily breakdown) */
exports.revenue = async (req, res, next) => {
  try {
    const today = todayStr();
    const start = req.query.start || req.query.from || today;
    const end = req.query.end || req.query.to || today;

    if (!isValidDate(start) || !isValidDate(end)) {
      return next(createError(400, 'start and end must be valid dates (YYYY-MM-DD).'));
    }
    if (start > end) {
      return next(createError(400, 'start must be on or before end.'));
    }

    const [totalRow] = await sequelize.query('SELECT fn_revenue_between($1::date, $2::date) AS total', {
      bind: [start, end],
      type: sequelize.QueryTypes.SELECT,
    });
    const daily = await sequelize.query(
      `SELECT revenue_date, method, payment_count, total_amount
       FROM vw_daily_revenue
       WHERE revenue_date BETWEEN $1::date AND $2::date
       ORDER BY revenue_date ASC`,
      { bind: [start, end], type: sequelize.QueryTypes.SELECT }
    );

    return res.json({
      start,
      end,
      total: Number(totalRow.total) || 0,
      daily: daily.map((row) => ({
        date: row.revenue_date,
        method: row.method,
        payment_count: Number(row.payment_count),
        total_amount: Number(row.total_amount),
      })),
    });
  } catch (err) {
    return next(err);
  }
};

/** GET /api/admin/audit-logs?table=&record_id=&limit= — admin */
exports.auditLogs = async (req, res, next) => {
  try {
    const { table, record_id, action, actor, from, to } = req.query;
    const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 200);

    const where = [];
    const replacements = { limit };
    if (table) {
      where.push('a.table_name = :table');
      replacements.table = table;
    }
    if (record_id !== undefined) {
      const rid = Number(record_id);
      if (!Number.isInteger(rid) || rid <= 0) {
        return next(createError(400, 'record_id must be a valid integer.'));
      }
      where.push('a.record_id = :record_id');
      replacements.record_id = rid;
    }
    if (action) {
      const normalizedAction = String(action).toUpperCase();
      if (!['INSERT', 'UPDATE', 'DELETE'].includes(normalizedAction)) {
        return next(createError(400, 'action must be INSERT, UPDATE, or DELETE.'));
      }
      where.push('a.action = :action');
      replacements.action = normalizedAction;
    }
    if (actor) {
      const actorId = Number(actor);
      if (!Number.isInteger(actorId) || actorId <= 0) {
        return next(createError(400, 'actor must be a valid user id.'));
      }
      where.push('a.changed_by = :actor');
      replacements.actor = actorId;
    }
    if (from) {
      if (!isValidDate(from)) return next(createError(400, 'from must be a valid date in YYYY-MM-DD format.'));
      where.push('a.changed_at >= :from');
      replacements.from = `${from}T00:00:00.000Z`;
    }
    if (to) {
      if (!isValidDate(to)) return next(createError(400, 'to must be a valid date in YYYY-MM-DD format.'));
      where.push('a.changed_at < (:to::date + INTERVAL \'1 day\')');
      replacements.to = to;
    }

    const logs = await sequelize.query(
      `SELECT a.id, a.table_name, a.record_id, a.action, a.old_data, a.new_data,
              a.changed_by, a.changed_at, u.full_name AS changed_by_name
       FROM audit_logs a
       LEFT JOIN users u ON u.id = a.changed_by
       ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
       ORDER BY a.changed_at DESC, a.id DESC
       LIMIT :limit`,
      { replacements, type: sequelize.QueryTypes.SELECT }
    );

    return res.json({ logs, count: logs.length });
  } catch (err) {
    return next(err);
  }
};
