# LaundryHops — Corrected Final Project Proposal

> **Purpose of this file.** This document reviews `Team_Jojo_proposal_uncorrected.md` against `Advanced_Database_Systems_Final_Project_Proposal_Template.md`, lists every missing or inconsistent requirement, and then provides a corrected, template-aligned proposal that the team can study, edit, and submit.
>
> **How to use it.**
> - **Part A** explains what was missing or wrong in the uncorrected draft.
> - **Part B** is the corrected proposal, organised to follow the template from Section 1 to Section 12.
> - **Part C** lists the items that only the team can supply (instructor name, screenshots, wireframes, exported diagrams).
>
> **Important:** the advanced database objects in this proposal are the **planned implementation**, not a claim that they already exist in the repository. The current build has the core users, services, bookings, and payments tables; the functions, stored procedures, triggers, views, status history, and audit log must still be implemented and tested before the final defense.

---

# Part A — Review of the Uncorrected Proposal

## A.1 Overall finding

The uncorrected draft already contains the correct high-level story: a laundry booking system, a PostgreSQL database, PL/pgSQL objects, a REST API, a frontend, and the five required diagrams. However, it is **not yet submission-ready** because:

1. The five diagrams are text placeholders, not actual diagrams.
2. The DFD stops at the context level; the template requires a **Context Diagram and a Level 1 DFD**.
3. The database structure is incomplete and internally inconsistent.
4. The proposed API does not match the routes that actually exist in the repository.
5. The proposal describes `customers`, `laundry_orders`, and `order_items`, while the implemented system uses `users`, `services`, `bookings`, and `payments`.
6. Several required explanations are missing: transaction example, audit `DELETE` logging, procedure-to-endpoint mapping, concrete JSON responses, and a real Gantt chart.
7. Required evidence that cannot be invented — Postman screenshots, UI wireframes, and the instructor's name — is either absent or left blank.

## A.2 Template compliance matrix

| Template section | What the template requires | Status in the uncorrected draft | Gap | Correction in this file |
|---|---|---|---|---|
| Header / Section 1 | System title, group name, members, course, instructor, date, technical roles | Title, group, members, course, and date present; instructor blank; no Section 1 | Missing logical Section 1 and the role descriptions | Section 1 added with a role table and an explicit four-member role-combination note |
| 2.1 Project Background | Problem, affected users, weaknesses of the old process, how an advanced database helps, why PostgreSQL | Present, but some points are implied rather than explicit | Weak explicit statement of who is affected and what the advanced database changes | Rewritten with five labelled discussion points |
| 2.2 Objectives | General objective plus specific objectives covering functions, procedures, triggers, transactions, views, audit, API, frontend, testing | Present and mostly complete | Objectives mention `customers` and `order_items`, which do not match the implementation | Aligned to `users`, `services`, `bookings`, `payments`, and the planned support tables |
| 2.3 Scope and Limitations | Explicit scope and limitations | Written as two paragraphs | Not easy to scan; limitations are vague | Converted to clear in-scope/out-of-scope/assumptions lists |
| 3.1 System Description | What the system does, user interaction, backend-to-PostgreSQL communication, use of functions/procedures/triggers, data processing and monitoring, workflow | Present | Monitoring and the exact workflow are under-explained | Expanded with the request-to-database workflow and the audit/monitoring role |
| 3.2 Target Users | Administrator, regular user, staff/personnel, modified to fit the system | Present with Administrator, Staff, and Customer | Customer account scope is ambiguous | Clarified as two authenticated roles (`customer`, `admin`) with staff represented by the admin role |
| 3.3 Technology Stack | Frontend, backend, database, database programming, API architecture, API testing, IDE, diagram tool, version control | Present | Frontend is listed as plain HTML/CSS/JavaScript, but the repository uses React + Vite | Updated to the actual stack |
| 4.1(A) System Architecture | Actual diagram plus discussion | Text-only placeholder | No diagram | Mermaid architecture diagram plus discussion |
| 4.1(B) Hierarchical IPO | Hierarchical IPO diagram plus discussion | A three-column text sketch, not hierarchical | No hierarchy or module breakdown | Mermaid IPO diagram plus a level-by-level hierarchy table |
| 4.1(C) DFD | Context Diagram and Level 1 DFD (Level 2 only if necessary) plus discussion | Context-level idea only; Level 1 is only promised, not shown | Missing Level 1 DFD and data stores | Context and Level 1 diagrams included, mapped to actual tables |
| 4.1(D) ERD | One ERD with entities, attributes, PKs, FKs, relationships, cardinalities | Text-only placeholder | No real ERD; incomplete keys and cardinalities | Mermaid ERD plus full Section 6 discussion |
| 4.1(E) Use Case | Use Case Diagram plus discussion | Text-only placeholder | No diagram; actor/use-case relationships are unclear | Mermaid use case diagram plus use-case descriptions |
| 4.2 System Flow | Nine-step workflow | Present and correct | None significant | Retained and tightened |
| 5.1 Database Tables | Actual tables with description and purpose | Seven tables listed | The table set does not match the implementation and includes `customers`, `laundry_orders`, and `order_items` | Six actual/planned tables: `users`, `services`, `bookings`, `payments`, `booking_status_history`, `audit_logs` |
| 5.2 Database Structure | Structure of the major tables | Partial field list | Missing primary keys, foreign keys, audit columns, payment status/method, status history, and several required constraints | Full data dictionary added in Section 5.2 and Section 6.2 |
| 5.3 User-Defined Functions | Five functions with parameters, return type, purpose, and discussion | Five functions present | Names and parameters do not match the planned implementation | Five concrete functions aligned to pricing, slots, payability, customer summary, and revenue |
| 5.4 Stored Procedures | Five procedures with business process, sequence, transactions, and API consumers | Five procedures present | No endpoint mapping and no transaction sequence | Five procedures mapped to endpoints, with transaction behaviour explained |
| 5.5 Database Triggers | Five triggers with event, timing, table, purpose, and trigger-vs-function explanation | Five triggers present | Missing service audit, status-history trigger, and precise trigger function explanation | Five precise triggers, including the shared audit function and status history |
| 5.6 Database Views | Five views with purpose and discussion | Five views present | Names and shapes do not match the planned API | Five views aligned to booking details, slot availability, customer summary, revenue, and dashboard |
| 5.7 Transaction Management | `BEGIN`/`COMMIT`/`ROLLBACK`, consistency, error handling, data integrity, rollback example | Present as a paragraph | No concrete example, no concurrency discussion | SQL example, API pattern, rollback table, and concurrency controls added |
| 5.8 Audit Trail | User activities, INSERT/UPDATE/DELETE, old/new values, timestamps, responsible users, triggers | Present | `DELETE` and the actor context are missing; old/new values are only mentioned | Full audit table, actor context, logged events, and retention rules added |
| 5.9 Implementation Summary | Summary table of required objects and quantities | Present | Table mixes requirements with proposed counts; conflicts with Section 12's lower minimums | Summary table added, with an explicit explanation of the 5-vs-3 conflict |
| 6 ERD | Complete final ERD, full discussion, consistency with PostgreSQL | Placeholder diagram; discussion refers to `created_by` and `received_by` that are absent from 5.2 | ERD cannot be verified; columns are inconsistent | Complete ERD, data dictionary, cardinality table, constraint table, and consistency checklist |
| 7 System Modules | Major modules with database integration | Present and mostly complete | Some module names do not match the actual system | Modules renamed to authentication, services, bookings, tracking, payments, reporting, audit |
| 8.1 API Endpoints | At least 10 endpoints with method, description, and PostgreSQL integration | 15 endpoints proposed | Routes such as `/api/customers` and `/api/orders` do not exist in the repository | 24 actual/planned endpoints based on `/api/auth`, `/api/services`, `/api/bookings`, `/api/payments`, `/api/admin`, and `/api/users` |
| 8.2 Sample API Request and Response | At least three examples with request, processing, invoked object, expected response, and error response | Three examples present | No concrete JSON response bodies | Three full examples with request JSON, success JSON, and error JSON |
| 8.3 API and Database Integration | How the API invokes functions/procedures, handles responses, exceptions, validation, transactions | Present | Error mapping and transaction boundaries are thin | Expanded with validation, error mapping, and transaction handling |
| 8.4 Postman API Testing | Screenshots of actual GET, POST, PUT, DELETE, function, and procedure tests | States that screenshots must be added | No evidence | Current 30-request/56-assertion suite documented; screenshots marked as team input |
| 9.1 System Screens / Pages | Page inventory | Present | Mostly complete | Retained with clearer page-to-role mapping |
| 9.2 GUI Design / Wireframes | Screenshots, mockups, or wireframes | Only promises wireframes | No wireframes | Wireframe requirements listed; actual images marked as team input |
| 9.3 Frontend and Backend Integration | How the UI calls the API and how the API calls PostgreSQL | Present | Thin on error/loading states | Expanded with Axios/JWT/error-state flow |
| 10 Implementation Plan | Calendar of activities and Gantt chart | Table present; Gantt uses letter "I" markers | Not a real Gantt chart | Mermaid Gantt chart plus milestone table |
| 11 Conclusion | Problem, improvement, PostgreSQL support, automation, integrity, benefits | Present | Mostly complete | Aligned to the corrected design |
| 12 Mandatory Requirements | Database, backend/API, frontend, documentation, demonstration | Present | Counts conflict with the template's Section 12 (3/3/3/2) and Section 5.9 (5/5/5/5) | Team explicitly commits to the stricter 5/5/5/5 counts and explains why |
| Repository consistency | Proposal must match the implemented database and API | Not consistent | Current code uses `bookings`, not `orders`; no PL/pgSQL objects exist yet | Corrected proposal uses the actual table/route names and labels advanced objects as planned work |

## A.3 Critical issues that needed a real correction

1. **Diagram placeholders are not diagrams.** The uncorrected file contains lines such as "Users Frontend Backend API PostgreSQL" inside HTML comments. The template requires actual diagrams. This corrected file uses Mermaid so the diagrams render in GitHub, VS Code, and Markdown previewers, and can be exported to PNG for the final PDF.
2. **The DFD is incomplete.** The template asks for a Context Diagram **and** a Level 1 DFD. The uncorrected draft only describes a context-level view and says a Level 1 DFD "will" be made. The corrected file includes both.
3. **The database structure contradicts itself.** Section 6.2 of the uncorrected draft mentions `laundry_orders.created_by` and `payments.received_by`, but Section 5.2 never defines those fields. Section 5.2 also omits `order_items.item_id`, `payments.payment_id`, `payments.payment_method`, and the audit log's actor/timestamp columns. The corrected file provides a complete data dictionary.
4. **The proposal and the repository use different nouns.** The uncorrected draft models `customers`, `laundry_orders`, and `order_items`. The working backend uses `users`, `services`, `bookings`, and `payments`. A final proposal that contradicts the actual database will fail the template's consistency requirement. The corrected file uses the implemented nouns and proposes only the missing support tables.
5. **The API section does not match the code.** The uncorrected draft lists `/api/customers`, `/api/orders`, and `/api/orders/:id/balance`. Those routes do not exist. The corrected file uses the real `/api/auth`, `/api/services`, `/api/bookings`, `/api/payments`, `/api/admin`, and `/api/users` families, and marks the three proposed additions.
6. **The advanced object counts conflict inside the template itself.** Section 5.9 says five functions, five procedures, five triggers, and five views. Section 12 says a minimum of three functions, three procedures, three triggers, and two views. The safe interpretation is to follow the stricter Section 5.9 requirement, state that choice explicitly, and never use the lower minimum as an excuse. The corrected file does this.
7. **The audit trail is underspecified.** The template requires `INSERT`, `UPDATE`, and `DELETE` logging, previous and updated values, timestamps, and the responsible user. The uncorrected draft mentions only `INSERT`/`UPDATE` and does not explain how the actor is identified. The corrected file adds all of these.
8. **The procedures are not connected to endpoints.** The template asks which API endpoints execute each procedure. The uncorrected draft says "the related API endpoints will execute these procedures" without naming them. The corrected file provides the mapping.
9. **There are no concrete API responses.** The uncorrected draft describes responses in prose. The template asks for sample request and response content. The corrected file gives JSON examples.
10. **The Gantt chart is not a chart.** A column of letter "I" markers does not show duration. The corrected file uses a Mermaid Gantt chart with start dates and durations.
11. **Required evidence is missing.** Postman screenshots, UI wireframes, and the instructor's name cannot be invented. They are marked `[TEAM INPUT REQUIRED]` in Part C so the team knows exactly what to attach before submission.

---

# Part B — Corrected Proposal (Template-Aligned)

## 1. Project Information

| Item | Details |
|---|---|
| **System Title** | LaundryHops — Web-Based Laundry Shop Booking System |
| **Group Name** | Team Jojo |
| **Course / Subject** | Advanced Database Systems |
| **Instructor** | **[TEAM INPUT REQUIRED — write the instructor's full name]** |
| **Proposal Submission Window** | November 23–27, 2026 |
| **Date Submitted** | November 27, 2026 |
| **Repository** | `Team Jojo/LaundryHops-IS` |
| **Final Defense** | December 7, 2026 |

### 1.1 Project Members

| No. | Name | Technical Role | Assigned Task |
|---|---|---|---|
| 1 | Regie Inding | Project Manager / Team Leader | Leads planning and scope control; maintains the schedule and milestone reports; owns the proposal, ERD narrative, demo script, and final submission; signs off on API contract changes. |
| 2 | Christian Mark Baje | Backend Developer / API Developer / Database Programmer | Designs the PostgreSQL schema; implements functions, stored procedures, triggers, views, transactions, and audit logging; builds the Express REST API and integrates it with the database objects. |
| 3 | Bon Barry Brioso | UI/UX Designer / Frontend Developer | Designs and implements the React interface; builds the catalog, booking form, slot picker, tracking timeline, admin dashboard, and audit viewer; connects the UI to the API. |
| 4 | Cipreano Mellomida | QA Tester / Debugger | Prepares the test plan and test cases; builds the Postman collection and smoke tests; tests functions, procedures, triggers, views, transactions, API endpoints, and UI flows; records bugs and regression results. |

### 1.2 Technical Roles and Combined Responsibilities

The template lists separate roles for Project Manager, System Analyst, UI/UX Designer, Frontend Developer, Backend Developer, Database Designer/Administrator, Database Programmer, and QA Tester. Because this is a four-member group, the roles are combined as permitted:

- **Regie Inding** — Project Manager / Team Leader, with systems-analysis and documentation responsibilities.
- **Christian Mark Baje** — Backend Developer / API Developer, and the lead for Database Designer and Database Programmer work.
- **Bon Barry Brioso** — UI/UX Designer / Frontend Developer.
- **Cipreano Mellomida** — QA Tester / Debugger.

The Database Designer and Database Programmer responsibilities are coordinated by Christian with review from Regie and testing from Cipreano. Every member participates in integration testing and defense preparation.

---

## 2. Introduction

### 2.1 Project Background

Laundry shops record customer details, laundry orders, service selections, order progress, and payments. When these activities are handled through notebooks, paper receipts, chat messages, or separate spreadsheets, staff spend extra time searching for records and checking the status of an order. Manual recording also causes missing details, duplicate entries, incorrect totals, double bookings, and payment-balance mistakes.

The people affected are the shop owner, the staff who accept and process laundry, and the customers who expect accurate prices and reliable order status. The owner cannot easily answer basic questions such as how many orders are pending, how much cash was collected today, or who changed a price or status.

The weaknesses of the existing process are:

- **No single source of truth.** A customer's booking may exist in a notebook, a chat thread, and a receipt.
- **Double bookings.** Staff accept more customers than a time slot can handle because capacity is not centrally tracked.
- **Pricing inconsistencies.** Totals are recalculated by hand, and service-price changes are difficult to trace.
- **Weak accountability.** When a status or payment changes, there may be no record of who changed it and when.
- **Poor management visibility.** Daily revenue, pending payments, and pending orders require manual counting.

LaundryHops will centralize these records in one web-based system. Customers register, browse services and prices, book a drop-off date and time slot, and track their order. Administrators manage services, confirm bookings, advance the wash workflow, record cash payments, and view reports. PostgreSQL will store the records, enforce referential integrity and business constraints, execute PL/pgSQL functions and stored procedures, run triggers automatically, and expose views for reporting. Transaction management will keep multi-step operations atomic, and an audit trail will record important changes.

PostgreSQL is appropriate because the system uses highly related data that needs primary keys, foreign keys, constraints, and reliable transactions. PL/pgSQL allows business rules to live in the database, where they can be reused by the API, reports, and direct SQL tests. PostgreSQL also supports `JSONB` for audit snapshots and `TIMESTAMPTZ` for reliable timestamps.

### 2.2 Objectives

#### General Objective

To design and develop **LaundryHops**, a web-based laundry shop booking system that integrates a React frontend, an Express REST API, and a PostgreSQL database using user-defined functions, stored procedures, database triggers, views, transaction management, and audit logging to automate laundry operations and maintain data integrity.

#### Specific Objectives

By the end of the project, the team will:

1. Design and implement a relational PostgreSQL database for users, services, bookings, payments, booking status history, and audit logs.
2. Develop five user-defined functions for pricing, slot availability, payment eligibility, customer summaries, and revenue computation.
3. Implement five stored procedures for creating bookings, cancelling bookings, advancing status, recording payments, and deleting or archiving services.
4. Develop five database triggers for audit logging, price/validation enforcement, and status-history recording.
5. Implement transaction management using explicit `BEGIN`, `COMMIT`, and `ROLLBACK` for every multi-table operation.
6. Create five database views for booking details, slot availability, customer summaries, daily revenue, and the admin dashboard.
7. Implement an immutable audit trail and database activity monitoring.
8. Develop a RESTful API with at least ten endpoints; this proposal defines twenty-four endpoints, of which twenty-three are business endpoints.
9. Integrate the React frontend with the backend API so that real database operations can be demonstrated through the user interface.
10. Demonstrate the system through SQL tests, Postman/API tests, manual UI tests, and a live defense.

### 2.3 Scope and Limitations

#### Scope

| Area | Included |
|---|---|
| User accounts | Customer registration, login, JWT sessions, profile retrieval, and role-based access |
| Service catalog | Public catalog, service detail, and admin create/update/delete/archive |
| Booking | Date and time-slot selection, five-booking capacity per date and slot, server-computed total, and booking notes |
| Order tracking | Status timeline, status history, and customer cancellation while the booking is still pending |
| Admin operations | Booking queue filters, controlled status advancement, dashboard statistics, and customer list |
| Payments | One cash payment per booking, unpaid/paid states, and payment recording only when the order is payable |
| Advanced database layer | Five functions, five stored procedures, five triggers, five views, transactions, and an audit trail |
| Reporting | Daily revenue, dashboard totals, customer booking summaries, and an audit log viewer |
| Quality assurance | Postman collection, automated smoke suite, manual test cases, and a regression checklist |
| Documentation | Proposal, ERD, data dictionary, API reference, and demo walkthrough |

#### Limitations

The initial project will not include:

- A separate mobile application.
- An actual online payment gateway (GCash, Maya, or card processing). Payments are recorded by staff as cash.
- SMS or email notifications.
- Courier, pickup, or delivery-route management.
- Multi-branch or franchise management.
- Inventory management for detergents and supplies.
- Payroll, full accounting, or point-of-sale features.
- External enterprise-system integrations.
- Predictive analytics or machine learning.

The system assumes a single laundry shop with three fixed daily time slots and a local development environment using PostgreSQL 14 or later. The audit trail records application-level changes made through the API, stored procedures, and triggers. Direct superuser changes are discouraged, although triggers still capture them when they occur.

---

## 3. System Overview

### 3.1 System Description

LaundryHops is a browser-based system for managing the daily booking and order activities of a laundry shop. Two authenticated roles use the system:

- **Customer** — registers, signs in, browses the service catalog, checks slot availability, creates a booking, views personal bookings, tracks order status, cancels a pending booking, and views payment status.
- **Administrator** — signs in, manages the service catalog and prices, views the booking queue, advances order status through the allowed workflow, records cash payments, views dashboard and revenue reports, and reads the audit trail.

The customer or administrator uses the React frontend through a web browser. The frontend sends JSON requests to the Express REST API with a Bearer JWT on protected routes. The API validates the request, authenticates the user, checks the role and ownership rules, and then calls the appropriate PostgreSQL query, function, or stored procedure. PostgreSQL stores the records, enforces constraints, and executes the applicable triggers. The API converts the database result into a structured JSON response, and the frontend displays the saved booking, current status, payment balance, report, or a clear error message.

Functions calculate the authoritative booking total, return slot availability, test whether a booking is payable, summarise a customer's bookings, and compute revenue for a date range. Stored procedures create a booking with its payment, cancel a booking, advance the status workflow, record a payment, and delete or archive a service. Triggers write audit records, recompute prices, and record status history. Views provide reusable read models for the customer screens, admin queue, dashboard, revenue report, and audit feed. The audit log records important changes so that administrators can monitor what happened, when, and by whom.

### 3.2 Target Users

| User Type | Description |
|---|---|
| Administrator | Manages services and prices, monitors bookings, advances order status, records payments, views reports, and reads audit logs. |
| Customer | Registers, books a drop-off slot, tracks the order, cancels while pending, and views payment status. |
| Shop Staff | Operational staff are represented by the administrator role in the initial scope; a separate staff role is not included. |

### 3.3 Technology Stack

| Component | Technology Used |
|---|---|
| Frontend | React 18, Vite 5, React Router, Axios |
| Backend | Node.js 18+, Express.js, Sequelize, `pg` |
| Database | PostgreSQL 14+ |
| Database Programming | PL/pgSQL (functions, procedures, triggers, views) |
| API Architecture | RESTful API with JSON and JWT authentication |
| API Testing | Postman and the Newman collection runner |
| Automated Testing | Node.js smoke suite and SQL tests |
| IDE | Visual Studio Code |
| Diagram Tool | Mermaid.js (rendered in Markdown) and draw.io for export |
| Version Control | Git and GitHub |

---

## 4. System Architecture and Analysis & Design

### 4.1 Required System Diagrams

The five required diagrams are the System Architecture Diagram, Hierarchical IPO Model, Data Flow Diagram, Entity Relationship Diagram, and Use Case Diagram. The Mermaid source below renders directly in GitHub, VS Code, and Markdown previewers. For the final PDF, export each diagram to PNG or SVG so the submission does not depend on a Markdown renderer.

#### A. System Architecture Diagram

```mermaid
flowchart TB
    subgraph CLIENT["Client Layer"]
        C["Customer Browser"]
        A["Admin Browser"]
    end

    subgraph FE["Presentation Layer — React SPA (Vite)"]
        UI["Pages and Components"]
        AX["Axios API Client"]
        CTX["Auth Context / JWT Storage"]
    end

    subgraph BE["Application Layer — Express REST API"]
        RT["Routes"]
        MW["Middleware: JWT, Role Guard, Validation"]
        CTRL["Controllers"]
        TX["Transaction Manager"]
        ERR["Error Mapper"]
    end

    subgraph DB["Data Layer — PostgreSQL 14+"]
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

**Discussion.** LaundryHops uses a three-tier architecture. The presentation layer is a React single-page application that stores the JWT and sends JSON requests through Axios. The application layer is an Express REST API with routes, JWT and role middleware, controllers, a transaction manager, and a central error mapper. The data layer is PostgreSQL, which contains the base tables, functions, stored procedures, triggers, views, and the audit log. The browser never connects directly to PostgreSQL. Write operations pass through the transaction manager and stored procedures, while read-heavy screens use views and functions. Postman and the smoke suite exercise the same public API used by the frontend.

#### B. Hierarchical Input-Process-Output (IPO) Model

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

| Level | Process | Inputs | Sub-processes | Outputs |
|---|---|---|---|---|
| 0 | LaundryHops System | Customer and admin actions | Six functional groups | Working booking and management system |
| 1.0 | Authentication | Email, password, JWT | Register, login, token validation, role check | Session, profile, access decision |
| 2.0 | Service Management | Service details, price, availability | Create, update, archive/delete, list | Catalog and admin service list |
| 3.0 | Booking and Scheduling | Service, quantity, date, slot, notes | Check capacity, compute total, create booking and payment | Booking confirmation |
| 4.0 | Order Tracking | Booking id, target status | Validate transition, update status, write history | Timeline and current status |
| 5.0 | Payment Recording | Payment id, booking status | Check payability, set paid, timestamp | Paid payment and receipt |
| 6.0 | Reporting and Audit | Date range, filters | Aggregate views, audit queries | Dashboard, revenue, audit log |

**Discussion.** The IPO model decomposes the system into six functional groups. Inputs are the data entered by customers and administrators. Processes are the validation, authorization, pricing, scheduling, status, payment, reporting, and audit operations performed by the API and PostgreSQL objects. Outputs are the confirmation, status, receipt, dashboard, and audit information returned to the user. The hierarchy table shows how each top-level process breaks into smaller sub-processes.

#### C. Data Flow Diagram (DFD) — Context Diagram and Level 1

**Context Diagram (Level 0)**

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

**Level 1 Data Flow Diagram**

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

**Discussion.** The context diagram shows the system as one process with two external entities: the customer and the administrator. The Level 1 diagram separates the six major processes and shows the six data stores they use. `D5` and `D6` are written by triggers rather than directly by controllers, which is why the diagram shows them as outputs of the relevant process groups. Customers never write directly to services, payments, or audit stores. Admin reporting reads from views over `D1`–`D4` and from the audit store.

#### D. Entity Relationship Diagram (ERD)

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

**Discussion.** This is the same ERD that appears in Section 6. It shows the six tables, their attributes, primary keys, foreign keys, and cardinalities. The full explanation and data dictionary are in Section 6. This diagram is a proposal-level design; the final ERD must be updated if the implementation changes.

#### E. Use Case Diagram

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

**Discussion.** The customer interacts with registration, login, the catalog, slot availability, booking creation, personal booking lists, order tracking, cancellation, and payment status. The administrator additionally manages services, the booking queue, status transitions, payments, revenue reports, the audit trail, and the customer list. The `«include»` and `«extend»` relationships show that creating a booking includes checking slot availability, managing the queue includes advancing status, and viewing the audit trail includes the dashboard's administrative context.

| Use Case | Actor | Precondition | Main Flow | Postcondition | Exceptions |
|---|---|---|---|---|---|
| Create Booking | Customer | Logged in; service available; date is today or later | Select service, enter quantity, view slots, choose date and slot, submit; system computes total and creates booking plus unpaid payment | Booking exists with `pending` status and one unpaid payment | Slot full (`409`), invalid date/quantity (`400`), unavailable service (`400`) |
| Cancel Booking | Customer | Logged in; owns the booking; status is `pending` | Open booking, choose cancel, confirm; system sets `cancelled` and removes the unpaid payment | Booking cancelled; slot capacity released | Not owner (`403`), not pending (`409`) |
| Advance Order Status | Admin | Logged in as admin; booking not final | Open queue, select next valid status, confirm; system validates and writes history | New status and a history row | Invalid transition (`400`), final state (`409`), concurrent update |
| Record Payment | Admin | Logged in as admin; booking is `ready`, `delivered`, or `claimed`; payment is unpaid | Open payments, select unpaid payment, confirm; system sets `paid` and `paid_at` | Payment paid; revenue views update | Not payable (`409`), already paid (`409`) |
| View Admin Dashboard | Admin | Logged in as admin | Open dashboard; system reads `vw_admin_dashboard` and status counts | Dashboard displays current totals | None under normal operation |
| View Audit Trail | Admin | Logged in as admin | Open audit log, filter by table, record, action, actor, or date; system reads `audit_logs` | Audit records displayed read-only | Empty result set |

### 4.2 System Flow

1. The user interacts with the LaundryHops React frontend.
2. The frontend sends a JSON request to the Express backend API, attaching the JWT for protected routes.
3. The backend validates the submitted fields and checks authentication, role, and ownership.
4. The backend invokes the appropriate PostgreSQL function, view, or stored procedure using parameterized queries.
5. PostgreSQL executes the required database operations and enforces constraints.
6. Database triggers automatically execute when their defined events occur.
7. PostgreSQL returns the result to the backend.
8. The backend maps the result or database error to a structured HTTP response.
9. The frontend displays the result, updates the relevant screen, or shows a clear error message.

---

## 5. Advanced Database Design

This section identifies the PostgreSQL objects required by the LaundryHops business processes. The names and structures below are the proposed implementation and must be kept consistent with the final SQL migrations and the final ERD.

### 5.1 Database Tables

| Table | Type | Description | Purpose |
|---|---|---|---|
| `users` | Base table | Customers and administrators, including login and role data. | Authentication, authorization, and customer ownership. |
| `services` | Base table | Laundry service names, descriptions, prices, units, and availability. | Service selection and authoritative pricing. |
| `bookings` | Base table | Customer bookings, schedule, status, quantity, and computed total. | Main booking and order record. |
| `payments` | Base table | One cash payment per booking, with unpaid/paid state and timestamp. | Payment history and balance reporting. |
| `booking_status_history` | Support table | A timeline of every booking status change. | Customer tracking and admin accountability. |
| `audit_logs` | Support table | Immutable before/after snapshots of important changes. | Audit trail and activity monitoring. |

### 5.2 Database Structure

#### `users`

| Field | Data Type | Constraint | Description |
|---|---|---|---|
| `id` | `SERIAL` | PRIMARY KEY | Unique user identifier. |
| `full_name` | `VARCHAR(100)` | NOT NULL, not empty | Customer or administrator display name. |
| `email` | `VARCHAR(255)` | NOT NULL, UNIQUE, valid email | Login identifier; stored in lower case. |
| `password_hash` | `VARCHAR(255)` | NOT NULL | bcrypt hash (cost 10); never returned by the API. |
| `phone` | `VARCHAR(20)` | NULL allowed | Contact number. |
| `address` | `TEXT` | NULL allowed | Customer address. |
| `role` | `VARCHAR(10)` / ENUM | NOT NULL, `customer` or `admin` | Authorization level. |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, default `now()` | Creation timestamp. |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL, default `now()` | Last update timestamp. |

#### `services`

| Field | Data Type | Constraint | Description |
|---|---|---|---|
| `id` | `SERIAL` | PRIMARY KEY | Unique service identifier. |
| `name` | `VARCHAR(100)` | NOT NULL, UNIQUE, not empty | Service name, for example "Wash & Fold". |
| `description` | `TEXT` | NULL allowed | Catalog description. |
| `price` | `NUMERIC(10,2)` | NOT NULL, `CHECK (price >= 0)` | Price in Philippine pesos per unit. |
| `unit` | `VARCHAR(10)` / ENUM | NOT NULL, `per_kg`, `per_item`, or `fixed` | How quantity is interpreted. |
| `is_available` | `BOOLEAN` | NOT NULL, default `TRUE` | Unavailable services cannot be booked. |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, default `now()` | Creation timestamp. |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL, default `now()` | Last update timestamp. |

#### `bookings`

| Field | Data Type | Constraint | Description |
|---|---|---|---|
| `id` | `SERIAL` | PRIMARY KEY | Unique booking identifier. |
| `user_id` | `INTEGER` | NOT NULL, FK → `users.id`, `ON DELETE CASCADE` | Customer who placed the booking. |
| `service_id` | `INTEGER` | NOT NULL, FK → `services.id`, `ON DELETE RESTRICT` | Booked service. |
| `quantity` | `NUMERIC(10,2)` | NOT NULL, `CHECK (quantity >= 0.5)` | Kilograms, items, or fixed units. |
| `delivery_date` | `DATE` | NOT NULL, not in the past | Drop-off date at the shop. |
| `time_slot` | `VARCHAR(11)` / ENUM | NOT NULL, one of `09:00-11:00`, `13:00-15:00`, `16:00-18:00` | Drop-off window. |
| `status` | `VARCHAR(10)` / ENUM | NOT NULL, default `pending`, allowed workflow values | Current order status. |
| `total_amount` | `NUMERIC(10,2)` | NOT NULL, default `0`, `CHECK (total_amount >= 0)`, computed by the database | Amount due in Philippine pesos. |
| `notes` | `TEXT` | NULL allowed | Customer remarks such as fabric-care instructions. |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, default `now()` | Creation timestamp. |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL, default `now()` | Last update timestamp. |

**Allowed booking statuses:** `pending`, `confirmed`, `received`, `washing`, `ready`, `delivered`, `claimed`, `cancelled`.

**Allowed status transitions:**

```text
pending   → confirmed | cancelled
confirmed → received  | cancelled
received  → washing
washing   → ready
ready     → delivered | claimed
delivered → (final)
claimed   → (final)
cancelled → (final)
```

#### `payments`

| Field | Data Type | Constraint | Description |
|---|---|---|---|
| `id` | `SERIAL` | PRIMARY KEY | Unique payment identifier. |
| `booking_id` | `INTEGER` | NOT NULL, UNIQUE, FK → `bookings.id`, `ON DELETE CASCADE` | One payment per booking. |
| `amount` | `NUMERIC(10,2)` | NOT NULL, `CHECK (amount >= 0)` | Amount due; mirrors the booking total. |
| `method` | `VARCHAR(10)` / ENUM | NOT NULL, default `cash` | Payment method; cash only in the initial scope. |
| `status` | `VARCHAR(10)` / ENUM | NOT NULL, default `unpaid`, `unpaid` or `paid` | Settlement state. |
| `paid_at` | `TIMESTAMPTZ` | NULL allowed; set when paid | Timestamp of payment recording. |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, default `now()` | Creation timestamp. |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL, default `now()` | Last update timestamp. |

#### `booking_status_history`

| Field | Data Type | Constraint | Description |
|---|---|---|---|
| `id` | `BIGSERIAL` | PRIMARY KEY | History record identifier. |
| `booking_id` | `INTEGER` | NOT NULL, FK → `bookings.id`, `ON DELETE CASCADE` | Booking whose status changed. |
| `old_status` | `VARCHAR(20)` | NULL allowed | Status before the change. |
| `new_status` | `VARCHAR(20)` | NOT NULL, not empty | Status after the change. |
| `changed_by` | `INTEGER` | NULL allowed, FK → `users.id`, `ON DELETE SET NULL` | Administrator or system actor. |
| `changed_at` | `TIMESTAMPTZ` | NOT NULL, default `now()` | When the change occurred. |
| `note` | `TEXT` | NULL allowed | Optional reason or remark. |

#### `audit_logs`

| Field | Data Type | Constraint | Description |
|---|---|---|---|
| `id` | `BIGSERIAL` | PRIMARY KEY | Audit record identifier. |
| `table_name` | `VARCHAR(64)` | NOT NULL, not empty | Source table: `bookings`, `payments`, or `services`. |
| `record_id` | `BIGINT` | NOT NULL | Primary key of the affected row. |
| `action` | `VARCHAR(10)` | NOT NULL, `INSERT`, `UPDATE`, or `DELETE` | Type of change. |
| `old_data` | `JSONB` | NULL allowed | Row snapshot before the change (update/delete). |
| `new_data` | `JSONB` | NULL allowed | Row snapshot after the change (insert/update). |
| `changed_by` | `INTEGER` | NULL allowed, FK → `users.id`, `ON DELETE SET NULL` | Actor from `app.current_user_id`. |
| `changed_at` | `TIMESTAMPTZ` | NOT NULL, default `now()` | Server timestamp of the change. |

### 5.3 User-Defined Functions

Functions are reusable, read-oriented business rules. They are called by procedures, views, or API read endpoints.

| # | Function | Parameters | Return Type | Purpose |
|---|---|---|---|---|
| 1 | `fn_calc_booking_total` | `p_service_id INTEGER`, `p_quantity NUMERIC` | `NUMERIC(10,2)` | Reads the service price and returns the authoritative booking total; rejects unavailable services and invalid quantities. |
| 2 | `fn_available_slots` | `p_date DATE` | `TABLE(time_slot VARCHAR, booked INTEGER, capacity INTEGER, available BOOLEAN)` | Counts active bookings per slot for a date and returns capacity and availability. |
| 3 | `fn_is_payable` | `p_status VARCHAR` | `BOOLEAN` | Encapsulates the rule that only `ready`, `delivered`, or `claimed` bookings may be paid. |
| 4 | `fn_customer_booking_summary` | `p_user_id INTEGER` | `TABLE(total_bookings BIGINT, active_bookings BIGINT, lifetime_value NUMERIC, last_booking_date DATE)` | Produces per-customer booking counts, active orders, paid value, and last booking date. |
| 5 | `fn_revenue_between` | `p_start DATE`, `p_end DATE` | `NUMERIC(12,2)` | Sums paid payments in a date range for revenue reporting. |

**Discussion.** `fn_calc_booking_total` centralizes pricing so that the API, the create-booking procedure, and the price-validation trigger all compute the same total. `fn_available_slots` centralizes slot capacity so the booking form and the create-booking procedure cannot disagree. `fn_is_payable` centralizes the payment rule. `fn_customer_booking_summary` supports the admin customer list and the customer profile summary. `fn_revenue_between` supports the dashboard and revenue report. The API invokes functions 1, 2, 3, 4, and 5 from the booking, slot, payment, user, and reporting endpoints respectively.

### 5.4 Stored Procedures

Stored procedures own multi-step write operations. Each procedure runs inside the API's transaction and raises an exception that causes a `ROLLBACK`.

| # | Procedure | Parameters | Purpose | API Consumer |
|---|---|---|---|---|
| 1 | `sp_create_booking` | `p_user_id`, `p_service_id`, `p_quantity`, `p_delivery_date`, `p_time_slot`, `p_notes`, `OUT p_booking_id` | Locks the date and slot, verifies capacity and service availability, computes the total through `fn_calc_booking_total`, inserts the booking, and inserts the matching unpaid payment. | `POST /api/bookings` |
| 2 | `sp_cancel_booking` | `p_booking_id`, `p_actor_id`, `p_actor_role` | Verifies ownership or role, allows cancellation only while `pending`, sets the status to `cancelled`, and removes the unpaid payment. | `PATCH /api/bookings/:id/cancel` |
| 3 | `sp_advance_booking_status` | `p_booking_id`, `p_new_status`, `p_actor_id` | Locks the booking, validates the allowed transition, updates the status, and lets the status-history trigger record the change. | `PATCH /api/bookings/:id/status` |
| 4 | `sp_record_payment` | `p_payment_id`, `p_actor_id` | Locks the payment and booking, verifies `unpaid` status and `fn_is_payable(booking.status)`, then sets `paid` and `paid_at`. | `PATCH /api/payments/:id` |
| 5 | `sp_delete_or_archive_service` | `p_service_id`, `p_actor_id`, `OUT p_result` | Deletes a service only when it has no bookings; otherwise archives it by setting `is_available = false`, preserving historical records. | `DELETE /api/services/:id` |

**Discussion.** `sp_create_booking` inserts the booking header and the matching payment as one operation. If the slot is full, the service is unavailable, the date is invalid, or any insert fails, the procedure raises an exception and the transaction rolls back, so no partial booking is stored. `sp_cancel_booking` preserves the booking for history instead of hard-deleting it. `sp_advance_booking_status` checks the current status under a row lock so two administrators cannot advance the same booking incorrectly. `sp_record_payment` checks the booking status and the payment state before writing, which makes a second payment attempt fail with a conflict. `sp_delete_or_archive_service` preserves services that are referenced by historical bookings.

The procedures use transaction-scoped advisory locks for slot creation (`pg_advisory_xact_lock(hashtext(date || slot))`), row locks (`SELECT ... FOR UPDATE`) for status and payment changes, and idempotency checks before writes.

### 5.5 Database Triggers

| # | Trigger | Table / Event | Timing | Purpose |
|---|---|---|---|---|
| 1 | `trg_bookings_audit` | `INSERT OR UPDATE OR DELETE ON bookings` | AFTER | Writes a JSONB before/after snapshot to `audit_logs`. |
| 2 | `trg_payments_audit` | `INSERT OR UPDATE OR DELETE ON payments` | AFTER | Audits payment creation, amount changes, and paid/unpaid transitions. |
| 3 | `trg_services_audit` | `INSERT OR UPDATE OR DELETE ON services` | AFTER | Audits price, name, unit, and availability changes. |
| 4 | `trg_bookings_validate_and_price` | `BEFORE INSERT OR UPDATE OF service_id, quantity ON bookings` | BEFORE | Recomputes `total_amount` from the authoritative service price and rejects invalid dates or quantities. |
| 5 | `trg_bookings_status_history` | `AFTER UPDATE OF status ON bookings` | AFTER | Inserts a row into `booking_status_history` with the old status, new status, actor, and timestamp. |

**Discussion.** A trigger is a database object that fires automatically when a specified event occurs on a table. A trigger function is the PL/pgSQL function that the trigger executes. The three audit triggers share one trigger function, `fn_write_audit()`, which reads the actor from the transaction-local setting `app.current_user_id`. Audit rows are append-only: the application role can insert and select them but cannot update or delete them. `trg_bookings_validate_and_price` ensures that even a direct SQL insert cannot store a manipulated total. `trg_bookings_status_history` produces the customer-facing timeline without extra application code.

### 5.6 Database Views

| # | View | Purpose | API Consumer |
|---|---|---|---|
| 1 | `vw_booking_details` | Combines booking fields, customer identity, service details, and payment state into one consistent shape. | `GET /api/bookings`, `GET /api/bookings/:id`, `GET /api/admin/bookings` |
| 2 | `vw_slot_availability` | Exposes daily slot capacity and availability without exposing raw booking rows. | `GET /api/bookings/slots`, booking form |
| 3 | `vw_customer_booking_summary` | Shows customer identity, total bookings, active bookings, lifetime value, and last booking date. | `GET /api/users` |
| 4 | `vw_daily_revenue` | Groups paid payments by date and method. | `GET /api/admin/revenue` |
| 5 | `vw_admin_dashboard` | Returns a single-row dashboard summary: customers, services, bookings, revenue, pending payments, and today's bookings. | `GET /api/admin/stats` |

**Discussion.** Views organize information from one or more tables into reusable result sets. `vw_booking_details` is the canonical shape used by the customer and admin booking screens. `vw_slot_availability` excludes cancelled bookings so the capacity rule is consistent. `vw_customer_booking_summary` supports the admin customer list. `vw_daily_revenue` and `vw_admin_dashboard` support reporting without duplicating aggregation logic in the frontend. Views never expose `password_hash`.

### 5.7 Transaction Management

Every operation that touches more than one row or table is wrapped in an explicit transaction:

```text
BEGIN
  → set the actor context
  → call the stored procedure
  → the procedure validates and writes all rows
  → COMMIT

If any validation or database error occurs:
  → ROLLBACK
  → return a safe error response to the client
```

#### Example — Create Booking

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

If the slot is already full, `sp_create_booking` raises an exception. The API catches it, issues `ROLLBACK`, and returns `409 Conflict`. Neither a booking nor a payment row is created. This is the required rollback example: the booking header and the payment row must succeed or fail together.

#### API transaction pattern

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

#### Transactions covered

| Operation | Transaction boundary | Rollback trigger |
|---|---|---|
| Create booking | Booking insert + payment insert | Full slot, unavailable service, invalid date or quantity, database error |
| Cancel booking | Status update + payment deletion | Booking not found, not owned by the actor, not pending |
| Advance status | Booking lock + status update + history insert | Invalid transition, booking already final, concurrent update |
| Record payment | Payment lock + payment update + audit insert | Already paid, booking not payable, payment missing |
| Delete or archive service | Existence check + delete or update | Service not found, permission failure |

#### Concurrency control

- **Advisory lock:** `sp_create_booking` takes a transaction-scoped advisory lock on the date and slot key, preventing two transactions from both reading "four booked" and both inserting a fifth and sixth booking.
- **Row locks:** status and payment procedures use `SELECT ... FOR UPDATE` on the booking or payment row.
- **Isolation level:** the API uses PostgreSQL's default `READ COMMITTED`, which is sufficient because the critical sections use explicit locks.
- **Idempotency guards:** payment and status procedures check the current state before writing, so retries do not produce duplicate effects.

### 5.8 Audit Trail and Database Logging

The `audit_logs` table records selected database activities and changes. Each record may include the source table, the affected record identifier, the action, the previous and updated values, the responsible user, and the transaction timestamp.

| Table | Logged events | Sensitive data handling |
|---|---|---|
| `bookings` | Create, status change, quantity/date/slot change, cancellation, delete | No passwords; notes are business data. |
| `payments` | Create, amount change, paid/unpaid transition, delete | No card or bank data because payment is cash-only. |
| `services` | Create, price change, availability change, delete | No sensitive data. |
| `booking_status_history` | Every status transition | Actor and timestamp recorded. |

The API sets a transaction-local actor before calling a write procedure:

```sql
SET LOCAL app.current_user_id = '42';
```

The shared trigger function reads it:

```sql
v_actor := NULLIF(current_setting('app.current_user_id', true), '')::INTEGER;
```

If a maintenance script or database administrator performs an action without this setting, `changed_by` remains `NULL` and the audit row is still recorded. `users.password_hash` is never written to audit logs. Only administrators can read audit data through `GET /api/admin/audit-logs`; the application role cannot update or delete audit rows. Audit records are retained for at least one academic year.

### 5.9 Advanced Database Implementation Summary

| Database Component | Minimum Required Quantity | LaundryHops Proposal |
|---|---|---|
| Tables | Based on system requirements | 6 tables: users, services, bookings, payments, booking_status_history, audit_logs |
| User-Defined Functions | 5 | 5 functions for pricing, slots, payability, customer summaries, and revenue |
| Stored Procedures | 5 | 5 procedures for booking creation, cancellation, status advancement, payment, and service deletion/archiving |
| Triggers | 5 | 5 triggers for audit logging, validation/pricing, and status history |
| Views | 5 | 5 views for booking details, slot availability, customer summary, daily revenue, and dashboard |
| Audit Trail | At least 1 implementation | `audit_logs` table with trigger-based `INSERT`, `UPDATE`, and `DELETE` recording |

**Note on the template's numbers.** The template's Section 5.9 lists five functions, five procedures, five triggers, and five views. The template's Section 12 lists lower minimums of three functions, three procedures, three triggers, and two views. The team follows the stricter Section 5.9 requirement and implements five of each. The objects are not created merely to satisfy a count: each one supports a real business rule or reporting need.

---

## 6. ERD (Entity Relationship Diagram)

### 6.1 ERD Diagram

The official ERD is the same diagram shown in Section 4.1(D). It is repeated here as the complete reference for the database discussion.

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

### 6.2 ERD Discussion and Description

**Entities and their purposes.** `users` stores customer and administrator accounts, including the login email, password hash, role, and contact details. `services` stores the laundry catalog, including the price, unit, and availability flag. `bookings` stores each customer booking, including the service, quantity, drop-off date, time slot, status, computed total, and notes. `payments` stores exactly one cash payment per booking, with an unpaid/paid state and payment timestamp. `booking_status_history` stores the timeline of status changes. `audit_logs` stores before/after JSONB snapshots of important changes.

**Attributes and data types.** Identifiers use `SERIAL` or `BIGSERIAL`. Names and labels use `VARCHAR` or `TEXT`. Monetary values and quantities use `NUMERIC` to avoid floating-point rounding. Dates use `DATE` for the drop-off date, and timestamps use `TIMESTAMPTZ` for creation, update, payment, and audit times. Audit snapshots use `JSONB` so different table shapes can be stored in one audit table.

**Primary keys and foreign keys.** Each table has a primary key. `bookings.user_id` references `users.id`, and `bookings.service_id` references `services.id`. `payments.booking_id` references `bookings.id` and is unique, enforcing one payment per booking. `booking_status_history.booking_id` references `bookings.id`, and `booking_status_history.changed_by` references `users.id`. `audit_logs.changed_by` references `users.id`. The audit log's reference to a business row is logical (`table_name` plus `record_id`) rather than a physical foreign key, so audit records survive source deletion.

**Relationships and cardinalities.**

| Relationship | Cardinality | Parent | Child / Foreign Key | On update | On delete |
|---|---|---|---|---|---|
| User places bookings | 1 : N | `users.id` | `bookings.user_id` | CASCADE | CASCADE |
| Service is requested in bookings | 1 : N | `services.id` | `bookings.service_id` | CASCADE | RESTRICT |
| Booking has payment | 1 : 1 | `bookings.id` | `payments.booking_id` (UNIQUE) | CASCADE | CASCADE |
| Booking has status history | 1 : N | `bookings.id` | `booking_status_history.booking_id` | CASCADE | CASCADE |
| User changes status history | 1 : N | `users.id` | `booking_status_history.changed_by` | CASCADE | SET NULL |
| User performs audit actions | 1 : N | `users.id` | `audit_logs.changed_by` | CASCADE | SET NULL |

**Referential integrity and constraints.** Primary keys uniquely identify records. Foreign keys prevent records from referencing missing parent records. `NOT NULL` ensures required values are supplied. `UNIQUE` prevents duplicate emails, duplicate service names, and multiple payments for one booking. `CHECK` constraints reject negative prices, quantities below 0.5, negative totals, and negative payment amounts. Services referenced by bookings cannot be deleted (`RESTRICT`), so the system archives them instead.

**Database normalization.** Customer, service, booking, payment, and status-history data are stored in separate related tables to reduce repeated information. A booking references one service and one customer through foreign keys. The payment is a separate row because it has its own state and timestamp. Status history is separate because one booking can have many status changes. The service price is read at booking time and the resulting total is stored with the booking, so a later price change does not alter the historical total.

**Relationship to advanced database operations.** The structure supports functions for pricing, slots, payability, customer summaries, and revenue; procedures for booking, cancellation, status, payment, and service management; triggers for audit, validation, and status history; views for booking details, slots, customers, revenue, and the dashboard; transactions for multi-table operations; and an audit trail for accountability.

### 6.3 ERD and PostgreSQL Implementation Consistency

- The ERD must match the actual PostgreSQL database.
- Table names, attributes, data types, primary keys, foreign keys, constraints, and relationship cardinalities must be consistent with the migrations.
- Junction or associative tables must be shown wherever they are needed.
- Any change made during implementation must be reflected in the final ERD and in Section 5.2.
- Section 4.1(D) and Section 6.1 refer to the same ERD; the team must not submit two conflicting diagrams.

**Current repository note.** The working backend already has `users`, `services`, `bookings`, and `payments`. The proposal adds `booking_status_history` and `audit_logs`, plus the functions, procedures, triggers, and views. These additions must be delivered as versioned SQL migrations before the final defense.

---

## 7. System Modules

| Module | Description | Database Integration |
|---|---|---|
| Authentication | Login, registration, JWT sessions, and role-based access. | `users` table, password hashing, JWT middleware |
| Customer Management | Customer registration, profile, and customer list for administrators. | `users`, `fn_customer_booking_summary`, `vw_customer_booking_summary` |
| Service Management | Create, update, list, and delete or archive laundry services and prices. | `services`, `sp_delete_or_archive_service`, service audit trigger |
| Booking Management | Check slots, create bookings, list bookings, and view booking details. | `bookings`, `payments`, `fn_calc_booking_total`, `fn_available_slots`, `sp_create_booking`, `vw_booking_details` |
| Order Status Tracking | Advance the wash workflow and show the status timeline. | `bookings.status`, `sp_advance_booking_status`, `booking_status_history`, status-history trigger |
| Payment Management | List payments, show receipts, and record cash payments. | `payments`, `fn_is_payable`, `sp_record_payment`, payment audit trigger |
| Reporting | Daily revenue, dashboard totals, and customer summaries. | `fn_revenue_between`, `vw_daily_revenue`, `vw_admin_dashboard`, `vw_customer_booking_summary` |
| Audit Monitoring | Track selected database and user activities. | `audit_logs`, audit triggers, audit-log endpoint |

---

## 8. API Design and PostgreSQL Integration

### 8.1 API Endpoints

The system defines 24 endpoints, exceeding the minimum of ten. Endpoints 14, 19, and 20 are proposed additions; the rest are existing or extended endpoints.

#### System

| # | Method | Endpoint | Access | Description | PostgreSQL Integration |
|---|---|---|---|---|---|
| 1 | GET | `/api/health` | Public | Service health check. | — |

#### Authentication

| # | Method | Endpoint | Access | Description | PostgreSQL Integration |
|---|---|---|---|---|---|
| 2 | POST | `/api/auth/register` | Public | Create a customer account and return a JWT. | `users` insert, audit trigger |
| 3 | POST | `/api/auth/login` | Public | Authenticate and return a JWT. | `users` query, bcrypt comparison |
| 4 | GET | `/api/auth/me` | User | Return the current profile and summary. | `users`, `fn_customer_booking_summary` |

#### Services

| # | Method | Endpoint | Access | Description | PostgreSQL Integration |
|---|---|---|---|---|---|
| 5 | GET | `/api/services` | Public | List all services. | `services` select |
| 6 | GET | `/api/services/:id` | Public | Service detail. | `services` select |
| 7 | POST | `/api/services` | Admin | Create a service. | `services` insert, audit trigger |
| 8 | PUT | `/api/services/:id` | Admin | Update service details or price. | `services` update, audit trigger |
| 9 | DELETE | `/api/services/:id` | Admin | Delete or archive a service. | `sp_delete_or_archive_service` |

#### Bookings

| # | Method | Endpoint | Access | Description | PostgreSQL Integration |
|---|---|---|---|---|---|
| 10 | GET | `/api/bookings/slots?date=YYYY-MM-DD` | User | Slot availability for a date. | `fn_available_slots`, `vw_slot_availability` |
| 11 | POST | `/api/bookings` | User | Create a booking and an unpaid payment. | `sp_create_booking`, `fn_calc_booking_total` |
| 12 | GET | `/api/bookings` | User | List the current user's bookings. | `vw_booking_details` |
| 13 | GET | `/api/bookings/:id` | Owner/Admin | Booking detail. | `vw_booking_details` |
| 14 | GET | `/api/bookings/:id/history` | Owner/Admin | Status timeline. | `booking_status_history` |
| 15 | PATCH | `/api/bookings/:id/cancel` | Owner/Admin | Cancel a pending booking. | `sp_cancel_booking` |
| 16 | PATCH | `/api/bookings/:id/status` | Admin | Advance the booking status. | `sp_advance_booking_status` |

#### Admin and Reporting

| # | Method | Endpoint | Access | Description | PostgreSQL Integration |
|---|---|---|---|---|---|
| 17 | GET | `/api/admin/bookings?status=&date=&user_id=` | Admin | Filtered booking queue. | `vw_booking_details` |
| 18 | GET | `/api/admin/stats` | Admin | Dashboard totals and per-status counts. | `vw_admin_dashboard` |
| 19 | GET | `/api/admin/revenue?from=&to=` | Admin | Revenue totals and daily breakdown. | `fn_revenue_between`, `vw_daily_revenue` |
| 20 | GET | `/api/admin/audit-logs?table=&record_id=&action=&actor=&from=&to=` | Admin | Read-only audit trail. | `audit_logs` |
| 21 | GET | `/api/users` | Admin | Customer list with booking summary. | `fn_customer_booking_summary`, `vw_customer_booking_summary` |

#### Payments

| # | Method | Endpoint | Access | Description | PostgreSQL Integration |
|---|---|---|---|---|---|
| 22 | GET | `/api/payments?status=` | Admin | List payments. | `payments` select |
| 23 | GET | `/api/payments/:id` | Admin | Payment and receipt detail. | `payments`, `bookings`, `users`, `services` |
| 24 | PATCH | `/api/payments/:id` | Admin | Record a cash payment. | `sp_record_payment`, `fn_is_payable` |

### 8.2 Sample API Request and Response

#### Example 1 — Create a Booking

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

**Backend processing.** The API validates the request, confirms that the user is authenticated, and calls `sp_create_booking` inside a transaction. The procedure locks the date and slot, checks capacity, verifies that the service is available, computes the total through `fn_calc_booking_total`, inserts the booking, and inserts the unpaid payment.

**Success — `201 Created`:**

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

**Failure — `409 Conflict` when the slot is full:**

```json
{
  "message": "The 13:00-15:00 slot is full on 2026-11-28. Please choose another slot."
}
```

#### Example 2 — Advance the Booking Status

`PATCH /api/bookings/101/status`

```json
{
  "status": "confirmed"
}
```

**Backend processing.** The API checks that the caller is an administrator and calls `sp_advance_booking_status`. The procedure locks the booking, validates the transition, updates the status, and the status-history trigger inserts a history row.

**Success — `200 OK`:**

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

**Failure — `400 Bad Request` when a step is skipped:**

```json
{
  "message": "Cannot move from \"pending\" to \"ready\". Allowed: confirmed, cancelled."
}
```

#### Example 3 — Record a Payment

`PATCH /api/payments/51`

**Backend processing.** The API checks that the caller is an administrator and calls `sp_record_payment`. The procedure locks the payment and booking, verifies that the payment is unpaid and that `fn_is_payable` returns true for the booking status, then sets the payment to paid and records the timestamp.

**Success — `200 OK`:**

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

**Failure — `409 Conflict` when the booking is not payable:**

```json
{
  "message": "Payment can only be recorded once the booking is ready, delivered, or claimed."
}
```

### 8.3 API and Database Integration Discussion

The Express backend receives frontend requests, validates required fields, verifies the JWT and role, and checks ownership where required. It uses parameterized queries only, never string concatenation of user input. Read endpoints call views or functions. Write endpoints open a transaction, set the actor context, call the appropriate stored procedure, and commit. If the procedure raises an exception, the API rolls back and maps the database error to a safe HTTP response.

| Database condition | HTTP response |
|---|---|
| Invalid or missing input | `400 Bad Request` |
| Invalid status transition | `400 Bad Request` |
| Missing or expired token | `401 Unauthorized` |
| Customer accessing an admin route | `403 Forbidden` |
| Customer accessing another customer's booking | `403 Forbidden` |
| Unknown booking, service, payment, or user | `404 Not Found` |
| Duplicate email, full slot, service with bookings, already-paid payment | `409 Conflict` |
| Unexpected database failure | `500 Internal Server Error` with a generic message |

Internal database credentials, SQL statements, and stack traces are never exposed to the client. The API logs technical details on the server and returns a human-readable message.

### 8.4 Postman API Testing

The repository already contains an executable Postman collection at `docs/postman/LaundryHops.postman_collection.json` with 30 requests and 56 assertions. It has been validated against the running API with 30 requests and 56 assertions passing. The collection covers health, authentication, services, bookings, admin operations, and payments.

The final submission must add screenshots showing:

- A successful `GET` request.
- A successful `POST` request that creates a record.
- A successful `PUT` or `PATCH` request that updates a record.
- A successful `DELETE` request or the archive response for a service with bookings.
- A request that invokes a PostgreSQL function, such as slot availability or booking total.
- A request that invokes a stored procedure, such as creating a booking or recording a payment.
- A successful response and at least one unsuccessful response, such as `403`, `404`, or `409`.

**[TEAM INPUT REQUIRED — attach the actual Postman screenshots after the advanced database objects are wired to the API. The existing collection must also be extended to cover `/bookings/:id/history`, `/admin/revenue`, and `/admin/audit-logs` once those endpoints are implemented.]**

---

## 9. User Interface (UI)

### 9.1 System Screens / Pages

| Page | Description |
|---|---|
| Login / Register | Authenticate or create a customer account. |
| Service Catalog | Browse service names, descriptions, prices, units, and availability. |
| Booking Form | Select a service, enter quantity, choose a date and available slot, and add notes. |
| My Bookings | List the customer's bookings with status and payment state. |
| Booking Tracking | Show the status timeline, booking details, total, and payment status. |
| Admin Dashboard | Show totals, per-status counts, today's bookings, revenue, and pending payments. |
| Admin Booking Queue | Filter bookings by status, date, or customer and advance the workflow. |
| Service Management | Create, update, and delete or archive services. |
| Payments | List payments, view receipts, and record cash payments. |
| Revenue Report | Show daily revenue and totals for a date range. |
| Audit Log | Show read-only audit records with filters. |
| Customer List | Show customers and their booking summaries. |

### 9.2 GUI Design / Wireframes

The interface uses clear labels, readable tables, visible status badges, and validation messages. The team will prepare wireframes or mockups for the login page, service catalog, booking form, tracking page, admin dashboard, booking queue, payment page, revenue report, and audit log. Screenshots or mockups may be created with Figma, Canva, or another design tool. These are interface design materials, not additional system diagrams.

**[TEAM INPUT REQUIRED — insert the actual wireframes or screenshots for each page before the final submission.]**

### 9.3 Frontend and Backend Integration

The React frontend communicates with the Express backend through Axios and JSON requests. The JWT is stored in the authentication context and attached to protected requests. The frontend handles loading, empty, success, and error states. When the API returns an error, the interface displays the human-readable message without exposing database details. When a booking, status, or payment changes, the frontend refreshes the affected view so the customer or administrator sees the current database state.

---

## 10. Implementation Plan (Calendar of Activities and Gantt Chart)

| Phase | Dates (2026) | Owner(s) | Activities | Deliverables |
|---|---|---|---|---|
| 0 — Proposal and design | November 9–13 | Regie, all | Finalize scope, ERD, diagrams, API contract, and proposal draft. | Proposal draft, ERD, architecture/IPO/DFD/use-case diagrams |
| 1 — Database foundation | November 11–20 | Christian | Add `audit_logs` and `booking_status_history`; implement functions, procedures, triggers, views, indexes, and seed data. | SQL migration scripts, database objects, data dictionary |
| 2 — API integration | November 16–24 | Christian, Bon | Rewire write endpoints to procedures and read endpoints to views/functions; add history, revenue, and audit endpoints; implement error mapping. | Updated Express API, API reference, Postman contract |
| 3 — Frontend screens | November 16–24 | Bon | Booking slot picker, tracking timeline, dashboard, revenue page, audit log viewer, and error/loading/empty states. | React pages, components, interface designs |
| 4 — QA and hardening | November 18–27 | Cipreano | SQL tests, Postman collection, smoke suite, UI test cases, rollback/concurrency tests, bug fixes, and regression. | Test cases, bug reports, regression checklist, test summary |
| 5 — Proposal submission | November 23–27 | Regie | Assemble the final proposal, diagrams, screenshots, API specifications, and implementation plan. | Final PDF proposal and attachments |
| 6 — Defense preparation | November 30–December 6 | All | Rehearse the demo, prepare fallback data, run the final regression, and prepare the presentation. | Demo script, working build, defense presentation |
| Final defense | December 7 | All | Present the system, demonstrate the advanced database objects, and answer panel questions. | Defense completed |

```mermaid
gantt
    title LaundryHops Implementation Schedule (2026)
    dateFormat YYYY-MM-DD
    axisFormat %b %d

    section Proposal
    System conceptualization and proposal :a1, 2026-11-09, 5d
    Proposal submission                    :a2, 2026-11-23, 5d

    section Database
    Database design and PostgreSQL objects :b1, 2026-11-11, 10d

    section Backend
    Backend API and database integration   :c1, 2026-11-16, 9d

    section Frontend
    Frontend development and integration   :d1, 2026-11-16, 9d

    section QA
    Testing, debugging, and documentation  :e1, 2026-11-18, 10d

    section Defense
    Defense preparation                    :f1, 2026-11-30, 7d
    Final presentation and defense         :milestone, f2, 2026-12-07, 0d
```

**Milestones:** proposal submission, database objects implemented, API integrated, frontend integrated, QA and regression complete, final defense.

---

## 11. Conclusion

LaundryHops is proposed as a web-based booking and order-management system that improves how a laundry shop records customer details, manages bookings, tracks order progress, and records payments. By keeping these activities in one system, staff can retrieve booking information more easily, update progress consistently, and check payment status from a centralized database.

PostgreSQL provides relational storage, constraints, and transaction support. PL/pgSQL functions centralize pricing, slot availability, payment eligibility, customer summaries, and revenue. Stored procedures manage multi-step booking, cancellation, status, payment, and service operations. Triggers automate audit logging, price validation, and status-history recording. Views organize information for the customer screens, admin queue, dashboard, and revenue report. Transaction management prevents incomplete operations, and the audit trail provides accountability.

The expected outcome is a working system in which a customer can register, book a service, and track an order, and an administrator can manage services, advance the workflow, record payments, view reports, and inspect audit records. Testing will verify that bookings are saved correctly, slot capacity is enforced, status transitions are valid, payments are recorded only when allowed, and financial totals are accurate. The system is expected to reduce manual record searching, improve information organization, and support more reliable daily operations.

---

## 12. Mandatory Project Requirements

### A. Database Requirements

- PostgreSQL relational database with the six tables described in Section 5.1.
- Five user-defined functions.
- Five stored procedures.
- Five database triggers.
- Five database views.
- Transaction management using `BEGIN`, `COMMIT`, and `ROLLBACK`.
- Audit trail using `audit_logs` and database triggers, including `INSERT`, `UPDATE`, and `DELETE` events.

### B. Backend and API Requirements

- A working RESTful API with at least ten endpoints; this proposal defines twenty-four.
- Backend integration with PostgreSQL.
- API execution of PostgreSQL functions and stored procedures.
- Proper handling of database errors and API responses.
- JWT authentication and role-based authorization.

### C. Frontend Requirements

- A working React frontend for customers and administrators.
- Frontend connected to the backend API.
- Actual database operations demonstrated through the user interface.
- Clear loading, empty, success, and error states.

### D. Documentation Requirements

- Complete system proposal following the template.
- Five required diagrams: System Architecture, Hierarchical IPO, Data Flow Diagram, ERD, and Use Case Diagram.
- A brief discussion for each diagram.
- A complete ERD consistent with the PostgreSQL database.
- Documentation of functions, stored procedures, triggers, and views.
- API endpoint documentation with request and response examples.
- Consistency among the database design, ERD, API documentation, and actual implementation.
- Postman screenshots and UI wireframes attached before submission.

### E. Final Demonstration Requirements

- Live demonstration of the working system.
- Demonstration of PostgreSQL functions.
- Demonstration of stored procedures.
- Demonstration of automatic trigger execution.
- Demonstration of transaction management and rollback.
- Demonstration of audit logging.
- Demonstration of API requests and responses using Postman.
- Demonstration of frontend, backend, and database integration.

**Final note.** The diagrams, database objects, endpoints, and wireframes in this proposal describe the planned system. The team must implement them, verify that they work, and replace illustrative examples with actual screenshots and test evidence before the final submission.

---

# Part C — What the Team Must Still Add

The following items cannot be completed from the proposal alone. They must be supplied by the team before the final submission.

| Item | Where it belongs | What to add | Owner |
|---|---|---|---|
| Instructor name | Section 1 | Full name of the instructor. | Regie |
| Exported diagram images | Sections 4.1 and 6.1 | Export each Mermaid diagram to PNG or SVG and insert the images into the final PDF. Keep the Mermaid source in the Markdown version. | Regie / Christian |
| Postman screenshots | Section 8.4 | Successful and unsuccessful GET, POST, PUT/PATCH, DELETE, function, and procedure requests. | Cipreano |
| UI wireframes or screenshots | Section 9.2 | Login, catalog, booking form, tracking, dashboard, queue, payments, revenue, and audit log. | Bon |
| Advanced database implementation | Sections 5.3–5.8 | Create the SQL migrations for the five functions, five procedures, five triggers, five views, `booking_status_history`, and `audit_logs`. | Christian |
| API wiring | Section 8 | Connect the new history, revenue, and audit endpoints; route write endpoints through the procedures; add error mapping. | Christian |
| Postman coverage for new endpoints | Section 8.4 | Add requests and assertions for `/bookings/:id/history`, `/admin/revenue`, and `/admin/audit-logs`. | Cipreano |
| Final regression evidence | Section 8.4 / Section 12 | SQL test output, smoke-suite result, Postman run summary, and regression checklist. | Cipreano |
| Final ERD verification | Section 6.3 | Compare the final migrations with the ERD and correct any drift. | Christian / Regie |

## Quick self-check before submitting

- [ ] Section 1 has the instructor's name and the final date.
- [ ] Sections 2–12 follow the template order.
- [ ] All five diagrams are actual images, not text placeholders.
- [ ] The DFD includes both the Context Diagram and the Level 1 diagram.
- [ ] The ERD includes all tables, attributes, primary keys, foreign keys, and cardinalities.
- [ ] The ERD matches the final PostgreSQL migrations.
- [ ] Functions, procedures, triggers, and views each have a table and a discussion.
- [ ] Transaction management includes a rollback example.
- [ ] Audit logging covers `INSERT`, `UPDATE`, and `DELETE`, with old/new values and the responsible user.
- [ ] The API section lists at least ten endpoints and at least three full request/response examples.
- [ ] Postman screenshots and UI wireframes are attached.
- [ ] The Gantt chart shows durations and milestones.
- [ ] The team follows the stricter 5/5/5/5 object counts and states that choice.
- [ ] No section claims that planned advanced objects are already implemented.
