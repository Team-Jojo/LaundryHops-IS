SYSTEM PROPOSAL 

ADVANCED DATABASE SYSTEMS 

# **LaundryHops** 

(PostgreSQL + PL/pgSQL + RESTful API + Frontend) 

Proposal Submission: November 23–27, 2026 

**System Title:** LaundryHops 

**Group Name:** LaundryHops Team 

### **Project Members** 

|**No.**|**Name**|**Technical Role**|**Assigned Task**|
|---|---|---|---|
|1|Regie Inding|Project Manager / Team Leader|Leads the team, assigns responsibilities, monitors progress, and ensures<br>deadlines are met.|
|2|Christian Mark Baje|Backend Developer / API Developer|Develops backend logic, RESTful APIs, and PostgreSQL integration.|
|3|Bon Barry Brioso|UI/UX Designer / Frontend Developer|Designs and implements the user interface and connects it to the backend API.|
|4|Cipreano Mellomida|QA Tester / Debugger|Tests system functionality, database operations, and API integration; documents<br>errors and retests fixes.|



#### **Course/Subject:** Advanced Database Systems 

**Instructor:** ______________________________ 

#### **Date Submitted:** November 27, 2026 

For this four-member group, technical responsibilities are combined as permitted by the project guidelines. The Database Designer and Database Programmer tasks will be coordinated by the Backend Developer with review from the team. 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 1 

## **2. INTRODUCTION** 

### **2.1 Project Background** 

Laundry shops need to record customer information, laundry orders, service selections, order progress, and payments. When these activities are handled through notebooks, paper receipts, or separate files, staff may spend extra time searching for records and checking the status of an order. Manual recording can also result in missing details, duplicate entries, incorrect totals, and payment-balance mistakes. 

LaundryHops is proposed to address these problems through one web-based system. Customers provide their details and laundry requirements, while authorized staff use the system to register customers, create orders, select services, update order status, and record payments. Staff can retrieve an order and check its current progress and remaining balance from one place. 

The existing manual process may not provide a single, consistent record of each order from receiving laundry through release. It may also be difficult to review past transactions or identify who changed an order. LaundryHops will centralize records, validate submitted information, automate calculations, and maintain an activity history. 

PostgreSQL is appropriate because the system uses related data that requires primary keys, foreign keys, constraints, and reliable transactions. PL/pgSQL functions and stored procedures can perform calculations and multi-step operations, while triggers can automate timestamp updates and audit logging. Views can organize information for reports and retrieval. 

### **2.2 Objectives** 

#### **General Objective** 

To develop a web-based laundry management information system integrated with PostgreSQL, utilizing user-defined functions, stored procedures, database triggers, views, and transaction management to automate laundry operations and maintain data integrity. 

#### **Specific Objectives** 

- To design and implement a relational PostgreSQL database for users, customers, services, laundry orders, order items, payments, and audit logs. 

- To develop user-defined functions for order-total computation, payment-balance retrieval, validation, status retrieval, and reporting. 

- To implement stored procedures for creating orders, updating order status, recording payments, maintaining service rates, and deactivating customer records. 

- To develop database triggers for automatic audit logging, timestamp updates, and order-item validation. 

- To implement transaction management using COMMIT and ROLLBACK for multi-step order and payment operations. 

- To create database views for active customers, order details, payment balances, daily summaries, and user activity. 

- To implement audit trails and database activity monitoring. 

- To develop RESTful APIs that communicate with PostgreSQL database objects. 

- To integrate the backend API with the frontend interface. 

- To demonstrate system functionality and reliability through actual database and API testing. 

### **2.3 Scope and Limitations** 

#### **Scope** 

The proposed system covers user authentication and access management; customer and service records; laundry order creation and viewing; order-item recording; order status tracking; payment recording and balance checking; reports; PostgreSQL relational storage; PL/pgSQL functions, stored procedures, and triggers; views; transaction management; audit trail and logging; RESTful API integration; and frontend/backend integration. 

#### **Limitations** 

The initial project will not include a separate mobile application, an actual online payment gateway, external enterprise-system integration, or predictive analytics and machine learning. Payments will be recorded by authorized staff rather than processed directly by a bank or payment provider. Additional features may be considered only if approved and if time permits. 

## **3. SYSTEM OVERVIEW** 

### **3.1 System Description** 

LaundryHops is a browser-based system for managing the daily activities of a laundry shop. Authorized users sign in, register or search for a customer, create a laundry order, select services, enter the quantity or weight, and save the order. The system 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 2 

calculates the order charge based on the selected services and their rates. Staff can update the order as it moves through the shop and record payments made by the customer. 

Users interact with the frontend through forms, tables, and dashboard pages. The frontend sends requests to the backend RESTful API. The backend validates submitted information and checks user permissions before invoking PostgreSQL queries, functions, or stored procedures. PostgreSQL stores the records and automatically executes applicable triggers. The backend returns the result to the frontend, which displays the saved order, current status, payment balance, report, or an error message. 

Functions will calculate order totals and balances, retrieve order status, validate payment details, and generate summaries. Stored procedures will handle multi-step operations such as creating an order with its items, updating status, and recording a payment. Triggers will update timestamps and record selected changes in the audit log. Views will provide organized information for order details, balances, daily summaries, and user activity. 

### **3.2 Target Users** 

|**User Type**|**Description**|
|---|---|
|Administrator|Manages system configurations, staff accounts, service rates, access permissions, and authorized reports.|
|Regular User / Staff|Performs authorized daily operations such as registering customers, creating orders, updating status, and recording<br>payments.|
|Customer|Provides customer and laundry-order details and receives order or payment information from staff. A customer-facing<br>account is not included in the initial scope.|



### **3.3 Technology Stack** 

|**Component**|**Technology Used**|
|---|---|
|Frontend|HTML, CSS, JavaScript|
|Backend|Node.js / Express.js|
|Database|PostgreSQL|
|Database Programming|PL/pgSQL|
|API Architecture|RESTful API|
|API Testing|Postman|
|IDE|Visual Studio Code|
|Diagram Tool|draw.io / Mermaid.js|
|Version Control|Git / GitHub|



## **4. SYSTEM ARCHITECTURE AND ANALYSIS & DESIGN** 

### **4.1 Required System Diagrams** 

The five diagrams required for LaundryHops are the System Architecture Diagram, Hierarchical IPO Model, Data Flow Diagram, Entity Relationship Diagram, and Use Case Diagram. Each diagram is a proposal-level representation and will be updated to match the final implementation. 

#### **A. System Architecture Diagram** 



<!-- Start of picture text -->
Users Frontend Backend API PostgreSQL<br>Staff / Admin HTML / CSS / JS Node.js / Express PL/pgSQL objects<br><!-- End of picture text -->

**Discussion / Description:** The staff or administrator uses the frontend through a web browser. The frontend sends requests to the Node.js/Express backend API. The backend validates the request and communicates with PostgreSQL. PostgreSQL stores the system data and executes PL/pgSQL functions, stored procedures, triggers, and views. Results are returned through the API to the frontend. 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 3 

#### **B. Hierarchical Input-Process-Output (IPO) Model** 



<!-- Start of picture text -->
INPUT PROCESS OUTPUT<br>Customer details Validate request Order details<br>Service / quantity Create order / calculate Status and balance<br>Order / payment data Update status / log Reports / receipt<br><!-- End of picture text -->

**Discussion / Description:** Inputs include customer information, selected services, laundry quantity or weight, order details, status changes, and payment information. Processes include input validation, API execution, order creation, charge calculation, status updates, payment recording, trigger execution, and transaction processing. Outputs include order details, updated status, receipts or payment records, remaining balances, reports, and notifications. 

#### **C. Data Flow Diagram (DFD) — Context Diagram and Level 1 Concept** 



<!-- Start of picture text -->
Customer<br>Order information<br>LaundryHops Data Stores<br>1. Manage customers Customers<br>2. Process orders Orders / Items<br>3. Track status / payments Services / Payments<br>Staff / Admin<br>Order and payment actions<br><!-- End of picture text -->

**Discussion / Description:** Customers provide their information and laundry requirements. Staff and administrators send requests to LaundryHops to manage customers, services, orders, status, and payments. The system processes these requests through the API and reads from or writes to PostgreSQL data stores such as customers, services, laundry_orders, order_items, payments, users, and audit_logs. A detailed Level 1 DFD will separate the main processes and show the exact data stores used by each process. 

#### **D. Entity Relationship Diagram (ERD)** 



<!-- Start of picture text -->
customers laundry_orders order_items services<br>PK customer_id PK order_id PK item_id PK service_id<br>name, phone FK customer_id FK order_id, service_id name, rate<br>users payments audit_logs<br>PK user_id PK payment_id PK log_id<br>name, email, role FK order_id FK user_id<br><!-- End of picture text -->

**Discussion / Description:** The ERD shows the proposed database entities and their relationships, including customers, users, services, laundry orders, order items, payments, and audit logs. The same ERD is presented as the complete official database diagram in Section 6; it is not a separate or conflicting design. 

#### **E. Use Case Diagram** 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 4 



<!-- Start of picture text -->
Customer LaundryHops Use Cases<br>Provides order details Sign in • Manage customers • Manage services<br>Create order • View order • Update status<br>Record payment • Check balance • View reports / audit logs<br>Staff / Admin<br>Uses system features<br><!-- End of picture text -->

**Discussion / Description:** Staff and administrators interact with the system to sign in, manage customer information, create and view orders, update order status, record payments, check balances, and view reports. Administrators additionally manage staff accounts, service rates, and audit information. Customers provide order information but do not use a separate customer portal in the initial scope. 

### **4.2 System Flow** 

1. User interacts with the LaundryHops frontend. 

2. The frontend sends a request to the backend API. 

3. The backend validates the submitted information and checks authorization. 

4. The backend invokes the appropriate PostgreSQL function or stored procedure. 

5. PostgreSQL executes the required database operations. 

6. Database triggers automatically execute when their defined events occur. 

7. PostgreSQL returns the result to the backend. 

8. The backend sends the response to the frontend. 

9. The user receives the result or notification. 

## **5. ADVANCED DATABASE DESIGN** 

This section identifies the PostgreSQL objects needed to support the actual LaundryHops business processes. The names and structures below are proposed and must be kept consistent with the final SQL implementation. 

### **5.1 Database Tables** 

|**Table Name**|**Description**|**Purpose**|
|---|---|---|
|users|Stores user and staff account information.|Authentication, roles, and user management.|
|customers|Stores customer contact details.|Customer registration and order ownership.|
|services|Stores laundry service names and rates.|Service selection and charge calculation.|
|laundry_orders|Stores order header, customer, date, status, and total.|Main laundry order records.|
|order_items|Stores services and quantities included in each order.|Order details and item-level computation.|
|payments|Stores payments recorded against orders.|Payment history and balance calculation.|
|audit_logs|Records selected database activities and changes.|Audit trail and activity monitoring.|



### **5.2 Database Structure** 

|**Field Name**|**Data Type**|**Constraint**|**Description**|
|---|---|---|---|
|users.user_id|BIGSERIAL|PRIMARY KEY|Unique user identifier.|
|users.email|VARCHAR(150)|NOT NULL, UNIQUE|User login email.|
|users.password_hash|TEXT|NOT NULL|Secure password hash; never plain-text password.|
|users.role|VARCHAR(20)|NOT NULL, CHECK|ADMIN or STAFF role.|
|customers.customer_id|BIGSERIAL|PRIMARY KEY|Unique customer identifier.|
|customers.full_name|VARCHAR(120)|NOT NULL|Customer name.|



ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 5 

|**Field Name**|**Data Type**|**Constraint**|**Description**|
|---|---|---|---|
|customers.phone|VARCHAR(30)|NOT NULL|Customer contact number.|
|services.service_id|BIGSERIAL|PRIMARY KEY|Unique service identifier.|
|services.rate|NUMERIC(10,2)|NOT NULL, CHECK rate >= 0|Price per configured pricing unit.|
|laundry_orders.order_id|BIGSERIAL|PRIMARY KEY|Unique laundry order identifier.|
|laundry_orders.customer_id|BIGINT|FK, NOT NULL|References customers.customer_id.|
|laundry_orders.status|VARCHAR(30)|CHECK|Allowed order-progress status.|
|laundry_orders.total_amount|NUMERIC(10,2)|CHECK total_amount >= 0|Computed order total.|
|order_items.order_id|BIGINT|FK, NOT NULL|References laundry_orders.order_id.|
|order_items.service_id|BIGINT|FK, NOT NULL|References services.service_id.|
|order_items.quantity|NUMERIC(10,2)|CHECK quantity > 0|Quantity or weight for the service.|
|order_items.subtotal|NUMERIC(10,2)|CHECK subtotal >= 0|Quantity multiplied by unit rate.|
|payments.amount|NUMERIC(10,2)|CHECK amount > 0|Amount received for an order.|
|audit_logs.old_values / new_values|JSONB|NULL allowed|Before-and-after values where applicable.|
|created_at / updated_at|TIMESTAMPTZ|DEFAULT / trigger|Record creation and last-update timestamps.|



### **5.3 User-Defined Functions** 

|**Function Name**|**Parameters**|**Return Type**|**Purpose**|
|---|---|---|---|
|fn_calculate_order_total|p_order_id BIGINT|NUMERIC|Calculates the total from an order's item subtotals.|
|fn_get_order_balance|p_order_id BIGINT|NUMERIC|Returns total amount less recorded payments.|
|fn_validate_payment|p_order_id BIGINT, p_amount NUMERIC|BOOLEAN|Checks that an order exists and payment details are<br>valid.|
|fn_get_order_status|p_order_id BIGINT|VARCHAR|Retrieves the current status of an order.|
|fn_get_order_summary|p_start DATE, p_end DATE|TABLE|Returns order counts and totals for a date range.|



**Discussion:** The functions perform reusable computations and retrieval operations. fn_calculate_order_total adds the item subtotals for a specified order. fn_get_order_balance subtracts payments received from the order total. fn_validate_payment checks whether the order exists and the amount is valid. fn_get_order_status retrieves the current progress. fn_get_order_summary returns summarized order information for a selected date range. The backend API will invoke these functions for order details, payment validation, balance display, and reports. 

### **5.4 Stored Procedures** 

|**Procedure Name**|**Parameters**|**Purpose**|
|---|---|---|
|sp_create_laundry_order|Customer ID, staff ID, order-item details|Creates an order and its related items as one operation.|
|sp_update_order_status|Order ID, new status, staff ID|Validates and updates order progress.|
|sp_record_payment|Order ID, amount, method, staff ID|Validates and records a payment.|
|sp_update_service_rate|Service ID, new rate, admin ID|Updates a service rate with authorization.|
|sp_soft_delete_customer|Customer ID, admin ID|Deactivates a customer while preserving order history.|



**Discussion:** The procedures manage multi-step business processes. Creating an order inserts the order header and its item rows. Updating order status checks the requested status before saving it. Recording a payment validates the amount and stores the payment. Updating service rates is restricted to authorized administrators. Deactivating a customer preserves historical orders. The related API endpoints will execute these procedures, and operations involving multiple changes will use transaction management. 

### **5.5 Database Triggers** 

|**Trigger Name**|**Trigger Event**|**Trigger Timing**|**Purpose**|
|---|---|---|---|
|trg_users_audit|INSERT / UPDATE on users|AFTER|Records selected user-account changes.|
|trg_orders_audit|INSERT / UPDATE on laundry_orders|AFTER|Records order creation and status changes.|
|trg_payments_audit|INSERT on payments|AFTER|Records new payment entries.|
|trg_update_timestamp|UPDATE on selected tables|BEFORE|Automatically updates updated_at.|



ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 6 

|**Trigger Name**|**Trigger Event**|**Trigger Timing**|**Purpose**|
|---|---|---|---|
|trg_validate_order_item|INSERT / UPDATE on order_items|BEFORE|Checks positive quantity and valid related<br>records.|



**Discussion:** A trigger is a database object that automatically fires when a specified event occurs on a table. A trigger function is the PL/pgSQL function executed by the trigger. The audit triggers write selected changes to audit_logs after an INSERT or UPDATE. The timestamp trigger updates the modification time before an UPDATE. The order-item trigger checks the item values before saving. These triggers automate database tasks and help maintain data integrity. 

### **5.6 Database Views** 

|**View Name**|**Purpose**|
|---|---|
|vw_active_customers|Displays active customers available for new orders.|
|vw_order_details|Combines order, customer, and order-item information.|
|vw_order_payment_balance|Shows order totals, payments received, and remaining balances.|
|vw_daily_laundry_summary|Summarizes daily order counts and total amounts.|
|vw_user_activity|Displays selected audit activity by user.|



**Discussion:** Views organize information from one or more database tables into reusable result sets. They simplify retrieval for the frontend and reports. For example, vw_order_payment_balance provides a consistent display of each order's total, amount paid, and remaining balance. Access to views containing customer or staff information will be limited according to user permissions. 

### **5.7 Transaction Management** 

LaundryHops will use BEGIN, COMMIT, and ROLLBACK for operations that involve multiple related database changes. For example, creating an order may require inserting the order header and several order items. If one item is invalid or cannot be saved, the transaction must roll back so that an incomplete order is not stored. Recording a payment will also validate the order and amount before committing the payment record. The backend will handle database errors and return an appropriate response without exposing internal database details. 

### **5.8 Audit Trail and Database Logging** 

The audit_logs table will record selected user activities and INSERT or UPDATE operations. Each audit record may include the responsible user, table name, action, record identifier, previous values, updated values, and transaction timestamp. PostgreSQL triggers will create audit records automatically for selected tables. Sensitive authentication information, including password hashes, will not be copied into audit records. Access to audit logs will be restricted to authorized administrators. 

### **5.9 Advanced Database Implementation Summary** 

|**Database Component**|**Minimum Required Quantity**|**LaundryHops Proposal**|
|---|---|---|
|Tables|Based on system requirements|7 core relational tables.|
|User-Defined Functions|5|5 functions for computation, validation, retrieval, and reporting.|
|Stored Procedures|5|5 procedures for multi-step laundry operations.|
|Triggers|5|5 triggers for validation, timestamps, and audit logging.|
|Views|5|5 views for customer, order, payment, daily, and activity information.|
|Audit Trail|At least 1 implementation|audit_logs table with trigger-based activity recording.|



The proposal follows the stricter object counts listed in Section 5.9 of the guideline. Each database object must have a meaningful purpose and must be implemented and tested; creating objects only to meet a count is not sufficient. 

## **6. ERD (ENTITY RELATIONSHIP DIAGRAM)** 

Required Output: Complete and Final Entity Relationship Diagram (ERD) 

### **6.1 ERD Diagram** 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 7 



<!-- Start of picture text -->
customers laundry_orders order_items services<br>PK customer_id PK order_id PK item_id PK service_id<br>name, phone FK customer_id FK order_id, service_id name, rate<br>users payments audit_logs<br>PK user_id PK payment_id PK log_id<br>name, email, role FK order_id FK user_id<br><!-- End of picture text -->

The ERD above is the official proposed database diagram for LaundryHops. The final diagram will include all implemented attributes, primary keys, foreign keys, and cardinalities. The ERD shown in Section 4.1(D) refers to this same diagram. 

### **6.2 ERD Discussion and Description** 

**Entities and their purposes:** users stores staff accounts and roles; customers stores customer contact details; services stores laundry service names and rates; laundry_orders stores each order; order_items stores the service and quantity details belonging to an order; payments stores payment entries; and audit_logs stores selected database activity. 

**Attributes and data types:** Identifiers use BIGSERIAL or BIGINT. Names and labels use VARCHAR or TEXT. Monetary values and quantities use NUMERIC to avoid floating-point rounding. Date and time fields use TIMESTAMPTZ. Audit snapshots may use JSONB. 

**Primary keys and foreign keys:** Each entity has a primary key. laundry_orders.customer_id references customers.customer_id, and laundry_orders.created_by references users.user_id. order_items.order_id references laundry_orders.order_id, while order_items.service_id references services.service_id. payments.order_id references laundry_orders.order_id, and payments.received_by references users.user_id. audit_logs.user_id references users.user_id. 

**Relationships and cardinalities:** One customer can have many laundry orders (1:M). One order can have many order items (1:M) and many payment records (1:M). One service can appear in many order items (1:M). One user can create many orders and receive many payments (1:M). One user can also be associated with many audit records (1:M). 

**Referential integrity and constraints:** Primary keys uniquely identify records. Foreign keys prevent records from referencing missing parent records. NOT NULL ensures required values are supplied; UNIQUE prevents duplicate email addresses; CHECK constraints restrict invalid roles, negative rates, non-positive quantities, and invalid payment amounts. Historical order and payment data should be preserved; soft deletion is preferred for customers and users. 

**Database normalization:** Customer, service, order, order-item, and payment data are stored in separate related tables to reduce repeated information. order_items is the associative detail table that connects orders and services. The unit rate applied to an order item is stored with the item so that a later service-rate change does not alter the historical order calculation. 

**Relationship to advanced database operations:** The structure supports functions for totals and balances, procedures for order and payment operations, triggers for timestamps and audit records, views for reporting, transactions for multi-step operations, and audit trails for monitoring changes. 

### **6.3 ERD and PostgreSQL Implementation Consistency** 

The ERD must match the actual PostgreSQL database. Table names, attributes, data types, primary keys, foreign keys, constraints, and relationship cardinalities must be consistent. If the team changes the database structure during implementation, the ERD and proposal documentation must also be updated. Junction or associative tables must be shown wherever they are needed. 

## **7. SYSTEM MODULES** 

|**Module Name**|**Description**|**Database Integration**|
|---|---|---|
|Authentication|Handles user login, logout, and access management.|users table and authentication queries.|
|Customer Management|Registers, views, updates, and deactivates customer records.|customers table, procedures, and audit triggers.|
|Service Management|Maintains laundry service names, pricing units, and rates.|services table and service-rate procedure.|
|Laundry Order Management|Creates orders, records order items, and calculates charges.|laundry_orders, order_items, total function, and<br>create-order procedure.|
|Order Status Tracking|Updates and displays the current laundry progress.|laundry_orders, status procedure, and audit trigger.|
|Payment Management|Records payments and displays outstanding balances.|payments table, payment procedure, and balance<br>function/view.|



ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 8 

|**Module Name**|**Description**|**Database Integration**|
|---|---|---|
|Reporting|Generates daily order and payment summaries.|Functions and reporting views.|
|Audit Monitoring|Tracks selected database and user activities.|Triggers, audit_logs table, and activity view.|



## **8. API DESIGN AND POSTGRESQL INTEGRATION** 

### **8.1 API Endpoints** 

|**Endpoint**|**Method**|**Description**|**PostgreSQL Integration**|
|---|---|---|---|
|/api/auth/login|POST|Authenticate user.|users query / authentication logic|
|/api/customers|GET|Retrieve customers.|vw_active_customers|
|/api/customers|POST|Register customer.|INSERT + audit trigger|
|/api/customers/:id|GET|Retrieve specific customer.|SELECT|
|/api/customers/:id|PUT|Update customer.|UPDATE + audit trigger|
|/api/customers/:id|DELETE|Soft-delete customer.|sp_soft_delete_customer|
|/api/services|GET|Retrieve available services.|services table / SELECT|
|/api/orders|POST|Create laundry order.|sp_create_laundry_order|
|/api/orders|GET|Retrieve/filter orders.|vw_order_details|
|/api/orders/:id|GET|Retrieve order details.|fn_get_order_status / SELECT|
|/api/orders/:id/status|PATCH|Update order status.|sp_update_order_status|
|/api/orders/:id/balance|GET|Retrieve order balance.|fn_get_order_balance / balance view|
|/api/orders/:id/payments|POST|Record payment.|sp_record_payment|
|/api/reports/daily|GET|Retrieve daily summary.|vw_daily_laundry_summary|
|/api/audit-logs|GET|Retrieve audit records.|vw_user_activity|



The proposed API includes more than the required ten endpoints. Each endpoint will validate its input, check authorization, call the appropriate PostgreSQL object, and return a structured response. 

### **8.2 Sample API Request and Response** 

#### **Example 1 — Create laundry order** 

HTTP Method: POST Endpoint: /api/orders Request body: `{ "customer_id": 12, "items": [{"service_id": 2, "quantity": 4}], "notes": "Regular wash" }` Backend processing: validates the customer, service, quantity, and staff authorization, then invokes sp_create_laundry_order within a transaction. 

Expected response: HTTP 201 Created with the new order ID and calculated total. 

Possible error response: HTTP 400 for invalid input, HTTP 404 for an unknown customer or service, or HTTP 500 for an unexpected database failure. 

#### **Example 2 — Update order status** 

HTTP Method: PATCH Endpoint: /api/orders/100/status Request body: `{ "status": "WASHING" }` 

Backend processing: checks that the order exists and the requested status is allowed, then invokes sp_update_order_status. Expected response: HTTP 200 OK with the updated order status. 

Possible error response: HTTP 400 for an unsupported status or transition, or HTTP 404 if the order does not exist. 

#### **Example 3 — Record payment** 

HTTP Method: POST Endpoint: /api/orders/100/payments Request body: `{ "amount": 150.00, "payment_method": "CASH" }` Backend processing: validates the payment amount and order balance, then invokes sp_record_payment within a transaction. Expected response: HTTP 201 Created with the payment details and updated balance. Possible error response: HTTP 400 for an invalid amount or disallowed overpayment, or HTTP 404 for an unknown order. 

The IDs and values in these examples are illustrative. Actual request and response screenshots will be captured from the working application during testing. 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 9 

### **8.3 API and Database Integration Discussion** 

The Node.js/Express backend receives frontend requests, validates required fields, verifies user permissions, and uses parameterized database calls. It invokes PL/pgSQL functions for calculations and retrieval and stored procedures for multi-step operations. PostgreSQL results are converted into structured API responses. Validation errors, missing records, and database exceptions are handled centrally and translated into suitable HTTP status codes. Internal database credentials and stack traces will not be exposed. 

### **8.4 Postman API Testing** 

The QA tester will use Postman to test GET, POST, PUT, PATCH, and DELETE (soft delete) requests. Testing will include successful requests, missing or invalid fields, unknown IDs, duplicate records, invalid status transitions, and transaction failures. Tests will also verify endpoints that invoke PostgreSQL functions and stored procedures. Screenshots of actual successful and unsuccessful requests and responses must be added after the system is implemented; this proposal does not claim that testing has already been completed. 

## **9. USER INTERFACE (UI)** 

### **9.1 System Screens / Pages** 

|**Page**|**Description**|
|---|---|
|Login|Allows authorized users to authenticate.|
|Dashboard|Displays an overview of orders, status counts, payments, and balances.|
|Customers|Registers, searches, edits, and deactivates customer records.|
|Services|Displays laundry services and allows authorized administrators to maintain rates.|
|Create Order|Selects a customer and services, enters quantities, and saves an order.|
|Order Details / Tracking|Displays order items, total amount, current status, and order history.|
|Payments|Records customer payments and displays the remaining balance.|
|Reports|Displays daily order and payment summaries.|
|Audit Monitoring|Displays selected database activities for authorized administrators.|



### **9.2 GUI Design / Wireframes** 

The team will prepare wireframes or mockups for the login page, dashboard, customer management page, service page, order form, order details page, payment form, and reports page. The interface will use clear labels, readable tables, visible order statuses, and validation messages. Screenshots or mockups created using Figma, Canva, or another suitable design tool will be inserted in the final documentation. These UI materials are not counted as additional system diagrams. 

### **9.3 Frontend and Backend Integration** 

The frontend will communicate with the Express backend through RESTful API requests, using JavaScript fetch and JSON data where appropriate. The backend will validate each request and invoke the required PostgreSQL query, function, or stored procedure. The API response will be returned to the frontend, which will display updated customer records, orders, status, payment balances, reports, or clear error messages. 

## **10. IMPLEMENTATION PLAN (CALENDAR OF ACTIVITIES AND GANTT CHART)** 

|**Date**|**Activities**|
|---|---|
|November 16–20|System Conceptualization and Proposal Development|
|November 21–25|Database Design and PostgreSQL Implementation|
|November 26–27|Backend API and Advanced Database Integration|
|November 28–29|Frontend Development and System Integration|
|November 30–December 3|Testing, Debugging, and Documentation|
|December 4–6|Final System Preparation|
|December 7|Final System Presentation and Defense|



The schedule follows the dates provided in the project guideline. The team will adjust activities according to the instructor-approved timeline and actual progress. 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 10 

### **Gantt Chart** 

|**Activity**|**Nov 16–20**|**Nov 21–25**|**Nov 26–27**|**Nov 28–29**|**Nov 30–Dec 3**|**Dec 4–6**|**Dec 7**|
|---|---|---|---|---|---|---|---|
|Concept & proposal|I|||||||
|Database design||I||||||
|Backend API|||I|||||
|Frontend / integration||||I||||
|Testing / documentation|||||I|||
|Final preparation||||||I||
|Presentation / defense|||||||I|



Milestones: proposal completion, database implementation, API integration, frontend completion, testing and documentation, final system preparation, and project defense. 

## **11. CONCLUSION** 

LaundryHops is proposed as a web-based information system that will improve how a laundry shop records customer details, manages laundry orders, tracks order progress, and records payments. By keeping these activities in one system, staff can retrieve order information more easily, update progress consistently, and check payment balances from a centralized database. 

PostgreSQL will provide relational data storage, constraints, and transaction support. PL/pgSQL functions will perform calculations and retrieval, stored procedures will manage multi-step order and payment operations, triggers will automate selected validations and audit logging, and views will organize information for reporting. Transaction management will help prevent incomplete operations and maintain data consistency. 

The expected outcome is a working prototype that allows authorized staff to record customer laundry orders, track order progress, and record payments in one place. Testing will check that order details are saved correctly, status updates work as intended, and payment balances are calculated accurately. The system is expected to reduce manual record searching, improve information organization, and support more reliable daily operations. 

## **12. MANDATORY PROJECT REQUIREMENTS** 

### **A. Database Requirements** 

- PostgreSQL relational database with tables and relationships. 

- Five proposed user-defined functions. 

- Five proposed stored procedures. 

- Five proposed database triggers. 

- Five proposed database views. 

- Transaction management using COMMIT and ROLLBACK. 

- Audit trail using audit_logs and database triggers. 

### **B. Backend and API Requirements** 

- Working RESTful API with at least 10 endpoints (15 are proposed). 

- Backend integrated with PostgreSQL. 

- API execution of PostgreSQL functions and stored procedures. 

- Proper handling of database errors and API responses. 

### **C. Frontend Requirements** 

- Working frontend interface for authorized users. 

- Frontend connected to the backend API. 

- Actual database operations demonstrated through the user interface. 

### **D. Documentation Requirements** 

- Complete system proposal. 

- Five required diagrams: System Architecture, Hierarchical IPO, DFD, ERD, and Use Case Diagram. 

- Brief discussion for each of the five diagrams. 

- Complete ERD consistent with the PostgreSQL database. 

- Documentation of functions, stored procedures, triggers, and views. 

- API endpoint documentation and consistent database/API/system design. 

### **E. Final Demonstration Requirements** 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 11 

- Live demonstration of the working system. 

- Demonstration of PostgreSQL functions and stored procedures. 

- Demonstration of automatic trigger execution. 

- Demonstration of transaction management and audit logging. 

- Demonstration of API requests and responses using Postman. 

- Demonstration of frontend, backend, and database integration. 

**Final Note:** The diagrams, database objects, endpoints, wireframes, and testing activities in this proposal describe the planned system. The team must implement them, verify that they work, and replace illustrative examples with actual screenshots and test evidence before final project submission. 

#### END OF SYSTEM PROPOSAL 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Page 12 

