# 09 — Project Progress & Milestones

## 1. Progress Summary (As of 2026-12-09)

Overall project status: **Completed for capstone scope (local demo-ready build)**.

The repository contains a working backend API, frontend UI, database migrations/seeders, QA artifacts, and project documentation. The planned phases (0-6) documented by the team are marked complete in the milestone records.

## 2. Milestone Status

| Phase | Milestone | Owner(s) | Status | Recorded Date |
|---|---|---|---|---|
| 0 | Setup & Planning | All (Regie lead) | ✅ Complete | 2026-11-11 |
| 1 | Database & Authentication | Christian | ✅ Complete | 2026-11-11 |
| 2 | Service Catalog | Christian, Bon | ✅ Complete | 2026-11-11 |
| 3 | Booking & Scheduling | Christian, Bon | ✅ Complete | 2026-11-11 |
| 4 | Admin Dashboard & Status Tracking | Christian, Bon | ✅ Complete | 2026-11-12 |
| 5 | Payments (Cash on Claim) | Christian, Bon | ✅ Complete | 2026-11-12 |
| 6 | QA, Documentation & Demo Readiness | Cipreano, Regie | ✅ Complete | 2026-11-12 |

Source: [`../milestones/phase-reports.md`](../milestones/phase-reports.md)

## 3. Accomplishments by Phase

### Phase 0 — Setup & Planning
- Finalized project scope and tech stack
- Defined MVC structure and repository layout
- Assigned team roles and ownership
- Selected Solarized Dark UI theme

### Phase 1 — Database & Authentication
- Implemented schema/migrations for users, services, bookings, payments
- Implemented JWT auth (register/login/me)
- Added password hashing and role middleware
- Seeded demo users and services

### Phase 2 — Service Catalog
- Implemented public service listing and admin CRUD endpoints
- Built catalog and admin service management UI
- Enforced validation and safe delete restriction for services with bookings

### Phase 3 — Booking & Scheduling
- Implemented 3-slot scheduling and slot availability endpoint
- Enforced server-side slot capacity (5 per date/slot)
- Implemented booking creation with computed total and unpaid payment record
- Built booking UI and confirmation flow

### Phase 4 — Admin Dashboard & Status Tracking
- Implemented booking status workflow and validation
- Built admin dashboard, filters, and booking management views
- Implemented customer tracking timeline
- Added admin/customer list and stats endpoints

### Phase 5 — Payments
- Implemented one-cash-payment-per-booking model
- Enforced mark-paid eligibility based on booking status
- Built admin payments page and receipt viewing
- Integrated revenue/pending payment stats in dashboard

### Phase 6 — QA, Documentation & Demo Readiness
- Created Postman collection/environment and automated smoke test
- Documented manual test cases, bug template, regression checklist
- Completed ERD, README, demo walkthrough, and milestone reports
- Verified frontend build and backend syntax checks

## 4. Current Deliverable Readiness

| Deliverable | Readiness | Notes |
|---|---|---|
| Backend API | Ready | Core modules and business rules implemented |
| Frontend UI | Ready | Customer and admin flows implemented |
| Database setup | Ready | Migrations + seeders available |
| API testing assets | Ready | Postman + smoke test available |
| QA documentation | Ready | Test cases, regression checklist, bug template available |
| Project documentation | Ready | Existing docs + consolidated project documentation folder |
| Demo walkthrough | Ready | Script available in `docs/demo-walkthrough.md` |

## 5. Open Items / Operational Notes

| Item | Impact | Owner | Status / Note |
|---|---|---|---|
| Git installation on build machine (historical note) | Affects push/PR from that machine | Regie | Environment-specific; not a code blocker |
| No online payment gateway | Manual cash recording only | Team/PM decision | Out of scope by design |
| No automated frontend E2E tests | UI regression relies on manual checks | Cipreano | Mitigated by manual checklist and smoke/Postman tests |
| Local timezone/date handling | Possible edge behavior near midnight | Christian | Acceptable for local single-shop capstone demo |
| Slot-capacity race condition under simultaneous requests | Possible overbooking in concurrent edge case | Christian | Low risk in demo/single-user testing; needs transactional hardening for production |

## 6. Sign-Off Record (from Milestone Reports)

| Phase | Sign-off |
|---|---|
| Phase 0 | Regie Inding (2026-11-11) |
| Phase 1 | Christian Mark Baje (2026-11-11) |
| Phase 2 | Bon Barry Brioso (2026-11-11) |
| Phase 3 | Christian Mark Baje (2026-11-11) |
| Phase 4 | Bon Barry Brioso (2026-11-12) |
| Phase 5 | Christian Mark Baje (2026-11-12) |
| Phase 6 | Cipreano Mellomida (QA) & Regie Inding (PM) (2026-11-12) |

## 7. Recommended Next Actions (for Submission/Defense)

1. Run a fresh local setup (`db:reset`, backend, frontend) before demo.
2. Execute smoke test and/or Postman run on a clean seeded DB.
3. Perform one full manual walkthrough using the demo script.
4. Prepare screenshots/evidence (dashboard, booking flow, payment marking, test results).
5. Ensure team members can explain their module ownership and business rules.
