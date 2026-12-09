# LaundryHops

## Advanced Database Systems Final Project Proposal

**A Web-Based Laundry Shop Booking System with Advanced PostgreSQL Integration**

---

| Document control | |
|---|---|
| **Project title** | LaundryHops — Web-Based Laundry Shop Booking System |
| **Course** | Advanced Database Systems |
| **Team** | Team Jojo |
| **Team leader** | Regie Inding |
| **Members** | Regie Inding · Bon Barry Brioso · Christian Mark Baje · Cipreano Mellomida |
| **Submission window** | November 23–27, 2026 |
| **Final project defense** | December 7, 2026 |
| **Document version** | 1.0 — For submission |
| **Repository** | `Team Jojo/LaundryHops-IS` |

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Project Background and Problem](#2-project-background-and-problem)
3. [Objectives](#3-objectives)
4. [Scope and Limitations](#4-scope-and-limitations)
5. [Team Roles and Responsibilities](#5-team-roles-and-responsibilities)
6. [System Overview](#6-system-overview)
7. [Technical Requirements and Compliance Matrix](#7-technical-requirements-and-compliance-matrix)
8. [Advanced Database Design](#8-advanced-database-design)
9. [System Analysis and Design](#9-system-analysis-and-design)
10. [Interface Design](#10-interface-design)
11. [API Specification](#11-api-specification)
12. [Implementation Plan](#12-implementation-plan)
13. [Deliverables and Acceptance Criteria](#13-deliverables-and-acceptance-criteria)
14. [Conclusion](#14-conclusion)
15. [Appendices](#15-appendices)

---

## 1. Executive Summary

LaundryHops is a web-based laundry shop booking and order-tracking system for a single local laundry business. Customers register, browse laundry services and prices, book a drop-off date and time slot, then track their order from *pending* until it is *ready*, *delivered*, or *claimed*. Administrators manage services, confirm bookings, advance the wash workflow, record cash payments, and monitor daily operations.

The system is built as a three-tier application: a React single-page frontend, an Express REST API, and a PostgreSQL database. The current build already delivers the core customer and admin workflows, JWT authentication, role-based access, slot-capacity validation, and an automated API test suite.

This proposal extends that working foundation **beyond basic CRUD** by adding a database-centered business layer: five user-defined functions, five stored procedures, five triggers, five views, explicit transaction management, and a full audit trail. Critical operations — creating a booking, cancelling a booking, advancing an order status, and recording a payment — will execute through stored procedures inside `BEGIN` / `COMMIT` / `ROLLBACK` transactions. Database triggers will enforce pricing and workflow integrity and will write immutable audit records. Views will power the customer tracking screens and the admin dashboard.

The proposal also presents the required system analysis and design artifacts: system architecture, hierarchical input-process-output model, data flow diagrams, entity-relationship diagram with full data dictionary, and use case diagram. It closes with interface designs, API specifications, an implementation schedule, testing strategy, and team responsibilities.

**Expected outcome:** a defensible, integrated system in which the React frontend, Express API, and PostgreSQL advanced database objects work together as one coherent product.

---

## 2. Project Background and Problem

### 2.1 Context

Many small laundry shops still manage bookings through notebooks, chat messages, and manual receipts. This creates predictable operational problems:

- **Double bookings.** Staff accept more customers than a time slot can handle because availability is not centrally tracked.
- **Lost or inconsistent order records.** A customer's wash status is remembered by staff rather than recorded in a shared system.
- **Pricing inconsistencies.** Prices are recalculated manually, and discounts or service changes are difficult to trace.
- **Weak accountability.** When a price, status, or payment record changes, there is no reliable record of who changed it and when.
- **No management visibility.** Owners cannot easily answer basic questions such as daily revenue, pending payments, or how many orders are currently being washed.

### 2.2 Proposed Solution

LaundryHops centralizes the booking and order lifecycle in one web system:

- Customers browse a service catalog, choose a date and time slot, and receive a confirmed booking reference.
- The system enforces slot capacity, valid dates, service availability, and server-computed pricing.
- Staff move each order through a controlled status workflow and record cash payment only when the order is payable.
- Every important change is written to an audit trail.
- Admin dashboards and reports read from database views rather than ad-hoc queries scattered across the application.

### 2.3 Why Advanced Database Concepts Are Necessary

Basic CRUD alone cannot guarantee consistency when multiple users act at the same time. The advanced database layer is not decorative; it solves concrete problems:

| Business risk | Database mechanism |
|---|---|
| Two customers book the last slot simultaneously | Stored procedure + transaction + advisory lock + slot view |
| A booking is saved but its payment row is not | Atomic stored procedure with `COMMIT` / `ROLLBACK` |
| Total price is tampered with or computed differently by different clients | `BEFORE` trigger recalculates `total_amount` from the authoritative service price |
| An invalid status jump (e.g. `pending → ready`) is submitted | Stored procedure validates the state machine before updating |
| A price or status change cannot be traced | Audit triggers write old and new values to `audit_logs` |
| Dashboard queries become slow and inconsistent | Reusable views with indexed base tables |

---

## 3. Objectives

### 3.1 General Objective

To design and develop **LaundryHops**, a web-based laundry shop booking system that integrates a React frontend, an Express REST API, and a PostgreSQL database using advanced database objects, transaction management, and audit logging.

### 3.2 Specific Objectives

By the end of the project, the team will:

1. Provide a customer-facing catalog, booking flow, order tracking timeline, and cancellation flow.
2. Provide an admin dashboard for service management, booking queue management, status transitions, payment recording, and reporting.
3. Implement **five user-defined functions** that centralize pricing, slot availability, payment eligibility, customer summaries, and revenue computation.
4. Implement **five stored procedures** that perform multi-step business operations atomically.
5. Implement **five database triggers** that enforce pricing/validation rules and write audit and status-history records.
6. Implement **five database views** that serve the frontend and reporting endpoints.
7. Enforce transaction management with explicit `BEGIN`, `COMMIT`, and `ROLLBACK` for every multi-table operation.
8. Maintain an immutable audit trail for bookings, payments, and services.
9. Expose at least **ten REST API endpoints**; this proposal defines **24 endpoints**, of which 23 are business endpoints.
10. Produce the five required design diagrams and a complete data dictionary.
11. Validate the system through SQL tests, Postman/API tests, manual UI tests, and regression checks.
12. Demonstrate that the frontend, API, and database operate as one integrated system during the final defense.

---

## 4. Scope and Limitations

### 4.1 In Scope

| Area | Included |
|---|---|
| **User accounts** | Customer registration, login, JWT sessions, profile retrieval, role-based access |
| **Service catalog** | Public catalog, service detail, admin create/update/delete/archive |
| **Booking** | Date and time-slot selection, slot capacity of 5 per date + slot, server-computed total, booking notes |
| **Order tracking** | Status timeline, status history, customer cancellation while pending |
| **Admin operations** | Booking queue filters, controlled status advancement, dashboard statistics, customer list |
| **Payments** | One cash payment per booking, unpaid/paid states, payment recording when order is payable |
| **Advanced database layer** | 5 functions, 5 stored procedures, 5 triggers, 5 views, transactions, audit trail |
| **Reporting** | Daily revenue, dashboard totals, customer booking summary, audit log viewer |
| **Quality assurance** | Postman collection, automated smoke suite, manual test cases, regression checklist |
| **Documentation** | Proposal, ERD, data dictionary, API reference, demo walkthrough |

### 4.2 Out of Scope

The following are deliberately excluded to keep the project appropriate for a four-member course requirement:

- Online payment gateways (GCash, Maya, cards) — the shop collects cash on claim/delivery.
- SMS or email notifications.
- Courier or pickup/delivery route management.
- Multi-branch or franchise management.
- Native mobile applications.
- Inventory management for detergents and supplies.
- Payroll, accounting, and full point-of-sale features.
- External third-party integrations.

### 4.3 Limitations and Assumptions

- The system runs in a local development environment with PostgreSQL 14+.
- The business is a single laundry shop with three fixed daily time slots.
- Payments are recorded by staff; the system does not process money directly.
- The audit trail records application-level changes made through the API and database procedures. Direct superuser changes outside the application are discouraged but still captured by triggers when they occur.
- The system assumes a reliable local network between the browser, API, and database.

---

## 5. Team Roles and Responsibilities

The team is composed of **four members**, within the required 3–4 member range. Each member owns a distinct area, and all members participate in integration testing and defense preparation.

### 5.1 Role Matrix

| Member | Role | Primary Responsibilities | Key Deliverables |
|---|---|---|---|
| **Regie Inding** | Team Leader / Project Manager | Leads planning and scope control; maintains schedule and milestone reports; owns documentation, ERD narrative, proposal assembly, demo script, and final submission; signs off on API contract changes | Proposal, project plan, ERD documentation, milestone reports, demo walkthrough, submission package |
| **Bon Barry Brioso** | Frontend Developer | Builds the React interface; implements catalog, booking form, slot picker, tracking timeline, admin dashboard, audit log viewer, and API integration; maintains the Solarized Dark design system and responsive behavior | React pages/components, interface designs, API client, UI states and error handling |
| **Christian Mark Baje** | Backend Developer | Designs and implements the PostgreSQL schema; writes functions, stored procedures, triggers, views, and transactions; builds Express routes/controllers, JWT authentication, validation, and API integration with the advanced database objects | Database migrations/seeders, SQL objects, REST API, authentication, transaction manager, API reference |
| **Cipreano Mellomida** | QA Tester | Prepares the test plan and test cases; builds Postman collections and automated smoke tests; tests functions, procedures, triggers, views, transactions, API endpoints, and UI flows; records bugs and regression results | Postman collection/environment, manual test cases, bug reports, regression checklist, test summary |

### 5.2 Responsibility Assignment (RACI)

**R** = Responsible, **A** = Accountable, **C** = Consulted, **I** = Informed.

| Activity | Regie | Bon | Christian | Cipreano |
|---|---|---|---|---|
| Proposal and documentation | **A/R** | C | C | C |
| Scope, schedule, and sign-off | **A/R** | I | I | I |
| Database schema and advanced objects | C | I | **A/R** | C |
| REST API and authentication | C | C | **A/R** | C |
| React frontend and interface design | C | **A/R** | C | C |
| API contract and Postman collection | A | C | C | **R** |
| Test plan, bug reporting, regression | C | C | C | **A/R** |
| Integration testing | **A** | **R** | **R** | **R** |
| Defense demo and presentation | **A/R** | **R** | **R** | **R** |

### 5.3 Collaboration Rules

- The repository is the single source of truth; members commit only to their owned areas.
- The Postman collection is the shared API contract and is updated before breaking changes.
- Every phase ends with a working build, passing smoke tests, a regression check, and project-manager sign-off.
- Database changes must be delivered as migrations or versioned SQL scripts, never as undocumented manual edits.

---

## 6. System Overview

### 6.1 Product Description

LaundryHops is a booking and order-management system for a laundry shop. It has two user roles:

- **Customer** — registers, browses services, books a drop-off slot, tracks the order, cancels while pending, and views payment status.
- **Admin** — manages services, monitors bookings, advances order status, records payments, and reviews dashboard and audit information.

### 6.2 Core Customer Workflow

```text
Register → Login → Browse catalog → Choose service → Enter quantity
→ Choose drop-off date and available time slot → Confirm booking
→ Receive booking reference and total → Track status
→ Claim/deliver laundry → Payment recorded by staff
```

### 6.3 Core Admin Workflow

```text
Login → View dashboard → Review pending bookings → Confirm booking
→ Receive laundry → Mark washing → Mark ready → Record payment
→ Mark delivered/claimed → Review revenue and audit trail
```

### 6.4 Business Rules

| Rule | Description |
|---|---|
| **Slot capacity** | Maximum 5 active bookings per date + time slot; cancelled bookings free capacity. |
| **Time slots** | `09:00-11:00`, `13:00-15:00`, `16:00-18:00`. |
| **Valid date** | Drop-off date cannot be in the past. |
| **Quantity** | At least 0.5 (supports half-kilo laundry). |
| **Pricing** | `total_amount = service.price × quantity`, rounded to two decimals, computed by the database. |
| **Status flow** | `pending → confirmed → received → washing → ready → delivered` or `claimed`; cancellation allowed only from `pending` (customer) or `pending`/`confirmed` (admin). |
| **Payment** | Exactly one payment per booking; cash only; payable only when booking is `ready`, `delivered`, or `claimed`. |
| **Service deletion** | A service with existing bookings is archived (set unavailable) instead of deleted, preserving history. |
| **Audit** | Inserts, updates, and deletes on bookings, payments, and services are logged with actor and timestamp. |

### 6.5 Current Build vs. Proposed Extension

| Layer | Already present in the repository | Added or strengthened by this proposal |
|---|---|---|
| Frontend | Customer pages, admin pages, Solarized Dark theme, API client | Audit log viewer, revenue report, status-history timeline, view-backed dashboards |
| API | Auth, services, bookings, admin, payments endpoints | Endpoints for history, revenue, audit logs; controllers call procedures/functions/views |
| Database | `users`, `services`, `bookings`, `payments`, indexes, constraints | 5 functions, 5 procedures, 5 triggers, 5 views, `audit_logs`, `booking_status_history`, transaction scripts |
| QA | Postman collection, smoke suite, manual cases | SQL-level tests for functions/procedures/triggers/views, rollback tests, concurrency test |

---

## 7. Technical Requirements and Compliance Matrix

The assignment requires the following minimum technical components. The table below maps each requirement to a concrete design decision in LaundryHops.

| # | Requirement | LaundryHops Implementation | Evidence |
|---|---|---|---|
| 1 | Five (5) user-defined functions | `fn_calc_booking_total`, `fn_available_slots`, `fn_is_payable`, `fn_customer_booking_summary`, `fn_revenue_between` | Section 8.3; SQL appendix |
| 2 | Five (5) stored procedures | `sp_create_booking`, `sp_cancel_booking`, `sp_advance_booking_status`, `sp_record_payment`, `sp_delete_or_archive_service` | Section 8.4 |
| 3 | Five (5) database triggers | `trg_bookings_audit`, `trg_payments_audit`, `trg_services_audit`, `trg_bookings_validate_and_price`, `trg_bookings_status_history` | Section 8.5 |
| 4 | Five (5) database views | `vw_booking_details`, `vw_slot_availability`, `vw_customer_booking_summary`, `vw_daily_revenue`, `vw_admin_dashboard` | Section 8.6 |
| 5 | Transaction management | `BEGIN` / `COMMIT` / `ROLLBACK` around every multi-table procedure call; exception blocks and advisory locks | Section 8.7 |
| 6 | Audit trail / database logging | `audit_logs` table, JSONB old/new snapshots, actor identity, timestamps, read-only admin endpoint | Section 8.8 |
| 7 | At least 10 REST API endpoints | 24 endpoints defined (23 business endpoints + health check) | Section 11 |
| 8 | System Architecture Diagram | Three-tier architecture with React, Express, PostgreSQL objects, and QA client | Section 9.1 |
| 9 | Hierarchical IPO Model | Inputs, processes, outputs, and sub-process hierarchy | Section 9.2 |
| 10 | Data Flow Diagram | Context-level and level-1 DFD with processes and data stores | Section 9.3 |
| 11 | Entity Relationship Diagram | Six entities, attributes, data types, PK/FK, relationships, cardinalities, data dictionary | Section 9.4 |
| 12 | Use Case Diagram | Customer and admin actors with all major use cases | Section 9.5 |
| 13 | Interface designs / screenshots | Screen inventory, wireframes, design system, and page-to-database mapping | Section 10 |
| 14 | API specifications | Endpoint catalog, request/response examples, error catalog | Section 11 |
| 15 | Implementation plan | Phased schedule, owners, testing, risks, deliverables | Section 12 |

## 8. Advanced Database Design

### 8.1 Design Principles

The database layer follows five principles:

1. **The database is the final authority.** Pricing, slot capacity, status transitions, and payment eligibility are enforced in PostgreSQL, not only in the API or UI.
2. **Multi-step operations are atomic.** A booking and its payment are created together or not at all.
3. **Every important change is traceable.** Triggers record who changed what, when, and from which previous value.
4. **Read models are reusable.** Views provide consistent shapes for the frontend and reporting endpoints.
5. **The API is a thin orchestration layer.** Express validates input and authorization, then calls the appropriate function, procedure, or view.

### 8.2 Entity Overview

The proposed schema contains six tables:

| Table | Type | Purpose |
|---|---|---|
| `users` | Base table | Customers and administrators; authentication and role data. |
| `services` | Base table | Laundry service catalog, prices, units, availability. |
| `bookings` | Base table | Customer bookings, schedule, status, computed total. |
| `payments` | Base table | One cash payment per booking. |
| `booking_status_history` | Support table | Business-level timeline of status changes. |
| `audit_logs` | Support table | Immutable technical audit trail for bookings, payments, and services. |

The full ERD and data dictionary appear in Section 9.4.

### 8.3 Five User-Defined Functions

Functions are used for reusable, read-oriented business logic. They are called by procedures, views, or API read endpoints.

| # | Function | Signature | Purpose | Used By |
|---|---|---|---|---|
| 1 | `fn_calc_booking_total` | `(p_service_id INTEGER, p_quantity NUMERIC) RETURNS NUMERIC(10,2)` | Reads the service price and returns the authoritative booking total; rejects unavailable services and invalid quantities. | `sp_create_booking`, `POST /api/bookings` |
| 2 | `fn_available_slots` | `(p_date DATE) RETURNS TABLE(time_slot VARCHAR, booked INTEGER, capacity INTEGER, available BOOLEAN)` | Counts active bookings per slot for a date and returns capacity and availability. | `GET /api/bookings/slots`, booking form, `sp_create_booking` |
| 3 | `fn_is_payable` | `(p_status VARCHAR) RETURNS BOOLEAN` | Encapsulates the rule that only `ready`, `delivered`, or `claimed` bookings may be paid. | `sp_record_payment`, `PATCH /api/payments/:id` |
| 4 | `fn_customer_booking_summary` | `(p_user_id INTEGER) RETURNS TABLE(total_bookings BIGINT, active_bookings BIGINT, lifetime_value NUMERIC, last_booking_date DATE)` | Produces per-customer booking counts, active orders, paid value, and last booking date. | `GET /api/users`, customer profile summary |
| 5 | `fn_revenue_between` | `(p_start DATE, p_end DATE) RETURNS NUMERIC(12,2)` | Sums paid payments in a date range for revenue reporting. | `GET /api/admin/revenue`, dashboard |

**Why these functions matter:** they remove duplicated business logic from controllers, make the rules testable in SQL, and ensure that the admin dashboard and booking flow calculate the same values.

### 8.4 Five Stored Procedures

Stored procedures own multi-step write operations. Each procedure runs inside the API's transaction and raises exceptions that cause a `ROLLBACK`.

| # | Procedure | Parameters | Purpose | API Consumer |
|---|---|---|---|---|
| 1 | `sp_create_booking` | `p_user_id`, `p_service_id`, `p_quantity`, `p_delivery_date`, `p_time_slot`, `p_notes`, `OUT p_booking_id` | Locks the date+slot, verifies capacity and service availability, computes the total through `fn_calc_booking_total`, inserts the booking, and inserts the matching `unpaid` payment. | `POST /api/bookings` |
| 2 | `sp_cancel_booking` | `p_booking_id`, `p_actor_id`, `p_actor_role` | Verifies ownership/role, allows cancellation only while `pending`, sets status to `cancelled`, and deletes the unpaid payment row. | `PATCH /api/bookings/:id/cancel` |
| 3 | `sp_advance_booking_status` | `p_booking_id`, `p_new_status`, `p_actor_id` | Locks the booking, validates the allowed state transition, updates the status, and lets the status-history trigger record the change. | `PATCH /api/bookings/:id/status` |
| 4 | `sp_record_payment` | `p_payment_id`, `p_actor_id` | Locks the payment and booking, verifies `unpaid` status and `fn_is_payable(booking.status)`, then sets `paid` and `paid_at`. | `PATCH /api/payments/:id` |
| 5 | `sp_delete_or_archive_service` | `p_service_id`, `p_actor_id`, `OUT p_result` | Deletes a service only when it has no bookings; otherwise archives it by setting `is_available = false`, preserving historical records. | `DELETE /api/services/:id` |

**Procedure design notes:**

- `sp_create_booking` acquires a transaction-scoped advisory lock using `pg_advisory_xact_lock(hashtext(date || slot))`. This serializes competing bookings for the same slot and prevents the classic “last slot” race condition.
- `sp_cancel_booking` does not hard-delete the booking; it preserves the record for history and audit.
- `sp_advance_booking_status` reads the current status with `FOR UPDATE` so two admins cannot advance the same booking simultaneously.
- `sp_record_payment` is idempotency-safe: a second attempt on a paid payment raises an exception and the API returns `409`.
- `sp_delete_or_archive_service` implements the existing UI rule that a service with bookings cannot be deleted.

### 8.5 Five Database Triggers

Triggers enforce rules that must apply regardless of which client or script writes to the database.

| # | Trigger | Table / Event | Purpose |
|---|---|---|---|
| 1 | `trg_bookings_audit` | `AFTER INSERT OR UPDATE OR DELETE ON bookings` | Writes a JSONB before/after snapshot to `audit_logs`. |
| 2 | `trg_payments_audit` | `AFTER INSERT OR UPDATE OR DELETE ON payments` | Audits payment creation, amount changes, and paid/unpaid transitions. |
| 3 | `trg_services_audit` | `AFTER INSERT OR UPDATE OR DELETE ON services` | Audits price, name, unit, and availability changes. |
| 4 | `trg_bookings_validate_and_price` | `BEFORE INSERT OR UPDATE OF service_id, quantity ON bookings` | Recomputes `total_amount` from the authoritative service price and rejects invalid dates or quantities. |
| 5 | `trg_bookings_status_history` | `AFTER UPDATE OF status ON bookings` | Inserts a row into `booking_status_history` with old status, new status, actor, and timestamp. |

**Trigger design notes:**

- The three audit triggers share a single trigger function `fn_write_audit()`, which reads the actor from the transaction-local setting `app.current_user_id`.
- Audit rows are append-only. The application database role is granted `SELECT` and `INSERT` on `audit_logs` but not `UPDATE` or `DELETE`.
- `trg_bookings_validate_and_price` ensures that even a direct SQL insert cannot store a manipulated total.
- `trg_bookings_status_history` produces the customer-facing tracking timeline without extra application code.

### 8.6 Five Database Views

Views provide stable, reusable read models for the frontend and reporting endpoints.

| # | View | Columns / Shape | Purpose | API Consumer |
|---|---|---|---|---|
| 1 | `vw_booking_details` | Booking fields + customer identity + service details + payment state | One consistent booking shape for customer and admin lists/details. | `GET /api/bookings`, `GET /api/bookings/:id`, `GET /api/admin/bookings` |
| 2 | `vw_slot_availability` | `delivery_date`, `time_slot`, `booked`, `capacity`, `available` | Exposes daily slot capacity without exposing raw booking rows. | `GET /api/bookings/slots`, booking form |
| 3 | `vw_customer_booking_summary` | `user_id`, `full_name`, `email`, `total_bookings`, `active_bookings`, `lifetime_value`, `last_booking_date` | Customer list and profile metrics for admins. | `GET /api/users` |
| 4 | `vw_daily_revenue` | `payment_date`, `method`, `paid_count`, `gross_amount` | Daily revenue grouped by payment date and method. | `GET /api/admin/revenue` |
| 5 | `vw_admin_dashboard` | `customers`, `services`, `bookings`, `revenue`, `pending_payments`, `today_bookings` | Single-row dashboard summary. | `GET /api/admin/stats` |

**View design notes:**

- Views never expose `password_hash`.
- `vw_slot_availability` excludes `cancelled` bookings, matching the capacity rule.
- `vw_booking_details` is the canonical shape consumed by the React cards and tracking page, reducing frontend branching.
- Reporting views are read-only; writes continue to go through procedures.

### 8.7 Transaction Management

Every operation that touches more than one row or table is wrapped in an explicit transaction:

```text
BEGIN
  → set actor context
  → call stored procedure
  → procedure validates and writes all rows
  → COMMIT
                 if any validation or database error occurs:
  → ROLLBACK
  → return a safe error response to the client
```

#### 8.7.1 SQL Example — Create Booking

```sql
BEGIN;

SET LOCAL app.current_user_id = '42';

CALL sp_create_booking(
  42,                 -- customer id
  1,                  -- service id
  3,                  -- quantity
  DATE '2026-11-28',  -- drop-off date
  '13:00-15:00',      -- time slot
  'Separate whites',  -- notes
  NULL                -- OUT booking id
);

COMMIT;
```

If the slot is already full, the procedure raises an exception. The API catches it and issues `ROLLBACK`, so neither a booking nor a payment row is created.

#### 8.7.2 API Transaction Pattern

```js
const client = await pool.connect();
try {
  await client.query('BEGIN');
  await client.query("SET LOCAL app.current_user_id = $1", [req.user.id]);
  const result = await client.query(
    'CALL sp_create_booking($1,$2,$3,$4,$5,$6,NULL)',
    [req.user.id, serviceId, quantity, deliveryDate, timeSlot, notes]
  );
  await client.query('COMMIT');
  return res.status(201).json(result.rows[0]);
} catch (error) {
  await client.query('ROLLBACK');
  return next(mapDatabaseError(error));
} finally {
  client.release();
}
```

#### 8.7.3 Transactions Covered

| Operation | Transaction boundary | Rollback trigger |
|---|---|---|
| Create booking | Booking insert + payment insert | Full slot, unavailable service, invalid date/quantity, DB error |
| Cancel booking | Status update + payment deletion | Booking not found, not owned by actor, not pending |
| Advance status | Booking lock + status update + history insert | Invalid transition, booking already final, concurrent update |
| Record payment | Payment lock + payment update + audit insert | Already paid, booking not payable, payment missing |
| Delete/archive service | Existence check + delete or update | Service not found, permission failure |

#### 8.7.4 Concurrency Control

- **Advisory lock:** `sp_create_booking` takes a transaction-scoped advisory lock on the date+slot key, preventing two transactions from both reading “4 booked” and both inserting a fifth and sixth booking.
- **Row locks:** status and payment procedures use `SELECT ... FOR UPDATE` on the booking/payment row.
- **Isolation level:** the API uses PostgreSQL's default `READ COMMITTED`, which is sufficient because the critical sections use explicit locks.
- **Idempotency guards:** payment and status procedures check the current state before writing, so retries do not produce duplicate effects.

### 8.8 Audit Trail and Database Logging

#### 8.8.1 Audit Table

| Column | Type | Purpose |
|---|---|---|
| `id` | `BIGSERIAL` PK | Audit record identifier. |
| `table_name` | `VARCHAR(64)` | Source table (`bookings`, `payments`, `services`). |
| `record_id` | `BIGINT` | Primary key of the affected row. |
| `action` | `VARCHAR(10)` | `INSERT`, `UPDATE`, or `DELETE`. |
| `old_data` | `JSONB` | Row snapshot before the change (update/delete). |
| `new_data` | `JSONB` | Row snapshot after the change (insert/update). |
| `changed_by` | `INTEGER` FK → `users.id` | Actor, when known. |
| `changed_at` | `TIMESTAMPTZ` | Server timestamp, default `now()`. |

Indexes: `(table_name, record_id, changed_at DESC)` for record history and `(changed_at DESC)` for the admin audit feed.

#### 8.8.2 Actor Context

PostgreSQL triggers do not automatically know which application user performed an action. The API therefore sets a transaction-local variable before calling a write procedure:

```sql
SET LOCAL app.current_user_id = '42';
```

The shared trigger function reads it:

```sql
v_actor := NULLIF(current_setting('app.current_user_id', true), '')::INTEGER;
```

If an action is performed by a maintenance script or the database administrator without this setting, `changed_by` remains `NULL` and the audit row is still recorded.

#### 8.8.3 What Is Logged

| Table | Logged events | Sensitive data handling |
|---|---|---|
| `bookings` | Create, status change, quantity/date/slot change, cancellation, delete | No passwords; notes are business data. |
| `payments` | Create, amount change, paid/unpaid transition, delete | No card or bank data because payment is cash-only. |
| `services` | Create, price change, availability change, delete | No sensitive data. |
| `booking_status_history` | Every status transition | Actor and timestamp recorded. |

`users.password_hash` is never written to audit logs. If user auditing is added as a future enhancement, the trigger must redact that column before writing the JSONB snapshot.

#### 8.8.4 Audit Access and Retention

- Only administrators can read audit data through `GET /api/admin/audit-logs`.
- The application role cannot update or delete audit rows.
- Audit records are retained for at least one academic year; archival can be added later.
- The admin audit screen supports filtering by table, record id, action, actor, and date range.

### 8.9 How the Database Design Supports the Advanced Operations

| Advanced capability | Schema support | Application integration |
|---|---|---|
| **Centralized pricing** | `services.price`, `bookings.quantity`, `fn_calc_booking_total`, `trg_bookings_validate_and_price` | `POST /bookings` sends service and quantity; the database computes the total. |
| **Slot capacity** | `bookings(delivery_date, time_slot, status)`, `fn_available_slots`, `vw_slot_availability` | Slot picker reads the view; creation procedure re-checks under lock. |
| **Workflow integrity** | `bookings.status` enum, `STATUS_TRANSITIONS`, `sp_advance_booking_status` | Admin UI only shows valid next actions; API rejects invalid transitions. |
| **Payment integrity** | Unique `payments.booking_id`, `fn_is_payable`, `sp_record_payment` | Payment screen enables “Mark paid” only for payable bookings. |
| **Auditability** | `audit_logs`, audit triggers, `app.current_user_id` | Admin audit viewer and per-booking history. |
| **Reporting** | `vw_daily_revenue`, `vw_admin_dashboard`, `vw_customer_booking_summary` | Dashboard and revenue pages read pre-shaped data. |
| **Atomicity** | InnoDB-style transactional PostgreSQL tables, procedures, API transaction manager | `BEGIN` / `COMMIT` / `ROLLBACK` around all multi-step writes. |
| **Security** | Role enum, bcrypt hash, JWT middleware, least-privilege DB roles | Customers see only their own records; admins see operational data. |

### 8.10 Security and Data Integrity

- **Authentication:** bcrypt password hashing (cost 10) and signed JWTs with a one-day expiration.
- **Authorization:** `verifyToken` middleware authenticates; `requireAdmin` protects admin routes; ownership checks protect customer bookings.
- **Input validation:** API validates types, enums, dates, and numeric ranges; database constraints and triggers validate again.
- **SQL injection prevention:** parameterized queries only; no string concatenation of user input into SQL.
- **Least privilege:** the application database role has DML rights on business tables and execute rights on the required functions/procedures, but no ability to alter audit history.
- **Referential integrity:** foreign keys with `CASCADE` for user bookings and payments, `RESTRICT` for services referenced by bookings.
- **Data privacy:** API responses never include `password_hash`; audit snapshots exclude credentials.

## 9. System Analysis and Design

This section presents the five required diagrams. Mermaid source is included so the diagrams render directly in GitHub, VS Code, and Markdown previewers and can be exported to PNG/PDF for the final submission.

### 9.1 System Architecture Diagram

LaundryHops uses a three-tier architecture with a clear separation between presentation, application logic, and data.

```mermaid
flowchart TB
    subgraph CLIENT["Client Layer"]
        C["Customer Browser"]
        A["Admin Browser"]
    end

    subgraph FE["Presentation Layer - React SPA (Vite)"]
        UI["Pages and Components"]
        AX["Axios API Client"]
        CTX["Auth Context / JWT Storage"]
    end

    subgraph BE["Application Layer - Express REST API"]
        RT["Routes"]
        MW["Middleware: JWT, Role Guard, Validation"]
        CTRL["Controllers"]
        TX["Transaction Manager"]
        ERR["Error Mapper"]
    end

    subgraph DB["Data Layer - PostgreSQL 14+"]
        TBL[("Base Tables")]
        VW[("Views")]
        FN["User-Defined Functions"]
        SP["Stored Procedures"]
        TRG["Triggers"]
        AUD[("audit_logs")]
    end

    QA["Postman / QA Suite"]

    C --> UI
    A --> UI
    UI --> CTX
    UI --> AX
    AX -->|"HTTPS / JSON + Bearer JWT"| RT
    QA -->|"REST requests"| RT
    RT --> MW
    MW --> CTRL
    CTRL --> TX
    CTRL -->|"SELECT"| VW
    CTRL -->|"SELECT"| FN
    TX -->|"BEGIN / CALL / COMMIT / ROLLBACK"| SP
    SP --> TBL
    SP --> FN
    TBL --> TRG
    TRG --> AUD
    ERR --> AX
```

**Architecture notes:**

- The browser never connects directly to PostgreSQL.
- Every protected request carries a JWT; middleware resolves the user and role before the controller runs.
- Write operations pass through the transaction manager and stored procedures.
- Read-heavy screens use views and functions to avoid duplicating query logic.
- Postman and the automated smoke suite exercise the same public API used by the frontend.

### 9.2 Hierarchical Input-Process-Output (IPO) Model

The IPO model decomposes LaundryHops into six functional process groups. Each group receives inputs, applies business rules, and produces outputs.

```mermaid
flowchart LR
    subgraph IN["INPUTS"]
        I1["Registration and login credentials"]
        I2["Service name, price, unit, availability"]
        I3["Booking service, quantity, date, slot, notes"]
        I4["Status update requests"]
        I5["Payment confirmation"]
        I6["Filters, date ranges, audit queries"]
    end

    subgraph PROC["PROCESSES"]
        P1["1.0 Authentication and Authorization"]
        P2["2.0 Service Catalog Management"]
        P3["3.0 Booking and Slot Scheduling"]
        P4["4.0 Order Status Tracking"]
        P5["5.0 Payment Recording"]
        P6["6.0 Reporting and Audit"]
    end

    subgraph OUT["OUTPUTS"]
        O1["JWT session and user profile"]
        O2["Public service catalog"]
        O3["Booking confirmation and reference"]
        O4["Status timeline and history"]
        O5["Payment receipt and paid status"]
        O6["Dashboard, revenue report, audit trail"]
    end

    I1 --> P1 --> O1
    I2 --> P2 --> O2
    I3 --> P3 --> O3
    I4 --> P4 --> O4
    I5 --> P5 --> O5
    I6 --> P6 --> O6
```

#### 9.2.1 IPO Hierarchy Table

| Level | Process | Inputs | Sub-processes | Outputs |
|---|---|---|---|---|
| 0 | LaundryHops System | Customer and admin actions | Six functional groups | Working booking and management system |
| 1.0 | Authentication | Email, password, JWT | Register, login, token validation, role check | Session, profile, access decision |
| 2.0 | Service Management | Service details, price, availability | Create, update, archive/delete, list | Catalog and admin service list |
| 3.0 | Booking and Scheduling | Service, quantity, date, slot, notes | Check capacity, compute total, create booking + payment | Booking confirmation |
| 4.0 | Order Tracking | Booking id, target status | Validate transition, update status, write history | Timeline and current status |
| 5.0 | Payment Recording | Payment id, booking status | Check payability, set paid, timestamp | Paid payment and receipt |
| 6.0 | Reporting and Audit | Date range, filters | Aggregate views, audit queries | Dashboard, revenue, audit log |

### 9.3 Data Flow Diagram (DFD)

#### 9.3.1 Context Diagram (Level 0)

```mermaid
flowchart LR
    C["Customer"]
    A["Admin"]

    S(("LaundryHops System"))

    C -->|"Registration, login, booking request, cancellation, tracking query"| S
    S -->|"Catalog, booking confirmation, status timeline, payment status"| C

    A -->|"Login, service data, status update, payment confirmation, report query"| S
    S -->|"Booking queue, dashboard, revenue report, audit trail"| A
```

#### 9.3.2 Level 1 Data Flow Diagram

```mermaid
flowchart LR
    C["Customer"]
    A["Admin"]

    P1(("1.0 Authentication"))
    P2(("2.0 Service Management"))
    P3(("3.0 Booking and Scheduling"))
    P4(("4.0 Order Tracking"))
    P5(("5.0 Payment Recording"))
    P6(("6.0 Reporting and Audit"))

    D1[("D1 - users")]
    D2[("D2 - services")]
    D3[("D3 - bookings")]
    D4[("D4 - payments")]
    D5[("D5 - booking_status_history")]
    D6[("D6 - audit_logs")]

    C -->|"credentials"| P1
    P1 -->|"JWT and profile"| C
    P1 -->|"read/write user"| D1

    A -->|"service details"| P2
    P2 -->|"catalog"| C
    P2 -->|"read/write service"| D2
    P2 -->|"service changes"| D6

    C -->|"booking request"| P3
    P3 -->|"confirmation"| C
    P3 -->|"read service"| D2
    P3 -->|"check capacity"| D3
    P3 -->|"insert booking"| D3
    P3 -->|"insert payment"| D4

    A -->|"status update"| P4
    P4 -->|"timeline"| C
    P4 -->|"update status"| D3
    P4 -->|"history row"| D5

    A -->|"payment confirmation"| P5
    P5 -->|"paid status"| C
    P5 -->|"read booking"| D3
    P5 -->|"update payment"| D4

    A -->|"report/audit query"| P6
    P6 -->|"dashboard, revenue, audit"| A
    P6 -->|"read"| D1
    P6 -->|"read"| D2
    P6 -->|"read"| D3
    P6 -->|"read"| D4
    P6 -->|"read"| D5
    P6 -->|"read"| D6
```

**DFD notes:**

- `D5` and `D6` are written by triggers rather than directly by controllers, which is why the level-1 diagram shows them as outputs of the relevant process groups.
- The customer never writes directly to services, payments, or audit stores.
- Admin reporting reads from views over `D1`–`D4` and from the audit store.

### 9.4 Entity Relationship Diagram (ERD)

#### 9.4.1 ERD

```mermaid
erDiagram
    USERS ||--o{ BOOKINGS : "places"
    USERS ||--o{ BOOKING_STATUS_HISTORY : "changes"
    USERS ||--o{ AUDIT_LOGS : "performs"
    SERVICES ||--o{ BOOKINGS : "requested as"
    BOOKINGS ||--|| PAYMENTS : "settled by"
    BOOKINGS ||--o{ BOOKING_STATUS_HISTORY : "has"

    USERS {
        serial id PK
        varchar100 full_name "NOT NULL"
        varchar255 email UK "UNIQUE, NOT NULL"
        varchar255 password_hash "NOT NULL, bcrypt"
        varchar20 phone "nullable"
        text address "nullable"
        enum role "customer or admin"
        timestamptz created_at "NOT NULL"
        timestamptz updated_at "NOT NULL"
    }

    SERVICES {
        serial id PK
        varchar100 name UK "UNIQUE, NOT NULL"
        text description "nullable"
        numeric10_2 price "NOT NULL, >= 0"
        enum unit "per_kg, per_item, fixed"
        boolean is_available "default true"
        timestamptz created_at "NOT NULL"
        timestamptz updated_at "NOT NULL"
    }

    BOOKINGS {
        serial id PK
        integer user_id FK "users.id, CASCADE"
        integer service_id FK "services.id, RESTRICT"
        numeric10_2 quantity "NOT NULL, >= 0.5"
        date delivery_date "NOT NULL, not past"
        enum time_slot "three fixed slots"
        enum status "pending through cancelled"
        numeric10_2 total_amount "computed by DB"
        text notes "nullable"
        timestamptz created_at "NOT NULL"
        timestamptz updated_at "NOT NULL"
    }

    PAYMENTS {
        serial id PK
        integer booking_id FK "bookings.id, UNIQUE, CASCADE"
        numeric10_2 amount "NOT NULL, >= 0"
        enum method "cash"
        enum status "unpaid or paid"
        timestamptz paid_at "nullable"
        timestamptz created_at "NOT NULL"
        timestamptz updated_at "NOT NULL"
    }

    BOOKING_STATUS_HISTORY {
        bigserial id PK
        integer booking_id FK "bookings.id, CASCADE"
        varchar20 old_status "nullable"
        varchar20 new_status "NOT NULL"
        integer changed_by FK "users.id, SET NULL"
        timestamptz changed_at "default now()"
        text note "nullable"
    }

    AUDIT_LOGS {
        bigserial id PK
        varchar64 table_name "bookings, payments, services"
        bigint record_id "logical row reference"
        varchar10 action "INSERT, UPDATE, DELETE"
        jsonb old_data "nullable"
        jsonb new_data "nullable"
        integer changed_by FK "users.id, SET NULL"
        timestamptz changed_at "default now()"
    }
```

#### 9.4.2 Relationship and Cardinality Summary

| Relationship | Cardinality | Parent | Child / FK | On update | On delete | Business meaning |
|---|---|---|---|---|---|---|
| User places bookings | **1 : N** | `users.id` | `bookings.user_id` | CASCADE | CASCADE | One customer can create many bookings; deleting a customer removes their bookings. |
| Service is requested in bookings | **1 : N** | `services.id` | `bookings.service_id` | CASCADE | RESTRICT | One service can appear in many bookings; a service with bookings cannot be deleted. |
| Booking has payment | **1 : 1** | `bookings.id` | `payments.booking_id` (UNIQUE) | CASCADE | CASCADE | Every booking has exactly one cash payment; deleting a booking removes its payment. |
| Booking has status history | **1 : N** | `bookings.id` | `booking_status_history.booking_id` | CASCADE | CASCADE | One booking accumulates many status transitions. |
| User changes status history | **1 : N** | `users.id` | `booking_status_history.changed_by` | CASCADE | SET NULL | An admin may change many statuses; history survives if the user is removed. |
| User performs audit actions | **1 : N** | `users.id` | `audit_logs.changed_by` | CASCADE | SET NULL | Audit rows record the actor but remain even if the account is removed. |
| Audit row references a business record | **logical N : 1** | `audit_logs.table_name + record_id` | target table PK | — | — | Polymorphic reference; intentionally not a physical FK so audit rows survive source deletion. |

**Cardinality reading guide:** `1 : N` means one parent row relates to zero or many child rows; `1 : 1` means exactly one row on each side for active data. The `PAYMENTS` relationship is enforced as one-to-one by the unique constraint on `payments.booking_id`.

#### 9.4.3 Indexes and Constraints That Support the Design

| Index / constraint | Table | Purpose |
|---|---|---|
| `UNIQUE (email)` | `users` | Prevent duplicate accounts. |
| `UNIQUE (name)` | `services` | Prevent duplicate service names. |
| `UNIQUE (booking_id)` | `payments` | Enforce one payment per booking. |
| `(delivery_date, time_slot)` | `bookings` | Fast slot-capacity counts and availability views. |
| `(status)` | `bookings` | Fast admin status filters and dashboard counts. |
| `(user_id, created_at DESC)` | `bookings` | Fast customer booking history. |
| `(status)` | `payments` | Fast unpaid/pending revenue queries. |
| `(table_name, record_id, changed_at DESC)` | `audit_logs` | Fast per-record audit history. |
| `CHECK (price >= 0)` | `services` | Reject negative prices. |
| `CHECK (quantity >= 0.5)` | `bookings` | Enforce minimum quantity. |
| `CHECK (total_amount >= 0)` | `bookings` | Reject invalid totals. |
| `CHECK (amount >= 0)` | `payments` | Reject negative payments. |

#### 9.4.4 Data Dictionary

##### `users`

| Column | Type | Null | Default | Key / Constraint | Description |
|---|---|---|---|---|---|
| `id` | `SERIAL` | No | auto | **PK** | Surrogate user identifier. |
| `full_name` | `VARCHAR(100)` | No | — | not empty | Customer or admin display name. |
| `email` | `VARCHAR(255)` | No | — | **UNIQUE**, valid email | Login identifier; stored lower-case. |
| `password_hash` | `VARCHAR(255)` | No | — | bcrypt cost 10 | Never returned by the API. |
| `phone` | `VARCHAR(20)` | Yes | `NULL` | — | Contact number. |
| `address` | `TEXT` | Yes | `NULL` | — | Customer address. |
| `role` | `ENUM` | No | `customer` | `customer` \| `admin` | Authorization level. |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | — | Creation timestamp. |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | — | Last update timestamp. |

##### `services`

| Column | Type | Null | Default | Key / Constraint | Description |
|---|---|---|---|---|---|
| `id` | `SERIAL` | No | auto | **PK** | Surrogate service identifier. |
| `name` | `VARCHAR(100)` | No | — | **UNIQUE**, not empty | Service name, e.g. “Wash & Fold”. |
| `description` | `TEXT` | Yes | `NULL` | — | Catalog description. |
| `price` | `NUMERIC(10,2)` | No | — | `CHECK (price >= 0)` | Price in Philippine pesos per unit. |
| `unit` | `ENUM` | No | `per_kg` | `per_kg` \| `per_item` \| `fixed` | How quantity is interpreted. |
| `is_available` | `BOOLEAN` | No | `TRUE` | — | Unavailable services cannot be booked. |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | — | Creation timestamp. |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | — | Last update timestamp. |

##### `bookings`

| Column | Type | Null | Default | Key / Constraint | Description |
|---|---|---|---|---|---|
| `id` | `SERIAL` | No | auto | **PK** | Surrogate booking identifier. |
| `user_id` | `INTEGER` | No | — | **FK** → `users.id`, `ON DELETE CASCADE` | Customer who placed the booking. |
| `service_id` | `INTEGER` | No | — | **FK** → `services.id`, `ON DELETE RESTRICT` | Booked service. |
| `quantity` | `NUMERIC(10,2)` | No | — | `CHECK (quantity >= 0.5)` | Kilograms, items, or fixed units. |
| `delivery_date` | `DATE` | No | — | `>= CURRENT_DATE` enforced by trigger/API | Drop-off date at the shop. |
| `time_slot` | `ENUM` | No | — | one of three slots | Drop-off window. |
| `status` | `ENUM` | No | `pending` | state machine | Current order status. |
| `total_amount` | `NUMERIC(10,2)` | No | `0` | `CHECK (total_amount >= 0)`; computed by trigger | Amount due in PHP. |
| `notes` | `TEXT` | Yes | `NULL` | — | Customer remarks, e.g. fabric care. |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | — | Creation timestamp. |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | — | Last update timestamp. |

**Booking status values:** `pending`, `confirmed`, `received`, `washing`, `ready`, `delivered`, `claimed`, `cancelled`.

**Time slot values:** `09:00-11:00`, `13:00-15:00`, `16:00-18:00`.

##### `payments`

| Column | Type | Null | Default | Key / Constraint | Description |
|---|---|---|---|---|---|
| `id` | `SERIAL` | No | auto | **PK** | Surrogate payment identifier. |
| `booking_id` | `INTEGER` | No | — | **FK** → `bookings.id`, **UNIQUE**, `ON DELETE CASCADE` | One payment per booking. |
| `amount` | `NUMERIC(10,2)` | No | — | `CHECK (amount >= 0)` | Amount due, mirrors booking total. |
| `method` | `ENUM` | No | `cash` | `cash` only | Payment method. |
| `status` | `ENUM` | No | `unpaid` | `unpaid` \| `paid` | Settlement state. |
| `paid_at` | `TIMESTAMPTZ` | Yes | `NULL` | set when paid | Timestamp of payment recording. |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | — | Creation timestamp. |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | — | Last update timestamp. |

##### `booking_status_history`

| Column | Type | Null | Default | Key / Constraint | Description |
|---|---|---|---|---|---|
| `id` | `BIGSERIAL` | No | auto | **PK** | History record identifier. |
| `booking_id` | `INTEGER` | No | — | **FK** → `bookings.id`, `ON DELETE CASCADE` | Booking whose status changed. |
| `old_status` | `VARCHAR(20)` | Yes | `NULL` | — | Status before the change. |
| `new_status` | `VARCHAR(20)` | No | — | not empty | Status after the change. |
| `changed_by` | `INTEGER` | Yes | `NULL` | **FK** → `users.id`, `ON DELETE SET NULL` | Admin or system actor. |
| `changed_at` | `TIMESTAMPTZ` | No | `now()` | — | When the change occurred. |
| `note` | `TEXT` | Yes | `NULL` | — | Optional reason or remark. |

##### `audit_logs`

| Column | Type | Null | Default | Key / Constraint | Description |
|---|---|---|---|---|---|
| `id` | `BIGSERIAL` | No | auto | **PK** | Audit record identifier. |
| `table_name` | `VARCHAR(64)` | No | — | not empty | Source table name. |
| `record_id` | `BIGINT` | No | — | logical reference | Primary key of the affected row. |
| `action` | `VARCHAR(10)` | No | — | `INSERT` \| `UPDATE` \| `DELETE` | Type of change. |
| `old_data` | `JSONB` | Yes | `NULL` | — | Row snapshot before change. |
| `new_data` | `JSONB` | Yes | `NULL` | — | Row snapshot after change. |
| `changed_by` | `INTEGER` | Yes | `NULL` | **FK** → `users.id`, `ON DELETE SET NULL` | Actor from `app.current_user_id`. |
| `changed_at` | `TIMESTAMPTZ` | No | `now()` | — | Server timestamp of the change. |

### 9.5 Use Case Diagram

```mermaid
flowchart LR
    C(["Customer"])
    A(["Admin"])

    subgraph SYS["LaundryHops System"]
        UC0(["Register / Login"])
        UC1(["Browse Service Catalog"])
        UC2(["Check Slot Availability"])
        UC3(["Create Booking"])
        UC4(["View My Bookings"])
        UC5(["Track Order Status"])
        UC6(["Cancel Pending Booking"])
        UC7(["View Payment Status"])

        UC8(["Manage Services"])
        UC9(["View Admin Dashboard"])
        UC10(["Manage Booking Queue"])
        UC11(["Advance Order Status"])
        UC12(["Record Payment"])
        UC13(["View Revenue Report"])
        UC14(["View Audit Trail"])
        UC15(["View Customer List"])
    end

    C --> UC0
    C --> UC1
    C --> UC2
    C --> UC3
    C --> UC4
    C --> UC5
    C --> UC6
    C --> UC7

    A --> UC0
    A --> UC8
    A --> UC9
    A --> UC10
    A --> UC11
    A --> UC12
    A --> UC13
    A --> UC14
    A --> UC15

    UC3 -.->|"includes"| UC2
    UC10 -.->|"includes"| UC11
    UC12 -.->|"extends"| UC11
    UC5 -.->|"includes"| UC4
    UC14 -.->|"includes"| UC9
```

#### 9.5.1 Key Use Case Descriptions

| Use case | Actor | Precondition | Main flow | Postcondition | Exceptions |
|---|---|---|---|---|---|
| **Create Booking** | Customer | Logged in; service available; date is today or later | 1. Select service. 2. Enter quantity. 3. View slot availability. 4. Choose date and slot. 5. Submit. 6. System computes total, creates booking and unpaid payment. | Booking exists with `pending` status and one unpaid payment. | Slot full (`409`), invalid date/quantity (`400`), service unavailable (`400`). |
| **Cancel Booking** | Customer | Logged in; owns the booking; status is `pending` | 1. Open booking. 2. Choose cancel. 3. Confirm. 4. System sets `cancelled` and removes unpaid payment. | Booking cancelled; slot capacity released; no payment row. | Not owner (`403`), not pending (`409`). |
| **Advance Order Status** | Admin | Logged in as admin; booking not final | 1. Open booking queue. 2. Select next valid status. 3. Confirm. 4. System validates transition and writes history. | Booking has new status and a history row. | Invalid transition (`400`), final state (`409`), concurrent update. |
| **Record Payment** | Admin | Logged in as admin; booking is `ready`, `delivered`, or `claimed`; payment is unpaid | 1. Open payments. 2. Select unpaid payment. 3. Confirm. 4. System sets `paid` and `paid_at`. | Payment paid; revenue views update. | Not payable (`409`), already paid (`409`). |
| **View Admin Dashboard** | Admin | Logged in as admin | 1. Open dashboard. 2. System reads `vw_admin_dashboard` and status counts. | Dashboard displays current totals. | None under normal operation. |
| **View Audit Trail** | Admin | Logged in as admin | 1. Open audit log. 2. Filter by table, record, action, actor, or date. 3. System reads `audit_logs`. | Audit records displayed read-only. | Empty result set. |

## 10. Interface Design

### 10.1 Design Direction

LaundryHops uses a **Solarized Dark** theme with Material-style components. The design goals are clarity, low visual fatigue during long admin sessions, and strong status visibility.

| Element | Design decision |
|---|---|
| **Background** | `#002b36` (Solarized base) |
| **Surfaces** | `#073642` cards, navbar, inputs, modals |
| **Primary action** | Solarized blue `#268bd2` |
| **Success** | Solarized green `#859900` |
| **Warning** | Solarized orange `#cb4b16` |
| **Danger** | Solarized red `#dc322f` |
| **Headings** | Warm off-white `#eee8d5` |
| **Body text** | Soft gray-teal `#839496` |
| **Typography** | Poppins for headings, Inter for body |
| **Status badges** | Color-coded per booking state |
| **Feedback** | Toast notifications for success, validation, and server errors |
| **Accessibility** | Visible focus states, WCAG AA contrast, no color-only status meaning (labels included) |

### 10.2 Screen Inventory

| Screen | Existing / planned file | Role | Purpose | Primary data source |
|---|---|---|---|---|
| Login | `frontend/src/pages/Login.jsx` | Public | Authenticate and store JWT | `users`, `POST /auth/login` |
| Register | `frontend/src/pages/Register.jsx` | Public | Create customer account | `users`, `POST /auth/register` |
| Service Catalog | `frontend/src/pages/Catalog.jsx` | Customer | Browse services and prices | `services`, `GET /services` |
| Booking Form | `frontend/src/pages/Booking.jsx` | Customer | Select quantity, date, slot; confirm | `fn_available_slots`, `sp_create_booking` |
| My Bookings | `frontend/src/pages/MyBookings.jsx` | Customer | List own bookings and statuses | `vw_booking_details` |
| Tracking | `frontend/src/pages/Tracking.jsx` | Customer | Show status timeline and payment state | `vw_booking_details`, `booking_status_history` |
| Admin Dashboard | `frontend/src/pages/admin/AdminDashboard.jsx` | Admin | Totals and per-status counts | `vw_admin_dashboard` |
| Admin Bookings | `frontend/src/pages/admin/AdminBookings.jsx` | Admin | Filter queue and advance status | `vw_booking_details`, `sp_advance_booking_status` |
| Admin Services | `frontend/src/pages/admin/AdminServices.jsx` | Admin | Create, edit, archive/delete services | `services`, `sp_delete_or_archive_service` |
| Admin Payments | `frontend/src/pages/admin/AdminPayments.jsx` | Admin | View unpaid/paid and record payment | `payments`, `sp_record_payment` |
| Revenue Report | Planned `frontend/src/pages/admin/AdminRevenue.jsx` | Admin | Daily and range revenue | `vw_daily_revenue`, `fn_revenue_between` |
| Audit Log | Planned `frontend/src/pages/admin/AdminAudit.jsx` | Admin | Read-only audit trail with filters | `audit_logs`, `GET /admin/audit-logs` |

### 10.3 Wireframes

#### 10.3.1 Customer Booking Screen

```text
+--------------------------------------------------------------------------+
|  LaundryHops        Catalog    My Bookings    Track        Juan  [Logout] |
+--------------------------------------------------------------------------+
|  BOOK A SERVICE                                                          |
|                                                                          |
|  Service      [ Wash & Fold v ]                     Price: P60.00 / kg    |
|  Quantity     [   3.0   ] kg                                             |
|  Drop-off     [ 2026-11-28 ]                                             |
|                                                                          |
|  Time slot                                                               |
|    ( ) 09:00 - 11:00   Full                                              |
|    (o) 13:00 - 15:00   3 of 5 slots left                                 |
|    ( ) 16:00 - 18:00   5 of 5 slots left                                 |
|                                                                          |
|  Notes        [ Separate whites                                        ] |
|                                                                          |
|  Total due    P180.00                                                    |
|                                                                          |
|  [ Place booking ]                          [ Cancel ]                   |
+--------------------------------------------------------------------------+
|  Reminder: bring your laundry to the shop on the selected date and slot. |
+--------------------------------------------------------------------------+
```

**Validation states:** the date picker disables past dates; full slots are disabled with a “Full” label; the total updates from the server-computed price; submission is disabled while the request is in flight.

#### 10.3.2 Customer Tracking Screen

```text
+--------------------------------------------------------------------------+
|  Booking #101                                       Status: WASHING        |
|  Wash & Fold · 3.0 kg · P180.00                                           |
|  Drop-off: 28 Nov 2026 · 13:00 - 15:00                                    |
+--------------------------------------------------------------------------+
|  ORDER TIMELINE                                                          |
|                                                                          |
|  [x] Pending      28 Nov 09:12                                           |
|  [x] Confirmed    28 Nov 09:20   by admin                                 |
|  [x] Received     28 Nov 13:04   by admin                                 |
|  [>] Washing      in progress                                            |
|  [ ] Ready                                                               |
|  [ ] Delivered / Claimed                                                 |
+--------------------------------------------------------------------------+
|  PAYMENT                                                                 |
|  Cash on claim · P180.00 · [ UNPAID ]                                     |
+--------------------------------------------------------------------------+
|  [ Cancel booking ]  (enabled only while Pending)                        |
+--------------------------------------------------------------------------+
```

#### 10.3.3 Admin Dashboard

```text
+--------------------------------------------------------------------------+
|  LaundryHops Admin       Dashboard  Bookings  Services  Payments  Audit   |
+--------------------------------------------------------------------------+
|  TODAY                                                                   |
|  +-------------+ +-------------+ +-------------+ +-------------+         |
|  | Customers   | | Bookings    | | Revenue     | | Pending Pay |         |
|  |     42      | |     18      | | P 7,420.00  | |      6      |         |
|  +-------------+ +-------------+ +-------------+ +-------------+         |
|                                                                          |
|  BOOKINGS BY STATUS                                                      |
|  Pending 5 | Confirmed 3 | Received 2 | Washing 4 | Ready 2 | Claimed 2  |
|                                                                          |
|  TODAY'S QUEUE                                                           |
|  #101  Juan Dela Cruz   Wash & Fold   13:00-15:00   Washing   [Update]   |
|  #102  Maria Santos     Dry Cleaning 16:00-18:00   Pending   [Update]   |
+--------------------------------------------------------------------------+
```

#### 10.3.4 Admin Audit Log

```text
+--------------------------------------------------------------------------+
|  Audit Trail                                                             |
|  Table [ bookings v ]  Action [ All v ]  Actor [ admin@... v ]           |
|  Date from [ 2026-11-01 ]  to [ 2026-11-30 ]            [ Apply ]        |
+--------------------------------------------------------------------------+
|  Time              Table      Record  Action   Actor        Summary       |
|  2026-11-28 09:20  bookings   101     UPDATE   admin        pending→confirmed |
|  2026-11-28 09:21  payments   51      INSERT   admin        unpaid P180   |
|  2026-11-28 13:04  bookings   101     UPDATE   admin        confirmed→received |
|  2026-11-28 14:10  services   2       UPDATE   admin        price 90→95   |
+--------------------------------------------------------------------------+
|  Read-only. Audit records cannot be edited or deleted.                    |
+--------------------------------------------------------------------------+
```

### 10.4 Interface-to-Database Mapping

| User action | UI control | API call | Database object |
|---|---|---|---|
| View available slots | Date picker + slot list | `GET /bookings/slots?date=` | `fn_available_slots`, `vw_slot_availability` |
| Place booking | “Place booking” button | `POST /bookings` | `sp_create_booking`, `fn_calc_booking_total` |
| View tracking | Tracking page | `GET /bookings/:id` + `GET /bookings/:id/history` | `vw_booking_details`, `booking_status_history` |
| Cancel booking | “Cancel booking” | `PATCH /bookings/:id/cancel` | `sp_cancel_booking` |
| Advance status | Admin status control | `PATCH /bookings/:id/status` | `sp_advance_booking_status`, history trigger |
| Record payment | “Mark as paid” | `PATCH /payments/:id` | `sp_record_payment`, `fn_is_payable` |
| View dashboard | Dashboard page | `GET /admin/stats` | `vw_admin_dashboard` |
| View revenue | Revenue page | `GET /admin/revenue` | `vw_daily_revenue`, `fn_revenue_between` |
| View audit trail | Audit page | `GET /admin/audit-logs` | `audit_logs` |
| Delete/archive service | Service row action | `DELETE /services/:id` | `sp_delete_or_archive_service` |

### 10.5 Responsive and Error-State Design

- **Mobile:** the customer booking and tracking screens stack vertically; tables become cards on small screens.
- **Loading:** skeleton cards for catalog/dashboard; disabled submit buttons during writes.
- **Empty:** “No bookings yet” call-to-action; “No audit records match these filters.”
- **Errors:** inline field errors for validation; toast for server errors; full-page fallback for network failure.
- **Confirmation:** destructive actions (cancel, archive) use a confirmation dialog with the record name.

## 11. API Specification

### 11.1 Conventions

| Item | Value |
|---|---|
| **Base URL** | `http://localhost:5000/api` |
| **Protocol** | HTTP/1.1, JSON request and response bodies |
| **Authentication** | `Authorization: Bearer <JWT>` on protected routes |
| **Roles** | `customer` and `admin` |
| **Token lifetime** | 1 day (configurable via `JWT_EXPIRES_IN`) |
| **Password storage** | bcrypt cost 10; never returned |
| **Error envelope** | `{ "message": "Human-readable explanation" }` |
| **Date format** | `YYYY-MM-DD` |
| **Money format** | JSON number or two-decimal string, PHP currency |
| **List envelope** | Named arrays such as `{ "bookings": [...] }` |

Access labels: **public**, **user**, **owner/admin**, **admin**.

### 11.2 Endpoint Catalog (24 Endpoints)

#### System

| # | Method | Endpoint | Access | Description | Database object |
|---|---|---|---|---|---|
| 1 | `GET` | `/health` | public | Service health check | — |

#### Authentication

| # | Method | Endpoint | Access | Description | Database object |
|---|---|---|---|---|---|
| 2 | `POST` | `/auth/register` | public | Create customer account and return JWT | `users` |
| 3 | `POST` | `/auth/login` | public | Authenticate and return JWT | `users` |
| 4 | `GET` | `/auth/me` | user | Return current profile and summary | `users`, `fn_customer_booking_summary` |

#### Services

| # | Method | Endpoint | Access | Description | Database object |
|---|---|---|---|---|---|
| 5 | `GET` | `/services` | public | List all services | `services` |
| 6 | `GET` | `/services/:id` | public | Service detail | `services` |
| 7 | `POST` | `/services` | admin | Create service | `services` |
| 8 | `PUT` | `/services/:id` | admin | Update service details or price | `services` |
| 9 | `DELETE` | `/services/:id` | admin | Delete or archive a service | `sp_delete_or_archive_service` |

#### Bookings

| # | Method | Endpoint | Access | Description | Database object |
|---|---|---|---|---|---|
| 10 | `GET` | `/bookings/slots?date=YYYY-MM-DD` | user | Slot availability for a date | `fn_available_slots`, `vw_slot_availability` |
| 11 | `POST` | `/bookings` | user | Create booking and unpaid payment | `sp_create_booking`, `fn_calc_booking_total` |
| 12 | `GET` | `/bookings` | user | List own bookings | `vw_booking_details` |
| 13 | `GET` | `/bookings/:id` | owner/admin | Booking detail | `vw_booking_details` |
| 14 | `GET` | `/bookings/:id/history` | owner/admin | Status timeline | `booking_status_history` |
| 15 | `PATCH` | `/bookings/:id/cancel` | owner/admin | Cancel a pending booking | `sp_cancel_booking` |
| 16 | `PATCH` | `/bookings/:id/status` | admin | Advance booking status | `sp_advance_booking_status` |

#### Admin and Reporting

| # | Method | Endpoint | Access | Description | Database object |
|---|---|---|---|---|---|
| 17 | `GET` | `/admin/bookings?status=&date=&user_id=` | admin | Filtered booking queue | `vw_booking_details` |
| 18 | `GET` | `/admin/stats` | admin | Dashboard totals and per-status counts | `vw_admin_dashboard` |
| 19 | `GET` | `/admin/revenue?from=&to=` | admin | Revenue totals and daily breakdown | `fn_revenue_between`, `vw_daily_revenue` |
| 20 | `GET` | `/admin/audit-logs?table=&record_id=&action=&actor=&from=&to=` | admin | Read-only audit trail | `audit_logs` |
| 21 | `GET` | `/users` | admin | Customer list with booking summary | `fn_customer_booking_summary`, `vw_customer_booking_summary` |

#### Payments

| # | Method | Endpoint | Access | Description | Database object |
|---|---|---|---|---|---|
| 22 | `GET` | `/payments?status=` | admin | List payments | `payments` |
| 23 | `GET` | `/payments/:id` | admin | Payment and receipt detail | `payments`, `bookings`, `users`, `services` |
| 24 | `PATCH` | `/payments/:id` | admin | Record cash payment | `sp_record_payment`, `fn_is_payable` |

**Compliance:** 24 endpoints are defined, exceeding the minimum of 10. Endpoints 14, 19, and 20 are new in this proposal; the rest are existing or extended endpoints.

### 11.3 Request and Response Examples

#### 11.3.1 Create Booking

`POST /api/bookings`

```json
{
  "service_id": 1,
  "quantity": 3,
  "delivery_date": "2026-11-28",
  "time_slot": "13:00-15:00",
  "notes": "Separate whites"
}
```

Success — `201 Created`:

```json
{
  "message": "Booking created. Please deliver your laundry on the scheduled date and slot.",
  "booking": {
    "id": 101,
    "status": "pending",
    "quantity": "3.00",
    "delivery_date": "2026-11-28",
    "time_slot": "13:00-15:00",
    "total_amount": "180.00",
    "service": {
      "id": 1,
      "name": "Wash & Fold",
      "price": "60.00",
      "unit": "per_kg"
    },
    "payment": {
      "id": 51,
      "amount": "180.00",
      "method": "cash",
      "status": "unpaid"
    }
  }
}
```

Failure — `409 Conflict` when the slot is full:

```json
{
  "message": "The 13:00-15:00 slot is full on 2026-11-28. Please choose another slot."
}
```

#### 11.3.2 Advance Booking Status

`PATCH /api/bookings/101/status`

```json
{ "status": "confirmed" }
```

Success — `200 OK`:

```json
{
  "message": "Booking marked as confirmed.",
  "booking": {
    "id": 101,
    "status": "confirmed",
    "updated_at": "2026-11-28T09:20:00.000Z"
  }
}
```

Failure — `400 Bad Request` when a step is skipped:

```json
{
  "message": "Cannot move from \"pending\" to \"ready\". Allowed: confirmed, cancelled."
}
```

#### 11.3.3 Booking Status History

`GET /api/bookings/101/history`

```json
{
  "history": [
    {
      "id": 5,
      "booking_id": 101,
      "old_status": "received",
      "new_status": "washing",
      "changed_by": 1,
      "changed_at": "2026-11-28T13:30:00.000Z"
    },
    {
      "id": 4,
      "booking_id": 101,
      "old_status": "confirmed",
      "new_status": "received",
      "changed_by": 1,
      "changed_at": "2026-11-28T13:04:00.000Z"
    }
  ]
}
```

#### 11.3.4 Record Payment

`PATCH /api/payments/51`

Success — `200 OK`:

```json
{
  "message": "Payment recorded.",
  "payment": {
    "id": 51,
    "booking_id": 101,
    "amount": "180.00",
    "method": "cash",
    "status": "paid",
    "paid_at": "2026-11-28T15:42:00.000Z"
  }
}
```

Failure — `409 Conflict` when the booking is not payable:

```json
{
  "message": "Payment can only be recorded once the booking is ready, delivered, or claimed."
}
```

#### 11.3.5 Admin Dashboard

`GET /api/admin/stats`

```json
{
  "totals": {
    "customers": 42,
    "services": 5,
    "bookings": 18,
    "revenue": 7420.00,
    "pendingPayments": 6,
    "todayBookings": 7
  },
  "byStatus": {
    "pending": 5,
    "confirmed": 3,
    "received": 2,
    "washing": 4,
    "ready": 2,
    "delivered": 1,
    "claimed": 1,
    "cancelled": 0
  }
}
```

#### 11.3.6 Audit Log

`GET /api/admin/audit-logs?table=bookings&record_id=101`

```json
{
  "logs": [
    {
      "id": 9002,
      "table_name": "bookings",
      "record_id": 101,
      "action": "UPDATE",
      "old_data": { "status": "confirmed" },
      "new_data": { "status": "received" },
      "changed_by": 1,
      "changed_at": "2026-11-28T13:04:00.000Z"
    }
  ]
}
```

### 11.4 Error Catalog

| Status | Typical cause | Example |
|---|---|---|
| `400` | Missing or invalid field | `service_id, quantity, delivery_date and time_slot are required.` |
| `400` | Invalid enum or format | `time_slot must be one of: 09:00-11:00, 13:00-15:00, 16:00-18:00.` |
| `400` | Invalid status transition | `Cannot move from "washing" to "delivered". Allowed: ready.` |
| `401` | Bad credentials or expired token | `Invalid or expired token. Please log in again.` |
| `403` | Non-admin on admin route | `Admin access required.` |
| `403` | Other customer's booking | `You can only view your own bookings.` |
| `404` | Unknown record | `Booking not found.` |
| `409` | Duplicate email | `Email is already registered.` |
| `409` | Slot full | `The 13:00-15:00 slot is full on 2026-11-28.` |
| `409` | Service has bookings | `Service has bookings. It was archived instead of deleted.` |
| `409` | Payment already paid / not payable | `Payment is already marked as paid.` |
| `409` | Booking already final | `Booking is already in a final state (claimed).` |
| `500` | Unexpected server or database error | Generic safe message; details logged server-side. |

## 12. Implementation Plan

### 12.1 Implementation Approach

The project follows an incremental, phase-based approach. Each phase produces a working increment that is tested before the next phase begins. Database objects are versioned as SQL migrations, API changes are reflected in the Postman contract, and frontend work is integrated against the documented endpoints.

```text
Design → Database objects → API integration → Frontend screens
→ QA and hardening → Documentation → Defense rehearsal
```

### 12.2 Schedule

| Phase | Dates (2026) | Owner(s) | Activities | Deliverables |
|---|---|---|---|---|
| **0 — Proposal and design** | Nov 9–13 | Regie (lead), all | Finalize scope, ERD, diagrams, API contract, proposal draft | Proposal draft, ERD, architecture/IPO/DFD/use case diagrams |
| **1 — Database foundation** | Nov 11–20 | Christian | Add `audit_logs` and `booking_status_history`; implement functions, procedures, triggers, views, indexes, seed data | SQL migration scripts, database objects, data dictionary |
| **2 — API integration** | Nov 16–24 | Christian, Bon | Rewire write endpoints to procedures; read endpoints to views/functions; add history, revenue, audit endpoints; error mapping | Updated Express API, API reference, Postman contract |
| **3 — Frontend screens** | Nov 16–24 | Bon | Booking slot picker, tracking timeline, dashboard, revenue page, audit log viewer, error/loading/empty states | React pages, components, interface designs |
| **4 — QA and hardening** | Nov 18–27 | Cipreano | SQL tests, Postman collection, smoke suite, UI test cases, rollback/concurrency tests, bug fixes, regression | Test cases, bug reports, regression checklist, test summary |
| **5 — Proposal submission** | Nov 23–27 | Regie | Assemble final proposal, diagrams, screenshots, API specs, implementation plan; submit | Final PDF proposal and attachments |
| **6 — Defense preparation** | Nov 30–Dec 6 | All | Rehearse demo, prepare fallback data, final regression, presentation slides | Demo script, working build, defense presentation |
| **Final defense** | Dec 7 | All | Present system, demonstrate advanced database objects, answer panel questions | Defense completed |

**Milestone rule:** no phase is marked complete until the build runs, the smoke suite passes, the regression checklist is signed, and Regie records the milestone.

### 12.3 Development Environment and Tools

| Layer | Tool / Version | Purpose |
|---|---|---|
| Runtime | Node.js 18+ (tested on v26) | Backend and frontend tooling |
| Backend | Express, Sequelize, `pg` | REST API, ORM, raw SQL/procedure calls |
| Database | PostgreSQL 14+ | Tables, functions, procedures, triggers, views, transactions |
| Auth | `jsonwebtoken`, `bcryptjs` | JWT sessions and password hashing |
| Frontend | React 18, Vite 5, React Router, Axios | Single-page application |
| Styling | Solarized Dark CSS variables | Consistent design system |
| API testing | Postman 11+ | Collection runner and contract tests |
| Automated tests | Node smoke suite | 30+ assertions against the running API |
| Version control | Git and GitHub | Source control and member branches |
| Documentation | Markdown, Mermaid | Proposal, diagrams, data dictionary |
| PDF generation | Headless Edge/Chrome | Final submission format |

### 12.4 Testing Strategy

| Test type | Scope | Method | Pass condition |
|---|---|---|---|
| **SQL function tests** | `fn_calc_booking_total`, `fn_available_slots`, `fn_is_payable`, `fn_customer_booking_summary`, `fn_revenue_between` | Direct `SELECT` tests with known fixtures | Expected values for valid inputs; exceptions for invalid inputs |
| **Procedure tests** | Create, cancel, advance, pay, archive | `CALL` inside transactions | Correct rows created/updated; invalid operations raise exceptions |
| **Trigger tests** | Audit, pricing, status history | Insert/update/delete test rows | Correct audit/history rows; total recalculated; no duplicate or missing records |
| **View tests** | All five views | Compare against base-table queries | View output matches expected aggregates and joins |
| **Transaction tests** | Booking + payment atomicity | Force failure after first insert | No orphan booking or payment remains |
| **Concurrency test** | Slot capacity | Fire parallel booking requests for the last slot | Exactly the allowed number succeed; others receive `409` |
| **API tests** | All 24 endpoints | Postman collection + smoke suite | Expected status codes and response envelopes |
| **UI tests** | Customer and admin flows | Manual test cases | All critical paths pass; errors displayed correctly |
| **Security tests** | Auth, roles, ownership, injection | Negative tests | Unauthorized access blocked; no data leakage |
| **Regression** | Full system after changes | Checklist before each milestone | No previously passing test fails |

#### 12.4.1 Required Test Evidence

- SQL output showing each function/procedure/trigger/view working.
- Postman collection run with all requests passing.
- Smoke suite output (`30 passed, 0 failed` or better).
- Rollback evidence: attempted invalid booking leaves zero new rows.
- Concurrency evidence: parallel requests do not exceed slot capacity.
- Audit evidence: `audit_logs` contains actor, action, old/new data, and timestamp.
- UI screenshots of customer booking, tracking, admin dashboard, revenue, and audit log.

### 12.5 Acceptance Criteria

| Requirement | Acceptance condition |
|---|---|
| Five functions | All five exist, are callable, and return correct results for normal and invalid inputs. |
| Five stored procedures | All five execute successful paths and raise clear exceptions on invalid operations. |
| Five triggers | Audit, pricing, and history triggers fire on the correct events and produce expected rows. |
| Five views | All five return correct, consistent data for the UI and reports. |
| Transactions | Every multi-step write either completes fully or leaves no partial data. |
| Audit trail | Every booking/payment/service change is traceable to an actor and timestamp. |
| REST API | At least 10 endpoints work; this proposal targets 24, verified by Postman. |
| Five diagrams | Architecture, IPO, DFD, ERD, and use case diagrams are complete and consistent with the implementation. |
| Frontend integration | Customer and admin flows use the API and database objects end to end. |
| Documentation | Proposal, ERD/data dictionary, API reference, test cases, and demo script are complete. |

### 12.6 Risks and Mitigations

| Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|
| Scope creep from adding too many features | High | Medium | Fixed scope; new ideas go to “future work”; phase sign-off required. |
| Double booking under concurrent requests | High | Medium | Advisory lock in `sp_create_booking`; concurrency test; database re-check. |
| Trigger recursion or unintended updates | Medium | Low | Triggers perform only inserts into audit/history tables; no recursive updates. |
| Audit rows expose sensitive data | High | Low | Never log `password_hash`; restrict audit access to admins; read-only role. |
| API and frontend contract mismatch | Medium | Medium | Postman collection is the contract; update before merging breaking changes. |
| Local environment differences | Medium | Medium | `.env.example`, README setup guide, seeded demo data, `db:reset` script. |
| Schedule slippage | High | Medium | Weekly checkpoint; prioritize required objects before enhancements; QA starts early. |
| Demo failure on defense day | High | Low | Pre-seeded local database, Postman/smoke-test fallback, screenshots as backup. |

### 12.7 Deployment and Run Plan

```bash
# 1. Database
cd backend
npm install
copy .env.example .env      # set DB_NAME, DB_USER, DB_PASSWORD, JWT_SECRET
npm run db:create
npm run db:migrate
npm run db:seed

# 2. API
npm run dev                 # http://localhost:5000

# 3. Frontend (second terminal)
cd frontend
npm install
copy .env.example .env      # VITE_API_URL=http://localhost:5000
npm run dev                 # http://localhost:5173

# 4. Verification
npm run smoke-test           # from backend/
```

Demo accounts: `admin@laundryhops.com / admin123` and `juan@example.com / juan123`.

## 13. Deliverables and Acceptance Criteria

### 13.1 Project Deliverables

| # | Deliverable | Description | Owner |
|---|---|---|---|
| 1 | **Final proposal** | This document in PDF, including diagrams and appendices | Regie |
| 2 | **Working web application** | React frontend + Express API + PostgreSQL database | All |
| 3 | **Advanced database objects** | 5 functions, 5 procedures, 5 triggers, 5 views, audit/history tables | Christian |
| 4 | **ERD and data dictionary** | Entities, attributes, data types, keys, relationships, cardinalities | Regie / Christian |
| 5 | **API specification** | Endpoint catalog, request/response examples, error catalog | Christian |
| 6 | **Postman collection** | Executable API contract with automated tests | Cipreano |
| 7 | **QA package** | Test plan, test cases, bug reports, regression checklist, test summary | Cipreano |
| 8 | **Interface designs** | Screen inventory, wireframes, design system, screenshots | Bon |
| 9 | **Demo package** | Seeded database, demo script, fallback plan, presentation slides | Regie / All |
| 10 | **Source repository** | Version-controlled code and documentation | All |

### 13.2 Submission Checklist

- [ ] Proposal PDF generated with all sections and diagrams.
- [ ] ERD shows all six tables with PK/FK, data types, and cardinalities.
- [ ] Five functions, five procedures, five triggers, and five views are implemented and tested.
- [ ] Transaction management demonstrated with `BEGIN`, `COMMIT`, and `ROLLBACK`.
- [ ] Audit trail demonstrated with actor, action, old/new data, and timestamp.
- [ ] At least ten REST endpoints documented and working; 24 are targeted.
- [ ] Postman collection and environment exported.
- [ ] Manual test cases and regression checklist completed.
- [ ] Screenshots of customer and admin interfaces included.
- [ ] Demo accounts and seeded data verified.
- [ ] Team roles and responsibilities clearly stated.
- [ ] Final defense presentation prepared.

### 13.3 Defense Presentation Outline

1. **Introduction** — problem, target users, and project objectives (Regie).
2. **System walkthrough** — customer booking and tracking flow (Bon).
3. **Admin walkthrough** — dashboard, status workflow, payment, audit trail (Bon / Christian).
4. **Advanced database demonstration** — functions, procedures, triggers, views, transactions (Christian).
5. **QA evidence** — Postman run, smoke suite, rollback and concurrency tests (Cipreano).
6. **Conclusion and future work** — lessons learned and next steps (Regie).
7. **Question and answer** — all members.

---

## 14. Conclusion

LaundryHops is more than a CRUD booking application. Its design places critical business rules inside PostgreSQL, where they are enforced consistently regardless of which client calls the system. User-defined functions centralize pricing, availability, payability, customer summaries, and revenue. Stored procedures make multi-step operations atomic. Triggers enforce data integrity and produce an immutable audit trail. Views provide stable read models for the customer and admin interfaces. Explicit transactions guarantee that a booking and its payment succeed or fail together.

The project is realistic for a four-member team because the scope is focused on one laundry shop, one payment method, and one booking workflow. Each member has a clear ownership area, and the existing repository already provides a working foundation that the advanced database layer can extend rather than replace.

At the end of the project, the team will deliver a fully integrated system that demonstrates the practical application of advanced database concepts through a working frontend, a documented REST API, and a PostgreSQL database that enforces the business rules of a real laundry business.

---

## 15. Appendices

### Appendix A — Booking Status State Machine

```mermaid
stateDiagram-v2
    [*] --> pending
    pending --> confirmed
    pending --> cancelled
    confirmed --> received
    confirmed --> cancelled
    received --> washing
    washing --> ready
    ready --> delivered
    ready --> claimed
    delivered --> [*]
    claimed --> [*]
    cancelled --> [*]
```

| Current status | Allowed next status | Actor |
|---|---|---|
| `pending` | `confirmed`, `cancelled` | Admin |
| `pending` | `cancelled` | Customer (owner) |
| `confirmed` | `received`, `cancelled` | Admin |
| `received` | `washing` | Admin |
| `washing` | `ready` | Admin |
| `ready` | `delivered`, `claimed` | Admin |
| `delivered` | — | Final |
| `claimed` | — | Final |
| `cancelled` | — | Final |

### Appendix B — Representative SQL

The following excerpts show the intended implementation style. Full scripts will be delivered as versioned migrations.

#### B.1 User-Defined Function — `fn_calc_booking_total`

```sql
CREATE OR REPLACE FUNCTION fn_calc_booking_total(
  p_service_id INTEGER,
  p_quantity   NUMERIC
) RETURNS NUMERIC(10,2)
LANGUAGE plpgsql STABLE AS $$
DECLARE
  v_price NUMERIC(10,2);
BEGIN
  SELECT price INTO v_price
  FROM services
  WHERE id = p_service_id AND is_available = TRUE;

  IF v_price IS NULL THEN
    RAISE EXCEPTION 'Service % is unavailable or does not exist.', p_service_id;
  END IF;

  IF p_quantity IS NULL OR p_quantity < 0.5 THEN
    RAISE EXCEPTION 'Quantity must be at least 0.5.';
  END IF;

  RETURN ROUND(v_price * p_quantity, 2);
END;
$$;
```

#### B.2 Stored Procedure — `sp_create_booking`

```sql
CREATE OR REPLACE PROCEDURE sp_create_booking(
  p_user_id       INTEGER,
  p_service_id    INTEGER,
  p_quantity      NUMERIC,
  p_delivery_date DATE,
  p_time_slot     VARCHAR,
  p_notes         TEXT,
  OUT p_booking_id INTEGER
)
LANGUAGE plpgsql AS $$
DECLARE
  v_total  NUMERIC(10,2);
  v_booked INTEGER;
BEGIN
  IF p_delivery_date < CURRENT_DATE THEN
    RAISE EXCEPTION 'Delivery date cannot be in the past.';
  END IF;

  -- Serialize competing bookings for the same date + slot.
  PERFORM pg_advisory_xact_lock(
    hashtext(p_delivery_date::text || '|' || p_time_slot)
  );

  SELECT booked INTO v_booked
  FROM fn_available_slots(p_delivery_date)
  WHERE time_slot = p_time_slot;

  IF v_booked >= 5 THEN
    RAISE EXCEPTION 'The % slot is full on %.', p_time_slot, p_delivery_date;
  END IF;

  v_total := fn_calc_booking_total(p_service_id, p_quantity);

  PERFORM set_config('app.current_user_id', p_user_id::text, true);

  INSERT INTO bookings (
    user_id, service_id, quantity, delivery_date,
    time_slot, status, total_amount, notes
  ) VALUES (
    p_user_id, p_service_id, p_quantity, p_delivery_date,
    p_time_slot, 'pending', v_total, p_notes
  ) RETURNING id INTO p_booking_id;

  INSERT INTO payments (booking_id, amount, method, status)
  VALUES (p_booking_id, v_total, 'cash', 'unpaid');
END;
$$;
```

The API wraps the `CALL` in `BEGIN` / `COMMIT` and issues `ROLLBACK` if the procedure raises an exception.

#### B.3 Trigger — Audit Writer

```sql
CREATE OR REPLACE FUNCTION fn_write_audit() RETURNS TRIGGER
LANGUAGE plpgsql AS $$
DECLARE
  v_actor INTEGER;
BEGIN
  v_actor := NULLIF(current_setting('app.current_user_id', true), '')::INTEGER;

  INSERT INTO audit_logs (
    table_name, record_id, action, old_data, new_data, changed_by
  ) VALUES (
    TG_TABLE_NAME,
    COALESCE(NEW.id, OLD.id),
    TG_OP,
    CASE WHEN TG_OP IN ('UPDATE','DELETE') THEN to_jsonb(OLD) END,
    CASE WHEN TG_OP IN ('INSERT','UPDATE') THEN to_jsonb(NEW) END,
    v_actor
  );

  RETURN COALESCE(NEW, OLD);
END;
$$;

CREATE TRIGGER trg_bookings_audit
AFTER INSERT OR UPDATE OR DELETE ON bookings
FOR EACH ROW EXECUTE FUNCTION fn_write_audit();
```

#### B.4 View — `vw_admin_dashboard`

```sql
CREATE OR REPLACE VIEW vw_admin_dashboard AS
SELECT
  (SELECT COUNT(*) FROM users WHERE role = 'customer') AS customers,
  (SELECT COUNT(*) FROM services)                       AS services,
  (SELECT COUNT(*) FROM bookings)                       AS bookings,
  (SELECT COALESCE(SUM(amount), 0)
     FROM payments WHERE status = 'paid')               AS revenue,
  (SELECT COUNT(*) FROM payments WHERE status = 'unpaid') AS pending_payments,
  (SELECT COUNT(*) FROM bookings
     WHERE delivery_date = CURRENT_DATE)                AS today_bookings;
```

### Appendix C — Requirement Traceability Matrix

| Requirement | Proposal section | Implementation artifact | Test evidence |
|---|---|---|---|
| Five user-defined functions | 7, 8.3 | `fn_calc_booking_total`, `fn_available_slots`, `fn_is_payable`, `fn_customer_booking_summary`, `fn_revenue_between` | SQL function test results |
| Five stored procedures | 7, 8.4 | `sp_create_booking`, `sp_cancel_booking`, `sp_advance_booking_status`, `sp_record_payment`, `sp_delete_or_archive_service` | Procedure success/failure tests |
| Five database triggers | 7, 8.5 | Audit triggers, pricing/validation trigger, status-history trigger | Trigger row-count and audit tests |
| Five database views | 7, 8.6 | `vw_booking_details`, `vw_slot_availability`, `vw_customer_booking_summary`, `vw_daily_revenue`, `vw_admin_dashboard` | View vs. base-table comparison |
| Transaction management | 8.7 | API transaction manager + procedure exception blocks | Rollback and concurrency tests |
| Audit trail | 8.8 | `audit_logs`, `fn_write_audit`, actor session variable | Audit row inspection |
| At least 10 REST endpoints | 11 | 24 endpoints in the catalog | Postman collection run |
| System architecture diagram | 9.1 | Mermaid architecture diagram | Document review |
| Hierarchical IPO model | 9.2 | IPO diagram and hierarchy table | Document review |
| Data flow diagram | 9.3 | Context and level-1 DFD | Document review |
| Entity relationship diagram | 9.4 | ERD, relationship table, data dictionary | Schema inspection |
| Use case diagram | 9.5 | Use case diagram and descriptions | Document review |
| Interface designs | 10 | Screen inventory, wireframes, theme | UI screenshots |
| API specification | 11 | Endpoint catalog, examples, errors | Postman/API tests |
| Implementation plan | 12 | Schedule, testing, risks, deployment | Milestone reports |
| Team roles | 5 | Role matrix and RACI | Document review |

### Appendix D — Glossary

| Term | Definition |
|---|---|
| **API** | Application Programming Interface; the REST/JSON boundary between the React frontend and Express backend. |
| **Audit trail** | A chronological record of database changes, including actor, action, old/new values, and timestamp. |
| **Booking** | A customer's reservation of a service, drop-off date, and time slot. |
| **Cardinality** | The numeric relationship between entities, e.g. one customer to many bookings. |
| **CRUD** | Create, Read, Update, Delete; the basic database operations the project must go beyond. |
| **DFD** | Data Flow Diagram; shows how data moves between external entities, processes, and data stores. |
| **ERD** | Entity-Relationship Diagram; shows entities, attributes, keys, and relationships. |
| **Function** | A reusable PostgreSQL routine that returns a value or table and is called from queries or procedures. |
| **IPO** | Input-Process-Output model; a hierarchical decomposition of system functions. |
| **JWT** | JSON Web Token; a signed token used to authenticate API requests. |
| **Procedure** | A PostgreSQL routine that performs multi-step writes and can control transaction flow through the caller. |
| **Slot capacity** | The maximum number of active bookings allowed for one date and time slot (five in this system). |
| **Stored procedure** | A named database program that encapsulates a business operation. |
| **Transaction** | A group of database operations that succeed or fail as a unit using `BEGIN`, `COMMIT`, and `ROLLBACK`. |
| **Trigger** | A database function that automatically executes in response to an insert, update, or delete. |
| **View** | A stored query that presents a reusable read model without duplicating data. |

---

*End of proposal.*











