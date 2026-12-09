# 10 — Risks, Limitations & Recommendations

## 1. Purpose

This document summarizes the current project risks, known limitations of the delivered capstone build, and recommended improvements for future iterations.

## 2. Known Limitations (Current Build)

| # | Limitation | Impact | Current Mitigation / Note |
|---|---|---|---|
| 1 | Cash-only payments (no online gateway) | No digital payment automation or online checkout | Manual admin recording matches project scope |
| 2 | No automated frontend E2E tests | UI regressions may be missed between manual checks | Manual test cases + regression checklist + API smoke/Postman |
| 3 | Slot capacity check is not fully transactional | Concurrent requests could race in edge cases | Low risk in demo/local use; server-side capacity check exists |
| 4 | Local date/time handling assumptions | Potential edge issues near midnight/timezone differences | Acceptable for single-shop local deployment |
| 5 | JWT secret fallback exists in code for dev convenience | Weak secret risk if env is misconfigured | `.env` must define a strong `JWT_SECRET` |
| 6 | No production deployment setup (CI/CD, hosting, monitoring) | Manual local setup required for demos | Documented local setup and troubleshooting guide |
| 7 | No notification system (SMS/email) | Customers/admins must manually check status | Status tracking page and admin dashboard provide visibility |
| 8 | No report export (CSV/PDF) | Manual reporting for management needs | Dashboard metrics available in-app |
| 9 | External font/icon CDN dependency | Visual degradation offline | Fallback fonts/icons still allow basic use |

## 3. Project Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| API contract mismatch between frontend and backend | Medium | Medium | Use Postman collection + `docs/api-reference.md` as source of truth; coordinate changes |
| Demo failure due to environment issues (DB not running, wrong .env) | Medium | High | Pre-demo checklist, seeded reset procedure, documented troubleshooting |
| Data inconsistency during repeated test runs (slot capacity consumed) | High (during repeated testing) | Medium | Run `npm run db:reset` before smoke/Postman reruns |
| Unauthorized access if tokens/secrets mishandled | Low (local demo) | High | Keep `.env` private, use strong JWT secret, role/ownership middleware enforced |
| Regression bugs after late changes | Medium | Medium | Run smoke test + regression checklist before sign-off |
| Scope creep before submission | Medium | Medium | Freeze scope to delivered modules; log new ideas as backlog |

## 4. Security & Data Handling Recommendations

For future production-oriented versions:

- Enforce strong `JWT_SECRET` via startup validation (fail fast if missing).
- Add rate limiting and login attempt throttling.
- Add HTTPS, secure CORS policy, and secure cookie/token handling strategy.
- Add audit logging for admin actions (status changes, payment marking).
- Implement structured logging and monitoring (error tracking, uptime).
- Add backup/restore procedure for PostgreSQL.

## 5. Functional Enhancements (Post-Capstone Backlog)

### Priority 1 (High Value)
1. **Online payment integration** (GCash/card) with payment confirmation/webhook reconciliation.
2. **Transactional slot-capacity enforcement** to prevent race-condition overbooking.
3. **Automated E2E tests** (Playwright/Cypress) for critical UI flows.

### Priority 2 (Operational Improvements)
4. **Notifications** (SMS/email) for booking confirmation and status updates.
5. **Reporting/export** (CSV/PDF) for sales, bookings, and payment summaries.
6. **Admin activity logs** and better audit trail.

### Priority 3 (Scaling / Product Expansion)
7. Pickup/delivery scheduling and rider assignment.
8. Multi-branch support and branch-specific capacity settings.
9. Customer profile enhancements (order history insights, saved preferences).
10. CI/CD pipeline and cloud deployment configuration.

## 6. Documentation Maintenance Recommendations

- Keep `docs/project-documentation/` as the consolidated reporting set.
- When code behavior changes, update source docs first, then sync this folder:
  - API changes -> `docs/api-reference.md` + API summary doc
  - Schema changes -> migrations/models + `docs/database/erd.md` + DB summary doc
  - Process/status changes -> milestone/progress docs
- Add a "Last Updated" date in major docs when revising for defense/submission.

## 7. Final Assessment

LaundryHops meets the core capstone objective: a functioning web-based laundry booking system with role-based access, scheduling, tracking, and cash payment recording. The main gaps are production-hardening and advanced features (online payments, notifications, automation), which are appropriate next steps beyond the current capstone scope.
