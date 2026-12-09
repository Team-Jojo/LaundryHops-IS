# BUG-004 — Booking slot check had a race and booking updates were not atomic

| Field | Value |
|---|---|
| ID | BUG-004 |
| Severity | Major |
| Component | Backend API — `bookingController` |
| Status | Fixed in working tree (uncommitted) |
| Found | 2026-12-09 |
| Reporter | Christian (Backend Developer) |

## Summary

Three related integrity problems were found in the booking flow:

1. **Overbooking race:** the slot-capacity `COUNT` ran *before* the insert
   transaction. Two requests arriving together could both see "4 of 5 booked" and
   both insert, exceeding capacity.
2. **Stale service data:** the service (price/availability) was read outside the
   transaction, so a concurrent price/availability change could produce a booking
   with an outdated total.
3. **Non-atomic cancel/status updates:** `cancel()` saved the booking status and
   then deleted the payment in separate statements. A failure between them left a
   cancelled booking with an orphaned payment. Status changes also had a
   read-then-write race between two admins.

Invalid non-numeric ids (`/api/bookings/abc/cancel`) were also passed directly to
the database.

## Evidence

The race is a code-level defect that requires concurrency to observe; the
transaction boundary before the fix was:

```js
// before — capacity counted OUTSIDE the transaction
const bookedCount = await Booking.count({
  where: { delivery_date, time_slot, status: { [Op.ne]: 'cancelled' } },
});
if (bookedCount >= SLOT_CAPACITY) return next(createError(409, ...));

const booking = await sequelize.transaction(async (t) => {
  const created = await Booking.create({ /* ... */ }, { transaction: t });
  await Payment.create({ /* ... */ }, { transaction: t });
  return created;
});
```

Cancel before the fix:

```js
booking.status = 'cancelled';
await booking.save();                                   // statement 1
await Payment.destroy({ where: { booking_id: booking.id } }); // statement 2
```

## Root cause

- The check and the write were not in the same transaction, and nothing serialized
  requests for the same `date + slot`.
- The service was loaded with `findByPk` outside the transaction and its price was
  reused inside.
- Read-modify-write on bookings had no row lock.

## Fix

**File:** `backend/src/controllers/bookingController.js`

### Create (`POST /api/bookings`)

- Moved the capacity check **inside** the transaction.
- Acquire a PostgreSQL transaction-scoped advisory lock on the date/slot before
  counting, so concurrent bookings for the same slot are serialized:

  ```js
  await sequelize.query('SELECT pg_advisory_xact_lock(hashtext($1))', {
    bind: [`slot:${delivery_date}:${time_slot}`],
    transaction: t,
  });
  ```

- Re-read the service **inside** the transaction with a row lock
  (`lock: t.LOCK.UPDATE`) and re-check availability.
- Compute `total_amount` from the in-transaction service price.
- Trim `notes` and store blank notes as `null`.
- The `409` for a full slot is thrown inside the transaction so the payment insert
  is rolled back with the booking.

### Cancel (`PATCH /api/bookings/:id/cancel`)

- Validate `:id` (`400 Invalid booking id.` for non-positive/non-integer).
- Run ownership/status checks and both writes (`booking.status = 'cancelled'` and
  `Payment.destroy`) in one transaction with a `SELECT ... FOR UPDATE` row lock.

### Status update (`PATCH /api/bookings/:id/status`)

- Validate `:id`.
- Read the booking with a row lock inside a transaction, validate the transition,
  and update inside the same transaction.

## Verification (after fix)

### Concurrency test

7 simultaneous `POST /api/bookings` for the same future date/slot with capacity 5:

```text
created: 5   conflict: 2   statuses: 201,201,201,201,201,409,409
```

The slot count never exceeded capacity, and the 2 rejected requests returned the
expected `409` "slot is full" message.

### Other checks

| Request | Result |
|---|---|
| Create with valid data | `201`, total computed from current service price |
| Create with notes `"  flow probe  "` | stored as `flow probe` |
| Cancel own pending booking | `200`, payment removed atomically |
| Cancel twice | `409` "Only pending bookings can be cancelled" |
| Cancel `/api/bookings/abc/cancel` | `400 Invalid booking id.` |
| Admin invalid transition | `400` with allowed transitions |
| Full flow `pending → confirmed → received → washing → ready` | all `200` |

The smoke test covers create, cancel, double-cancel, every status step, and payment
(`30 passed, 0 failed`).

## Behavior changes / notes

- `pg_advisory_xact_lock(hashtext(...))` is PostgreSQL-specific. The project uses
  PostgreSQL, so this is acceptable; a different DB would need another locking
  strategy.
- `hashtext` collisions across different slot keys are theoretically possible and
  would only cause extra serialization, not incorrect results.
- Locks are transaction-scoped (`_xact_`), so they release automatically on commit
  or rollback.
