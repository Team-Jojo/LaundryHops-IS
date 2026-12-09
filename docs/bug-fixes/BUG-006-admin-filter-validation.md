# BUG-006 — Admin booking filters were not validated

| Field | Value |
|---|---|
| ID | BUG-006 |
| Severity | Minor |
| Component | Backend API — `adminController.listBookings` |
| Status | Fixed in working tree (uncommitted) |
| Found | 2026-12-09 |
| Reporter | Christian (Backend Developer) |

## Summary

`GET /api/admin/bookings?status=&date=&user_id=` passed every query value
directly into the Sequelize `where` clause. Invalid values (unknown status, an
invalid date, a non-numeric user id) reached PostgreSQL and produced database
errors. Combined with the old error handler ([BUG-002](BUG-002-database-error-mapping.md)),
clients received `500` responses with raw SQL messages.

## Evidence (before fix)

| Request | Result before |
|---|---|
| `GET /api/admin/bookings?status=bogus` | PostgreSQL enum error → `500` with raw message |
| `GET /api/admin/bookings?date=not-a-date` | `invalid input syntax for type date` → `500` |
| `GET /api/admin/bookings?user_id=abc` | `invalid input syntax for integer` → `500` |

## Root cause

```js
// before
if (status) where.status = status;
if (date) where.delivery_date = date;
if (user_id) where.user_id = user_id;
```

No type, format, or allow-list checks were applied before querying.

## Fix

**File:** `backend/src/controllers/adminController.js`

- `status` must be one of `BOOKING_STATUSES`
  (`pending, confirmed, received, washing, ready, delivered, claimed, cancelled`).
- `date` must be a real calendar date in `YYYY-MM-DD` (reuses `isValidDate`, so
  `2027-02-31` is also rejected — see [BUG-001](BUG-001-impossible-calendar-dates.md)).
- `user_id` must be a positive integer and is converted to a number.

Invalid input returns `400` with a specific message instead of hitting the DB.

## Verification (after fix)

| Request | Result after |
|---|---|
| `?status=bogus` | `400` — `status must be one of: pending, confirmed, …` |
| `?date=2027-13-99` | `400` — `date must be a valid date in YYYY-MM-DD format.` |
| `?date=2027-02-31` | `400` — same |
| `?user_id=abc` | `400` — `user_id must be a valid integer.` |
| `?status=pending&date=2027-06-15&user_id=1` | `200` with matching bookings |

Smoke test still passes (`30 passed, 0 failed`), including the admin booking list
used by the dashboard.

## Behavior changes / notes

- Unsupported filter values now fail before the query; previously they produced a
  server error.
- The fix only covers booking filters. Other admin endpoints (`stats`,
  `listUsers`) take no query filters, so no change was needed there.
