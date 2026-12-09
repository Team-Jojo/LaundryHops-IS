/** Central error handler — always responds with JSON. */
module.exports = function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  console.error(`[error] ${req.method} ${req.originalUrl} →`, err.message);

  // Malformed JSON body from the client
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body is not valid JSON.' });
  }

  // Safe error codes raised by our PL/pgSQL functions and procedures.
  // Only map codes we control; everything else falls through to the handlers below.
  const pgCode =
    (err.parent && err.parent.code) ||
    (err.original && err.original.code) ||
    err.code;
  const pgMessage =
    (err.parent && err.parent.message) ||
    (err.original && err.original.message) ||
    err.message;

  if (pgCode) {
    const statusByCode = {
      LH400: 400,
      LH401: 401,
      LH403: 403,
      LH404: 404,
      LH409: 409,
    };
    if (statusByCode[pgCode]) {
      return res.status(statusByCode[pgCode]).json({ message: pgMessage });
    }
    if (pgCode === 'P0002') return res.status(404).json({ message: pgMessage });
    if (pgCode === '42501') return res.status(403).json({ message: pgMessage });
    if (pgCode === 'P0001') return res.status(409).json({ message: pgMessage });
    if (['22003', '22007', '22023'].includes(pgCode)) {
      return res.status(400).json({ message: pgMessage });
    }
  }

  // Sequelize validation / unique constraint errors
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      message: (err.errors && err.errors[0] && err.errors[0].message) || 'Validation error.',
    });
  }
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      message: (err.errors && err.errors[0] && err.errors[0].message) || 'A record with this value already exists.',
    });
  }
  // Foreign key violations (e.g. deleting a referenced record)
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(409).json({ message: 'This record cannot be changed because other records depend on it.' });
  }
  // DB-level invalid input (e.g. bad enum/date format that slipped past validation)
  if (err.name === 'SequelizeDatabaseError') {
    return res.status(400).json({ message: 'Invalid data provided.' });
  }

  const status = err.status || 500;
  if (status >= 500) {
    console.error(err.stack);
    return res.status(500).json({ message: 'Internal server error.' });
  }
  return res.status(status).json({ message: err.message || 'Internal server error.' });
};
