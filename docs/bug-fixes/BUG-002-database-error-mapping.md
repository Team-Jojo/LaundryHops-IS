# BUG-002 — Database errors had wrong HTTP status and leaked SQL details

| Field | Value |
|---|---|
| ID | BUG-002 |
| Severity | Major |
| Component | Backend API — central error handler |
| Status | Fixed in working tree (uncommitted) |
| Found | 2026-12-09 |
| Reporter | Christian (Backend Developer) |

## Summary

The central error handler treated every Sequelize error the same way and returned
the raw `err.message` for `500`s. As a result:

- unique-constraint violations returned **`400`** instead of `409`;
- foreign-key violations had no specific handling;
- DB-level invalid input (bad enum/date/integer values that slipped past
  controller validation) returned **`500` with the raw PostgreSQL message**,
  exposing SQL details to clients.

## Evidence

Before the fix, updating a service to an existing name (triggering the DB unique
constraint) returned:

```json
HTTP 400
{ "message": "Validation error." }
```

Malformed admin filters (see [BUG-006](BUG-006-admin-filter-validation.md)) reached
PostgreSQL and returned `500` with messages such as
`invalid input syntax for type date: "Invalid date"`.

## Root cause

```js
// backend/src/middleware/errorHandler.js (before)
if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
  return res.status(400).json({ /* ... */ });
}

const status = err.status || 500;
if (status >= 500) console.error(err.stack);
return res.status(status).json({ message: err.message || 'Internal server error.' });
```

`SequelizeUniqueConstraintError` is a conflict, not a bad request. All other
Sequelize errors fell through to `500` and the client received the database
message verbatim.

## Fix

**File:** `backend/src/middleware/errorHandler.js`

| Error type | New status | Response |
|---|---|---|
| `SequelizeValidationError` | `400` | first model validation message |
| `SequelizeUniqueConstraintError` | `409` | constraint/model message or generic conflict message |
| `SequelizeForeignKeyConstraintError` | `409` | "This record cannot be changed because other records depend on it." |
| `SequelizeDatabaseError` | `400` | "Invalid data provided." |
| Any other `>= 500` | `500` | "Internal server error." (stack stays in server logs) |

Malformed JSON (`entity.parse.failed`) still returns `400`
`Request body is not valid JSON.`

## Verification (after fix)

| Scenario | Result |
|---|---|
| `PUT /api/services/:id` with an existing name | `409` — `A service with this name already exists.` |
| `POST /api/services` duplicate name (controller pre-check) | `409` — same message |
| Malformed date that reaches the DB | `400` — `Invalid data provided.` |
| Unknown server error | `500` — `Internal server error.` (no SQL text) |
| Malformed JSON body | `400` — `Request body is not valid JSON.` |

The full smoke test still passes (`30 passed, 0 failed`), including the existing
`409` checks for cancelling twice and paying twice.

## Behavior changes / notes

- Clients must treat duplicate records as `409`, not `400`. This matches the
  existing API contract for other conflicts.
- Generic `500` bodies no longer include internal details; the stack trace is still
  printed server-side.
