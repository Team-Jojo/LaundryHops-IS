# 01 — Project Overview

## 1. Project Information

| Field | Details |
|---|---|
| **Project Name** | LaundryHops |
| **System Title** | Web-Based Laundry Shop Booking System |
| **Team** | Team Jojo |
| **Project Type** | School Capstone Project |
| **Application Type** | Web application (SPA + REST API) |
| **Deployment Target** | Local development environment (capstone demo) |

## 2. Background

LaundryHops was developed to address the manual and untracked process of handling laundry service requests in a small laundry shop setting. The system provides a centralized platform where customers can view services, schedule a drop-off, and track the status of their laundry order, while staff/admin can manage bookings, update order progress, and record cash payments.

## 3. Project Objectives

- Provide customers with an easy way to browse laundry services and book a drop-off schedule.
- Prevent overbooking by enforcing time-slot capacity on the server.
- Give customers visibility into order status from booking to claim/delivery.
- Give administrators a single dashboard to manage services, bookings, statuses, and payments.
- Deliver a working, testable capstone system with documented API, database, QA, and demo materials.

## 4. Scope

### In Scope (Delivered)

- **User authentication:** customer registration, login, JWT-based session, role-based access (customer/admin).
- **Service catalog:** public service listing with price, unit, and availability; admin CRUD management.
- **Booking & scheduling:** date + time-slot selection, slot availability check, server-side capacity enforcement (5 bookings per slot/date), booking creation.
- **Order tracking:** customer booking history and status timeline; admin status updates using a defined workflow.
- **Booking cancellation:** customer can cancel while pending; admin can cancel pending/confirmed bookings.
- **Payments:** cash-on-claim payment record per booking; admin marks payment as paid when eligible.
- **Admin dashboard:** operational stats (customers, services, bookings, revenue, pending payments, today's bookings, status counts).
- **QA & documentation:** Postman collection, automated smoke test, manual test cases, ERD, demo walkthrough, project docs.

### Out of Scope (Not Included in Current Build)

- Online payment gateway (GCash/card) and automatic reconciliation.
- SMS/email/push notifications.
- Pickup/delivery courier assignment and route management.
- Multi-branch/shop management.
- Automated frontend E2E test suite (Playwright/Cypress).
- Production cloud deployment and CI/CD pipeline.

## 5. Core Business Rules

- **Time slots:** `09:00-11:00`, `13:00-15:00`, `16:00-18:00`.
- **Slot capacity:** maximum **5** accepted (non-cancelled) bookings per date + time slot.
- **Booking date:** delivery/drop-off date cannot be in the past.
- **Pricing:** `total_amount = service.price × quantity` (quantity minimum 0.5).
- **Status flow:** `pending → confirmed → received → washing → ready → delivered/claimed` (step-by-step; no skipping).
- **Cancellation:** customer can cancel only while `pending`; admin may cancel `pending` or `confirmed` via status update. Cancelled bookings free slot capacity.
- **Payments:** one payment per booking, cash only, created as `unpaid`; payable only when booking is `ready`, `delivered`, or `claimed`.
- **Security:** passwords hashed with bcrypt (cost 10), JWT auth (1 day expiry), admin/owner route guards.

## 6. Key Deliverables

| Deliverable | Status | Location |
|---|---|---|
| Working web application (frontend + backend) | Completed | `frontend/`, `backend/` |
| Database schema (migrations/models/seeders) | Completed | `backend/migrations/`, `backend/src/models/`, `backend/seeders/` |
| ERD + data dictionary | Completed | `docs/database/erd.md` |
| API contract / Postman collection | Completed | `docs/postman/` |
| API reference documentation | Completed | `docs/api-reference.md` |
| QA test cases, regression checklist, bug template | Completed | `docs/qa/` |
| Automated API smoke test | Completed (30/30 passing) | `backend/scripts/smoke-test.js` |
| Project plan / milestone reports / demo script | Completed | `Plan.md`, `docs/milestones/`, `docs/demo-walkthrough.md` |
| Consolidated project documentation | Completed | `docs/project-documentation/` |

## 7. Success Criteria (Capstone)

The project is considered successful when:

- A customer can register/login, book a service, and track the booking status.
- An admin can manage services, confirm/advance bookings, and record cash payment.
- Business rules (slot capacity, status transitions, payment eligibility) are enforced by the backend.
- The system runs locally using the documented setup steps.
- QA evidence (Postman/smoke/manual cases) and project documentation are available for defense.
