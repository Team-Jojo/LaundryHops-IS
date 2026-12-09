# Backend Bug Fixes — LaundryHops

**Owner:** Christian (Backend Developer) · **Scan date:** 2026-12-09 · **Scope:** backend API, booking/payment flow, validation, and one frontend crash path found during runtime testing.

This folder documents every fix applied after a full runtime scan of the project
(`backend/src`, `frontend/src`, live API on `http://localhost:5000`). Each document
follows the same structure: issue, evidence, root cause, fix, and verification.
Fixes are present in the working tree but **not yet committed** unless stated otherwise.

## Fix index

| ID | Severity | Area | Summary | Status |
|---|---|---|---|---|
| [BUG-001](BUG-001-impossible-calendar-dates.md) | Major | Date validation | Impossible dates such as `2027-02-31` were rolled over by JavaScript and reached PostgreSQL, producing `500` errors | Fixed |
| [BUG-002](BUG-002-database-error-mapping.md) | Major | Error handling | Unique/FK/DB errors were mapped to `400` or leaked raw SQL messages through `500` | Fixed |
| [BUG-003](BUG-003-service-validation.md) | Major | Services | `price: 0` was accepted even though the API said price must be positive; blank names/descriptions were not normalized | Fixed |
| [BUG-004](BUG-004-booking-concurrency-and-atomicity.md) | Major | Bookings | Slot-capacity check ran outside the insert transaction (overbooking race); cancel/status updates were non-atomic; invalid ids hit the DB | Fixed |
| [BUG-005](BUG-005-payment-atomicity.md) | Major | Payments | Mark-paid checked and updated payment/booking without a transaction or row locks | Fixed |
| [BUG-006](BUG-006-admin-filter-validation.md) | Minor | Admin | `status`, `date`, `user_id` filters were passed straight to PostgreSQL | Fixed |
| [BUG-007](BUG-007-frontend-booking-null-service.md) | Major | Frontend | Booking page crashed when the service request failed (`service` stayed `null` but the form rendered) | Fixed |

See [KNOWN-ISSUES.md](KNOWN-ISSUES.md) for real problems that were **found but
intentionally not changed** (security hardening, pagination, etc.).

## How the scan was done

1. **Static review** of every backend controller, middleware, model, route, and the
   frontend API/booking flow.
2. **Live API probing** against the running dev server (seeded accounts
   `admin@laundryhops.com` / `juan@example.com`) covering happy paths, negative
   cases, malformed values, and parallel requests.
3. **Concurrency test** — 7 simultaneous booking requests against a slot with
   capacity 5.
4. **Regression runs** after each fix:
   - `npm run smoke-test` → **30 passed, 0 failed**
   - Targeted Node/PowerShell probes for every fixed case (status codes + bodies
     recorded in each document)
   - New Postman/Newman collection → **30 requests, 56 assertions, 0 failures**

## Result summary

All documented bugs below were reproduced before the fix and re-tested after it.
The backend happy path (register → login → book → admin status flow → pay) still
passes end to end, and the slot-capacity limit held under concurrent load
(exactly 5 created, 2 rejected with `409`).

## Files changed

| File | Fix |
|---|---|
| `backend/src/utils/helpers.js` | BUG-001 |
| `backend/src/middleware/errorHandler.js` | BUG-002 |
| `backend/src/controllers/serviceController.js` | BUG-003 |
| `backend/src/controllers/bookingController.js` | BUG-001, BUG-004 |
| `backend/src/controllers/paymentController.js` | BUG-005 |
| `backend/src/controllers/adminController.js` | BUG-006 |
| `frontend/src/pages/Booking.jsx` | BUG-007 |

## Reproducing the verification

```powershell
# 1. Start the API (requires PostgreSQL + seeded data)
cd backend
npm run dev

# 2. In another terminal, run the full happy-path/negative smoke test
cd backend
npm run smoke-test

# 3. Optional: run the Postman collection
npx --yes newman run ..\docs\postman\LaundryHops.postman_collection.json `
  -e ..\docs\postman\LaundryHops.postman_environment.json
```

Expected: smoke test `30 passed, 0 failed`; Newman `0 failures`.
