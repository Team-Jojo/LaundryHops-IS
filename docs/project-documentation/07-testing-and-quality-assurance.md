# 07 — Testing & Quality Assurance

## 1. QA Overview

QA activities for LaundryHops cover both **API-level** and **manual UI/functional** testing. The goal is to validate core user flows, business rules, and role-based access before capstone demo/submission.

**QA Owner:** Cipreano Mellomida  
**Support:** Christian Mark Baje (backend fixes), Bon Barry Brioso (frontend fixes), Regie Inding (sign-off/documentation)

## 2. Test Artifacts

| Artifact | Location | Purpose |
|---|---|---|
| Postman collection | `docs/postman/LaundryHops.postman_collection.json` | API contract and request/response validation |
| Postman environment | `docs/postman/LaundryHops.postman_environment.json` | Local variables (`base_url`, tokens, IDs) |
| Automated smoke test | `backend/scripts/smoke-test.js` | Fast API regression script (Node) |
| Manual test cases | `docs/qa/test-cases.md` | Detailed API + UI test scenarios |
| Regression checklist | `docs/qa/regression-checklist.md` | Phase sign-off checks |
| Bug report template | `docs/qa/bug-report-template.md` | Standard defect reporting format |
| QA index | `docs/qa/README.md` | QA folder guide |

## 3. Test Scope

### 3.1 Functional Areas Covered

- Authentication (register/login/me, token handling, role access)
- Service catalog (public view, admin CRUD, validation)
- Booking and scheduling (slot availability, capacity limit, date validation)
- Booking management (customer list/detail/cancel, admin status updates)
- Admin dashboard/stats and booking filters
- Payments (unpaid creation, mark paid rules, duplicate prevention)
- UI route guards and basic end-to-end user flows

### 3.2 Business Rules Specifically Tested

- Slot capacity limit (5 per date/slot)
- Past-date rejection
- Step-by-step status transitions (no skipping)
- Customer cancel allowed only while `pending`
- Admin cancel allowed for `pending/confirmed` (via status endpoint)
- Payment mark-paid allowed only for `ready/delivered/claimed`
- Double-payment rejection
- Admin-only access enforcement

## 4. Test Types Used

| Test Type | Tool/Method | Status |
|---|---|---|
| Automated API smoke/regression | `npm run smoke-test` | Implemented |
| API collection testing | Postman collection runner | Implemented |
| Manual API/UI test cases | `docs/qa/test-cases.md` | Documented |
| Regression checklist (phase sign-off) | `docs/qa/regression-checklist.md` | Documented |
| Build/syntax verification (release prep) | `npm run build`, `node --check` | Documented in initial build notes |

## 5. Latest Reported Results (Project Records)

From project documentation (Phase 6 / Initial Build notes):

- **Automated API smoke suite:** `30 passed, 0 failed` (`backend/scripts/smoke-test.js`)
- **Postman collection:** 30 requests with captured tokens/IDs (designed to run top-to-bottom)
- **Manual QA test cases:** 61 documented cases (API + UI)
- **Frontend production build:** successful (`npm run build`, 110 modules transformed)
- **Backend syntax check:** passed (`node --check` across backend JS files)

> Note: Smoke/Postman runtime execution depends on a running, seeded local backend + PostgreSQL instance.

## 6. How to Run QA Checks

### 6.1 Automated API Smoke Test

Prerequisite: backend is running and database is seeded.

```bash
cd backend
npm run smoke-test
```

Expected result:
- `30 passed, 0 failed` (per project test script design)

### 6.2 Postman Collection Run

1. Start backend (`npm run dev` in `backend/`).
2. Import:
   - `docs/postman/LaundryHops.postman_collection.json`
   - `docs/postman/LaundryHops.postman_environment.json`
3. Select **LaundryHops Local** environment.
4. Run the collection top-to-bottom (runner) so token/ID variables are captured in order.

### 6.3 Manual Regression / UI Checks

- Use `docs/qa/test-cases.md` for scenario steps and expected results.
- Use `docs/qa/regression-checklist.md` before phase/demo sign-off.

## 7. Known QA Constraints

- No automated frontend E2E framework (Playwright/Cypress) in current scope.
- Smoke/Postman scripts create bookings and consume slot capacity; reruns may require:

```bash
cd backend
npm run db:reset
```

- Some tests depend on local machine date/time behavior (server local date vs UTC assumptions in scripts).

## 8. Defect Reporting & Triage Process

When a defect is found:

1. Reproduce the issue and capture steps.
2. Log using `docs/qa/bug-report-template.md`.
3. Assign to owner:
   - Backend/API issue → Christian
   - Frontend/UI issue → Bon
   - Docs/test asset issue → Cipreano/Regie
4. Retest after fix and update regression checklist/sign-off notes.

## 9. QA Sign-Off Recommendation (Demo Readiness)

The system is considered QA-ready for demo when:
- Smoke test passes on a fresh seeded environment.
- Postman collection runs without critical failures.
- Critical manual flows pass (login, booking, status update, payment marking).
- No unresolved high-severity defects block the demo script.
