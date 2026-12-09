# Known Issues — Found but Not Fixed

**Scan date:** 2026-12-09 · **Owner:** Christian (Backend Developer)

These are real issues found during the runtime scan. They are documented here
instead of being changed in this pass because they are either security
hardening/deployment decisions, product decisions, or changes that would alter
team workflow beyond a bug fix. Nothing in this file should be read as "fixed".

## Security

| ID | Severity | Issue | Evidence | Recommended action |
|---|---|---|---|---|
| K-01 | High | JWT secret falls back to the literal `dev-secret` when `JWT_SECRET` is unset (`authController.signToken`, `verifyToken`) | `process.env.JWT_SECRET \|\| 'dev-secret'` in both files | Require `JWT_SECRET` outside development; fail fast on startup; rotate secrets per environment. Existing tokens become invalid when the secret changes. |
| K-02 | Medium | CORS accepts every origin | `app.use(cors())` with no options in `server.js` | Restrict to the deployed frontend origin(s) via a `CORS_ORIGIN` env var. |
| K-03 | Medium | No rate limiting or lockout on `POST /api/auth/login` / `register` | No limiter middleware in `server.js`/routes | Add `express-rate-limit` (per IP + per account), log repeated failures. |
| K-04 | Medium | JWT claims are trusted until expiry; role changes/deactivation are not re-checked | `verifyToken` builds `req.user` from the token; default expiry is `1d` | Fetch the user/role from the DB for sensitive actions, shorten token lifetime, or add a token version/revocation field. |
| K-05 | Low | No security headers / HTTPS enforcement | No `helmet`; no HSTS/redirect logic | Add `helmet`; terminate TLS at the host/proxy and set HSTS in production. |
| K-06 | Low | No server-side logout/revocation or audit trail for auth events | Tokens are stateless; no auth log table | Add a token revocation/denylist if logout must invalidate tokens immediately; add an audit log for admin actions. |
| K-07 | Low | Frontend stores the JWT in `localStorage` | `frontend/src/services/api.js` reads `lh_token` from `localStorage` | If XSS protection must be stronger, move to httpOnly secure cookies (requires CSRF handling). Current choice is a common SPA trade-off. |

## Reliability and data integrity

| ID | Severity | Issue | Evidence | Recommended action |
|---|---|---|---|---|
| K-08 | Medium | API keeps listening when PostgreSQL authentication fails; DB-backed routes then fail | `server.js` `catch` calls `app.listen(...)` with "(DB NOT connected)" | Exit non-zero on startup failure, or expose a readiness endpoint and keep `/` as liveness only. |
| K-09 | Medium | Slot capacity is enforced only in application code; direct SQL or future non-locking insert paths can exceed it | `SLOT_CAPACITY` is checked in `bookingController`; no DB constraint/trigger | Add a DB-level guard (capacity table + trigger, or exclusion/lock strategy) if direct writes are possible. The advisory lock only protects requests that go through this API. |
| K-10 | Low | Service model still allows `price >= 0`, while the API now requires `> 0` | `backend/src/models/service.js` validation `min: 0`; controller rejects `<= 0` | Align the model/migration with `> 0` so fixtures, seeds, and direct model use cannot create zero-price services. |
| K-11 | Low | No upper bound on booking `quantity` | Controller only checks `>= 0.5`; `total_amount` is `DECIMAL(10,2)` | Add a reasonable maximum (e.g. `<= 100`) and a matching check; prevents absurd totals/overflow. |
| K-12 | Low | Non-numeric ids on some endpoints rely on DB error mapping (`/api/services/abc`, `/api/services/abc` detail/update/delete) | `findByPk('abc')` raises a Sequelize database error | Validate ids consistently (`Number.isInteger && > 0`) like the fixed booking/payment endpoints; return `400 Invalid service id.` |
| K-13 | Low | Advanced database objects from the proposal (functions/procedures/triggers/views/audit tables) are not implemented in the running backend | Runtime uses Sequelize models/routes only | Do not claim them as delivered. If required for the course, implement them as a separate, documented phase with migrations. |
| K-14 | Medium | List endpoints are unpaginated (`/api/services`, `/api/bookings`, `/api/admin/bookings`, `/api/payments`, `/api/users`, `/api/admin/customers`) | Controllers call `findAll` without `limit`/`offset` | Add cursor/offset pagination before data volume grows; update frontend and Postman tests accordingly. |
| K-15 | Low | `sequelize.sync` is not used; schema correctness depends on migrations/seed setup | `server.js` only calls `authenticate()` | Keep migrations as the source of truth; ensure CI runs them before tests. (Sequelize may be auto-syncing in some scripts — verify.) |

## Testing and operations

| ID | Severity | Issue | Evidence | Recommended action |
|---|---|---|---|---|
| K-16 | Medium | Automated coverage is limited to the smoke script and Postman/Newman; no unit/integration suite and no CI | Only `backend/scripts/smoke-test.js` and `docs/postman/*.json` | Add API integration tests (Jest + supertest) for the fixed cases, especially concurrency and authz, and run them in CI. |
| K-17 | Low | No lint/format gate in the backend package | `package.json` has no `lint` script; no ESLint config found | Add ESLint/Prettier and run in CI to keep the style consistent. |
| K-18 | Low | Race-condition fix has no automated concurrency test | Verification was manual (7 parallel requests) | Encode the 7-request/capacity-5 scenario in an integration test so future changes cannot silently reintroduce overbooking. |

## Why these were deferred

- K-01–K-07 are security posture changes that affect local/dev setup and
  deployment; they should be agreed with the team/PM rather than changed silently.
- K-08 changes startup behavior; the current fallback may be intentional for
  demos, so it is documented instead of altered.
- K-09/K-10/K-13 touch schema/model correctness and course requirements.
- K-14–K-18 are broader engineering improvements, not point bugs; they need
  frontend contract updates and CI setup.

## Suggested next steps

1. Agree on and apply K-01/K-02/K-03 before any public deployment.
2. Add the concurrency regression test (K-18) and pagination (K-14).
3. Align the service price constraint (K-10) and add the quantity cap (K-11).
4. Decide whether the proposal's advanced DB objects are in scope; if yes, plan a
   migration phase and update the proposal status to match.
