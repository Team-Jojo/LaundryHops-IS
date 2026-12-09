# BUG-005 — Marking a payment as paid was not transactional

| Field | Value |
|---|---|
| ID | BUG-005 |
| Severity | Major |
| Component | Backend API — `paymentController.markPaid` |
| Status | Fixed in working tree (uncommitted) |
| Found | 2026-12-09 |
| Reporter | Christian (Backend Developer) |

## Summary

`PATCH /api/payments/:id` loaded the payment, checked it was unpaid, loaded the
booking, checked the booking status, and then updated the payment — all without a
transaction or row locks. Two concurrent requests (or a status change racing with
payment) could both pass the checks, and any failure after the payment update
could leave the booking/payment state inconsistent. Non-numeric ids hit the
database directly.

## Evidence

Before the fix the flow was a sequence of independent reads/writes:

```js
const payment = await Payment.findByPk(req.params.id);
if (payment.status === 'paid') return next(createError(409, ...));

const booking = await Booking.findByPk(payment.booking_id);
if (!PAYABLE_STATUSES.includes(booking.status)) return next(createError(409, ...));

payment.status = 'paid';
payment.paid_at = new Date();
await payment.save();
```

There was no `SELECT ... FOR UPDATE`, so the "already paid" check and the update
were not atomic.

## Root cause

Read-check-write on two related rows (`payments`, `bookings`) without a transaction
boundary or locks.

## Fix

**File:** `backend/src/controllers/paymentController.js`

- Import and use `sequelize.transaction`.
- Validate `:id` before querying (`400 Invalid payment id.`).
- Inside one transaction:
  - load the payment with `lock: t.LOCK.UPDATE`;
  - reject if already paid (`409`);
  - load the booking with `lock: t.LOCK.UPDATE`;
  - enforce `PAYABLE_STATUSES` (`ready`, `delivered`, `claimed`);
  - update `status = 'paid'` and `paid_at` in the same transaction.
- Reload the full payment with includes only after commit.

## Verification (after fix)

Full end-to-end flow against the live API:

```text
create booking            → 201 (payment unpaid)
status → confirmed        → 200
status → received         → 200
status → washing          → 200
status → ready            → 200
PATCH /payments/:id       → 200 "Payment recorded." (status=paid)
PATCH /payments/:id again → 409 "Payment is already marked as paid."
PATCH /payments/abc       → 400 "Invalid payment id."
```

The smoke test's payment checks still pass
(`mark payment paid`, `mark paid twice rejected`, `payments list (admin)`), with
`30 passed, 0 failed` overall.

## Behavior changes / notes

- Double-payment now reliably returns `409` even under concurrent requests.
- Payment can only be recorded for `ready`, `delivered`, or `claimed` bookings, as
  before; the check is now race-safe.
- A failed update rolls back completely (no half-updated payment).
