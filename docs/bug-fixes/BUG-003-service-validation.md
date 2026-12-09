# BUG-003 — Service price/name validation did not match the API contract

| Field | Value |
|---|---|
| ID | BUG-003 |
| Severity | Major |
| Component | Backend API — `serviceController` |
| Status | Fixed in working tree (uncommitted) |
| Found | 2026-12-09 |
| Reporter | Christian (Backend Developer) |

## Summary

Two validation gaps were found while exercising `POST/PUT /api/services`:

1. `price: 0` was **accepted** and stored as `0.00`, even though the API error
   message claimed price must be positive.
2. Names and descriptions were not normalized consistently:
   - create trimmed the name but did not reject a whitespace-only name after
     trimming in the same way as update;
   - update allowed `"   "` to become an empty name unless the DB/model rejected it;
   - descriptions were stored with leading/trailing whitespace.

A related rounding issue was caught during verification: values like `0.001`
passed the `> 0` check but rounded to `0.00` after storage.

## Evidence

Before fixing the price rule:

```http
POST /api/services
Authorization: Bearer <admin token>
Content-Type: application/json

{ "name": "Zero Price Svc", "price": 0, "unit": "fixed" }
```

```json
HTTP 201
{
  "message": "Service created.",
  "service": { "id": 11, "name": "Zero Price Svc", "price": "0.00", "unit": "fixed" }
}
```

During the first verification pass (after the initial fix), `price: 0.001` was
still accepted and stored as `0.00`, proving the check ran before rounding.

## Root cause

```js
// before
const parsePrice = (price) => {
  const n = Number(price);
  if (!Number.isFinite(n) || n < 0) return null; // 0 allowed; no rounding
  return n;
};
```

- `0` satisfied `n >= 0`.
- No upper/lower bound was enforced after rounding to the `DECIMAL(10,2)` column.
- Create validated `!name` before trimming; update did no empty-name check and
  assigned `String(name).trim()` directly.

## Fix

**File:** `backend/src/controllers/serviceController.js`

```js
const parsePrice = (price) => {
  const n = Number(price);
  if (!Number.isFinite(n)) return null;
  const rounded = Math.round(n * 100) / 100; // match DECIMAL(10,2)
  if (rounded <= 0) return null;
  return rounded;
};
```

Additional changes:

- **Create:** trim the name before the required check; reject blank names; trim
  descriptions and store empty descriptions as `null`; message changed to
  `price must be a number greater than 0.`
- **Update:**
  - reject a blank/whitespace-only name with `400 name cannot be empty.`;
  - round and validate price (must round to at least `0.01`);
  - validate `unit` before assigning;
  - trim descriptions and store empty ones as `null`.

## Verification (after fix)

| Input | Result |
|---|---|
| `price: 0` | `400` — `price must be a number greater than 0.` |
| `price: -5` | `400` — same |
| `price: "abc"` | `400` — same |
| `price: 0.001` | `400` — same (rounds to `0.00`) |
| `price: 0.005` | `201`, stored as `0.01` |
| `price: 12.345` | `201`, stored as `12.35` |
| Update name to `"   "` | `400` — `name cannot be empty.` |
| Update to an existing name | `409` (see [BUG-002](BUG-002-database-error-mapping.md)) |
| Description `"  wash only  "` | stored as `wash only`; blank becomes `null` |

## Behavior changes / notes

- Services can no longer be free (`price = 0`). If a free service is ever needed,
  the rule should be changed deliberately in one place (`parsePrice`).
- Prices are rounded to two decimal places before validation/storage, matching the
  database column and the amount shown to customers.
- This is an API-level rule; the database column still permits `0`, so direct SQL
  inserts are not blocked.
