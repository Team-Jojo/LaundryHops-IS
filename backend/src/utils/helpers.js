'use strict';

/** Create an Error carrying an HTTP status code. */
exports.createError = (status, message) => {
  const err = new Error(message);
  err.status = status;
  return err;
};

/** Today's date as 'YYYY-MM-DD' (local time). */
exports.todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
};

/** Strict 'YYYY-MM-DD' string check. */
exports.isDateStr = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);

/** Real, existing calendar date (e.g. rejects 2026-02-31, which JS would roll to Mar 3). */
exports.isValidDate = (v) => {
  if (!exports.isDateStr(v)) return false;
  const [y, m, d] = v.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
};
