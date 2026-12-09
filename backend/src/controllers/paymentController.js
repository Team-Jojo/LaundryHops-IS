const { Booking, Payment, Service, User, sequelize } = require('../models');
const { createError } = require('../utils/helpers');

const paymentIncludes = [
  {
    model: Booking,
    as: 'booking',
    include: [
      { model: Service, as: 'service' },
      {
        model: User,
        as: 'customer',
        attributes: ['id', 'full_name', 'email', 'phone', 'address'],
      },
    ],
  },
];

/** GET /api/payments?status= — admin */
exports.list = async (req, res, next) => {
  try {
    const where = {};
    if (req.query.status) where.status = req.query.status;

    const payments = await Payment.findAll({
      where,
      include: paymentIncludes,
      order: [['id', 'DESC']],
    });
    return res.json({ payments });
  } catch (err) {
    return next(err);
  }
};

/** GET /api/payments/:id — admin (receipt data) */
exports.detail = async (req, res, next) => {
  try {
    const payment = await Payment.findByPk(req.params.id, { include: paymentIncludes });
    if (!payment) return next(createError(404, 'Payment not found.'));
    return res.json({ payment });
  } catch (err) {
    return next(err);
  }
};

/** PATCH /api/payments/:id — admin, marks as paid (cash on claim) */
exports.markPaid = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return next(createError(400, 'Invalid payment id.'));

    await sequelize.transaction(async (transaction) => {
      await sequelize.query('CALL sp_record_payment($1::int, $2::int)', {
        bind: [id, req.user.id],
        transaction,
      });
    });

    const full = await Payment.findByPk(id, { include: paymentIncludes });
    return res.json({ message: 'Payment recorded.', payment: full });
  } catch (err) {
    return next(err);
  }
};
