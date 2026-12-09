# LaundryHops Project-to-Proposal Comparison Report

**Compared against:** `docs/Team_Jojo_proposal_corrected.md`

**Validation performed:**
- Frontend production build: **passed** (`npm run build`)
- Backend JavaScript syntax check: **passed** for `backend/src`, `backend/migrations`, `backend/seeders`, and `backend/scripts`
- PostgreSQL migrations: **up to date**
- Backend API smoke suite: **30 passed, 0 failed**
- Targeted history, revenue, and audit endpoint check: **passed**

## 1. Overall status

The core project is strongly implemented. The database schema, advanced database objects, REST API, React customer/admin screens, JWT authorization, and QA documentation are substantially aligned with the corrected proposal.

However, several **submission deliverables** and a few **implementation details** remain missing or inconsistent:

1. The proposal still contains team-input placeholders.
2. Postman and UI evidence are not attached.
3. Revenue and audit evidence is implemented in both backend and frontend.
4. Proposed view/function usage is not used consistently by all booking read endpoints.
5. Procedure write operations now run inside Sequelize-managed transactions.
6. Some API documentation and proposal examples do not match implemented parameter names or filter behavior.

## 2. Implemented requirements

| Proposal area | Status | Evidence |
|---|---|---|
| Six database tables | **Implemented** | `users`, `services`, `bookings`, `payments`, `booking_status_history`, `audit_logs` |
| Five user-defined functions | **Implemented** | `fn_calc_booking_total`, `fn_available_slots`, `fn_is_payable`, `fn_customer_booking_summary`, `fn_revenue_between` |
| Five stored procedures | **Implemented** | Create/cancel/status/payment/service procedures in the advanced migration |
| Five required triggers | **Implemented** | Three audit triggers, booking validation/pricing trigger, status-history trigger |
| Five database views | **Implemented** | Booking details, slot availability, customer summary, daily revenue, admin dashboard |
| JWT and role authorization | **Implemented** | Auth routes, verify-token middleware, and admin guard |
| Twenty-four proposed API routes | **Mostly implemented** | Health, auth, services, bookings, admin, payments, and users routes exist |
| React customer and admin UI | **Implemented** | Catalog, login/register, booking, tracking, bookings, dashboard, services, and payments |
| Error mapping | **Implemented** | Central handler maps project and PostgreSQL error codes |
| QA assets | **Implemented** | Smoke test, manual test cases, bug template, regression checklist |
| Documentation | **Mostly implemented** | README, ERD, API reference, demo walkthrough, bug-fix records, milestones |
| Revenue, audit, and customer UI | **Implemented** | Dedicated admin React pages for revenue, audit logs, and customers |

## 3. Missing or incomplete items

### 3.1 Submission placeholders

- **Instructor name is missing** in [Team_Jojo_proposal_corrected.md](Team_Jojo_proposal_corrected.md): the Section 1 table still contains `[TEAM INPUT REQUIRED — write the instructor's full name]`.
- **Exported diagram images are missing.** The proposal contains Mermaid sources, but no PNG or SVG exports were found in `docs/`.
- **Postman screenshots are missing.**
- **UI wireframes or screenshots are missing.** Actual page images are not present in `docs/`.
- The PDF at `docs/LaundryHops-Project-Proposal.pdf` is not proof that the final Markdown/PDF contains the required screenshots or exported diagrams.

**Impact:** high for the final PDF submission.

### 3.2 Frontend status

The backend reporting/audit features now have dedicated React pages:

- **Revenue Report** at `/admin/revenue`.
- **Audit Log** at `/admin/audit`.
- **Customer List** at `/admin/customers`.
- The admin navbar links all three pages.

Relevant code:
- [App.jsx](../frontend/src/App.jsx)
- [Navbar.jsx](../frontend/src/components/Navbar.jsx)
- [AdminDashboard.jsx](../frontend/src/pages/admin/AdminDashboard.jsx)

**Impact:** reduced. Remaining work is UI screenshot/wireframe evidence rather than route implementation.

### 3.3 API and database integration gaps

- `sp_create_booking`, `sp_cancel_booking`, `sp_advance_booking_status`, `sp_record_payment`, and `sp_delete_or_archive_service` are called by the backend.
- Read endpoints for customer/admin booking lists currently use Sequelize models and associations more than `vw_booking_details`.
- Procedure writes for booking, cancellation, status, payment, and service deletion now run inside Sequelize-managed transactions.
- The proposal states that the application role cannot update or delete audit rows. The migrations implement an append-only audit table concept, but no dedicated restricted database role or grant policy is created.
- `booking_status_history` and audit logging are well implemented, but direct maintenance-script actor context will remain `NULL`.

### 3.4 API parameter mismatches

| Item | Proposal | Implementation |
|---|---|---|
| Revenue query | `?from=&to=` | `?start=&end=` |
| Audit filters | `table`, `record_id`, `action`, `actor`, `from`, `to` | `table`, `record_id`, `limit` |
| Audit UI/API documentation | Full filterable audit viewer | Backend supports table/record filtering and 200-row limit |

The implementation should either be documented exactly or should be expanded to match the proposal.

### 3.5 Documentation omissions

- [api-reference.md](api-reference.md) omits `GET /bookings/:id/history`, `GET /admin/revenue`, and `GET /admin/audit-logs`.
- [api-reference.md](api-reference.md) describes service deletion but does not consistently document archive behavior.
- [Team_Jojo_proposal_corrected.md](Team_Jojo_proposal_corrected.md) claims a 30-request/56-assertion Postman suite. The repository request files do not show requests for booking history, revenue, or audit endpoints, so that claim is not yet verified as final coverage.
- The proposal contains `[TEAM INPUT REQUIRED]` and "[TEAM INPUT REQUIRED]" evidence placeholders that should not remain in a submitted PDF.
- No SQL test result file or final executable test log was found.

## 4. Verified database implementation

The following implementation details match the proposal:

- `payments.booking_id` is unique and uses one-to-one cardinality.
- Booking, service, and payment foreign keys match the ERD.
- The check-constraints migration enforces:
  - service price greater than zero
  - quantity at least `0.5`
  - non-negative booking total
  - non-negative payment amount
- Slot capacity is five.
- Cancelled bookings are excluded from slot availability.
- Status transitions are implemented inside the status procedure.
- Payment marking verifies `ready`, `delivered`, or `claimed`.
- Service deletion is handled as delete when unused or archive when referenced.
- Audit triggers include booking, payment, and service insert/update/delete events.

## 5. Requirements by priority

### Priority 1 — required before final submission

- Add the instructor's full name.
- Export all architecture, IPO, DFD, ERD, and use-case diagrams to image files and attach them to the final PDF.
- Capture and attach Postman screenshots for:
  - successful GET
  - successful POST
  - successful PUT/PATCH
  - successful DELETE/archive
  - function invocation
  - procedure invocation
  - successful and unsuccessful responses
- Capture UI screenshots or wireframes for the login, catalog, booking form, tracking, dashboard, queue, payments, revenue, audit log, and customer list.
- Complete or add the missing revenue, audit, and customer-list frontend views.
- Expand Postman coverage for history, revenue, and audit endpoints.

### Priority 2 — implementation consistency

- Add explicit transaction control around multi-table write procedures or update the proposal to describe PostgreSQL procedure/connection transaction behavior precisely.
- Standardize the revenue parameter names (`from/to` or `start/end`) across proposal, API reference, and controller.
- Standardize audit filters across proposal, controller, frontend, and API reference.
- Add history and revenue/audit endpoint sections to [api-reference.md](api-reference.md).
- Update the proposal's claim that all read endpoints use the proposed views.
- Remove or replace any placeholder language that remains in the proposal.

### Priority 3 — evidence and polish

- Save smoke-test and Postman-run evidence in `docs/qa/`.
- Add SQL test output proving functions, procedures, triggers, views, and rollback behavior.
- Run a clean migration/seed against PostgreSQL and record the result.
- Re-run final regression after adding missing endpoints/screens.
- Add a final ERD verification note showing migration-to-ERD consistency.

## 6. Final conclusion

The project has already implemented most of the technical requirements and exceeds the minimum database object count. The remaining work is mainly submission evidence and UI/API consistency:

- **Strong:** database schema, advanced objects, API, core React UI, authorization, documentation structure
- **Not complete:** evidence artifacts, exported diagrams, revenue/audit/customer UI, exact documentation consistency
- **Needs correction:** explicit transaction wording, read-model claims, Postman coverage, filter parameter names

Until the Priority 1 items are completed, the project should be considered technically advanced but not fully submission-ready.
