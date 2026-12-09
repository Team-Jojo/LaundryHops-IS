# BUG-001 — Impossible calendar dates caused `500` errors

| Field | Value |
|---|---|
| ID | BUG-001 |
| Severity | Major |
| Component | Backend API — date validation |
| Status | Fixed in working tree (uncommitted) |
| Found | 2026-12-09 |
| Reporter | Christian (Backend Developer) |

## Summary

`isValidDate()` only checked that `new Date(value)` was not `NaN`. JavaScript
normalizes impossible dates instead of rejecting them, so `2027-02-31` became
`2027-03-03`. The value passed validation, then the PostgreSQL driver rejected it
with `invalid input syntax for type date: "Invalid date"`, which surfaced as a
`500` response.

## Environment

- API: `http://localhost:5000`, Express 4 + Sequelize 6 + PostgreSQL
- Accounts: seeded customer `juan@example.com`, seeded admin `admin@laundryhops.com`
- Current date during scan: 2026-12-09

## Steps to reproduce (before fix)

1. Log in as a customer and copy the token.
2. Call the slot endpoint with an impossible **future** date:

   ```http
   GET /api/bookings/slots?date=2027-02-31
   Authorization: Bearer <customer token>
   ```

3. Call booking creation with the same date:

   ```http
   POST /api/bookings
   Authorization: Bearer <customer token>
   Content-Type: application/json

   {
     "service_id": 1,
     "quantity": 1,
     "delivery_date": "2027-02-31",
     "time_slot": "09:00-11:00"
   }
   ```

### Actual result (before fix)

```json
HTTP 500
{ "message": "invalid input syntax for type date: \"Invalid date\"" }
```

The same `500` occurred for both the slots endpoint and booking creation.

### Expected result

```json
HTTP 400
{ "message": "Query param \"date\" must be a valid date (YYYY-MM-DD)." }
```

## Root cause

```js
// backend/src/utils/helpers.js (before)
exports.isValidDate = (v) =>
  exports.isDateStr(v) && !Number.isNaN(new Date(`${v}T00:00:00`).getTime());
```

`new Date('2027-02-31T00:00:00')` is a valid `Date` object (March 3, 2027), so the
check returned `true`. The frontend/API then forwarded the original string
`2027-02-31` to Sequelize, which produced an invalid `DATEONLY` value.

Past impossible dates were accidentally caught by the "date cannot be in the past"
check, hiding the bug; future impossible dates exposed it.

## Fix

**File:** `backend/src/utils/helpers.js`

```js
/** Real, existing calendar date (e.g. rejects 2026-02-31, which JS would roll to Mar 3). */
exports.isValidDate = (v) => {
  if (!exports.isDateStr(v)) return false;
  const [y, m, d] = v.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
};
```

The parsed components are compared back to the input, so any rollover (day or
month) is rejected.

Related message cleanup:

- `GET /api/bookings/slots` now returns
  `Query param "date" must be a valid date (YYYY-MM-DD).` when validation fails
  (`backend/src/controllers/bookingController.js`).
- `POST /api/bookings` already returned
  `delivery_date must be a valid date (YYYY-MM-DD).`

## Verification (after fix)

| Request | Result |
|---|---|
| `GET /api/bookings/slots?date=2027-02-31` | `400` — `Query param "date" must be a valid date (YYYY-MM-DD).` |
| `POST /api/bookings` with `delivery_date: "2027-02-31"` | `400` — `delivery_date must be a valid date (YYYY-MM-DD).` |
| Normal date (e.g. `2027-06-15`) | works, slots returned |
| Leap day `2028-02-29` | accepted (valid calendar date) |
| Non-leap `2027-02-29` | rejected |

## Behavior changes / notes

- Impossible dates now fail fast with `400` instead of reaching the database.
- The validator uses UTC date components intentionally; it validates the calendar
  date itself, independent of server timezone.
