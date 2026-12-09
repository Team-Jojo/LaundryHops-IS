ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

# **SYSTEM PROPOSAL** 

## **ADVANCED DATABASE SYSTEMS** 

_(PostgreSQL + PL/pgSQL + RESTful API + Frontend)_ 

**Proposal Submission: November 23–27, 2026** 

System Title: __________________________________________________________ 

Group Name: __________________________________________________________ 

#### **Project Members** 

|**No.**|**Name**|**Technical Role**|**Assigned Task**|
|---|---|---|---|
|1<br>2||||
|3||||
|4||||



Course/Subject: Advanced Database Systems 

Instructor: ______________________________________ 

Date Submitted: __________________________________ 

#### **Technical Roles for Programming/System Projects** 

- Project Manager / Team Leader – Oversees project development, assigns responsibilities, monitors progress, and ensures deadlines are met. 

- System Analyst – Gathers requirements, identifies business processes, and defines system functionalities. 

- UI/UX Designer / Frontend Developer – Designs and implements the user interface. 

- Backend Developer / API Developer – Develops backend logic, RESTful APIs, and PostgreSQL integration. 

- Database Designer / Administrator – Designs database structures, relationships, constraints, and database objects. 

- Database Programmer – Implements PostgreSQL functions, stored procedures, triggers, and views. 

- QA Tester / Debugger – Tests system functionality, database operations, API integration, and identifies errors. 

- **For four-member groups, technical roles may be combined. Each member must have clearly defined responsibilities and assigned tasks.** 

Advanced Database Systems – Final Project 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

### **2. INTRODUCTION** 

#### **2.1 Project Background** 

Discuss the following: 

- What problem does the proposed system aim to solve? 

- Who experiences or encounters this problem? 

- What are the weaknesses of the existing manual or computerized process? 

- How can an advanced database-driven system improve the existing process? 

- Why is PostgreSQL appropriate for the proposed solution? 

#### **2.2 Objectives** 

###### **General Objective** 

To develop a web-based information system integrated with PostgreSQL, utilizing advanced database programming techniques such as user-defined functions, stored procedures, database triggers, views, and transaction management to automate business processes and ensure data integrity. 

###### **Specific Objectives** 

- To design and implement a relational database using PostgreSQL. 

- To develop user-defined functions for database computations, validations, data retrieval, and processing. 

- To implement stored procedures for managing complex and multi-step database operations. 

- To develop database triggers for automatically executing operations during INSERT, UPDATE, and DELETE events, where appropriate. 

- To implement transaction management using COMMIT and ROLLBACK. 

- To create database views for organized data presentation and reporting. 

- To implement audit trails and database activity monitoring. 

- To develop RESTful APIs that communicate with PostgreSQL database objects. 

- To integrate the backend API with the frontend interface. 

- To demonstrate the functionality and reliability of the system through actual database and API testing. 

#### **2.3 Scope and Limitations** 

###### **Scope** 

- User authentication and access management. 

- Database-driven system functionalities. 

- PostgreSQL relational database. 

- User-defined functions, stored procedures, and database triggers. 

- Database views and reporting. 

- Transaction management. 

- Audit trail and logging. 

- RESTful API integration. 

- Frontend and backend integration. 

###### **Limitations** 

- No separate mobile application unless approved. 

- No actual payment gateway unless required by the proposed system. 

- No external enterprise system integration unless included in the approved scope. 

- No advanced predictive analytics or machine learning unless specifically justified. 

Advanced Database Systems – Final Project 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

### **3. SYSTEM OVERVIEW** 

#### **3.1 System Description** 

Provide a comprehensive description of the proposed system. Explain: 

- What the system does and what problem it addresses. 

- How users interact with it. 

- How the backend communicates with PostgreSQL. 

- How functions, procedures, and triggers are utilized. 

- How the system processes, stores, retrieves, and monitors data. 

Include the general workflow from user input to database processing and output. 

#### **3.2 Target Users** 

|**User Type**|**Description**|
|---|---|
|Administrator|Manages system configurations, user accounts, and authorized<br>operations.|
|Regular User|Performs authorized transactions and accesses assigned<br>functionalities.|
|Staff / Personnel|Handles operational activities based on assigned responsibilities.|



Modify the user types according to the actual proposed system. 

#### **3.3 Technology Stack** 

|**Component**|**Technology Used**|
|---|---|
|Frontend|HTML/CSS/JavaScript or React|
|Backend|Node.js / Express.js / Next.js / PHP / Django|
|Database|PostgreSQL|
|Database Programming|PL/pgSQL|
|API Architecture|RESTful API|
|API Testing|Postman|
|IDE|Visual Studio Code|
|Diagram Tool|Mermaid.js / draw.io / Canva|
|Version Control|Git / GitHub|



### **4. SYSTEM ARCHITECTURE AND ANALYSIS & DESIGN** 

#### **4.1 Required System Diagrams** 

For this four-member final project, students are required to prepare ONLY FIVE (5) diagrams. Each diagram must have its own brief but clear discussion or description explaining what it represents, its main components, and how it relates to the proposed system. 

**The five required diagrams are: (1) System Architecture, (2) Hierarchical IPO Model, (3) Data Flow Diagram, (4) Entity Relationship Diagram, and (5) Use Case Diagram.** 

###### **A. System Architecture Diagram** 

Required Output: System Architecture Diagram 

Discussion / Description: Explain the overall architecture of the proposed system and the relationship between its major components. Discuss the frontend and user interaction, backend/API processing, PostgreSQL database, and integration between these components. Show how the backend communicates with PostgreSQL and invokes functions, stored procedures, and other database objects. 

###### **B. Hierarchical Input-Process-Output (IPO) Model** 

Required Output: Hierarchical IPO Diagram 

Advanced Database Systems – Final Project 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Discussion / Description: Explain the system's major inputs, processes, and outputs. Identify user-entered data and system parameters as inputs; backend validation, API execution, PostgreSQL functions, stored procedures, triggers, and transaction processing as processes; and processed information, transaction results, reports, and notifications as outputs. Show the breakdown of major system modules into smaller processes. 

###### **C. Data Flow Diagram (DFD)** 

Required Output: Context Diagram and Level 1 DFD (Level 2 only when necessary) 

Discussion / Description: Explain how information moves throughout the proposed system. Identify external entities, major processes, data stores and their corresponding PostgreSQL tables, and data flows between users, system processes, APIs, and database components. The DFD must be consistent with the proposed system workflow and database design. 

###### **D. Entity Relationship Diagram (ERD)** 

###### Required Output: ERD (one complete diagram) 

Discussion / Description: Briefly introduce the proposed database structure and explain the major entities and their general relationships. The complete ERD and its detailed discussion must be presented in Section 6. The same ERD should be used; do not create a second or conflicting ERD. 

###### **E. Use Case Diagram** 

###### Required Output: Use Case Diagram 

Discussion / Description: Explain the interaction between system actors and system functionalities. Identify the system actors, major use cases, relationships between actors and use cases, and the permissions or operations available to administrators and regular users. 

#### **4.2 System Flow** 

Explain the general system workflow: 

1. User interacts with the frontend. 

2. Frontend sends a request to the backend API. 

3. Backend validates the submitted information. 

4. Backend invokes the appropriate PostgreSQL function or stored procedure. 

5. PostgreSQL executes the required database operations. 

6. Database triggers automatically execute when their defined events occur. 

7. PostgreSQL returns the result to the backend. 

8. Backend sends the response to the frontend. 

9. User receives the result or notification. 

**GUI screenshots, mockups, or wireframes are required under Section 9, but they are not counted as additional system diagrams. Class/Object, Sequence, and Activity (Swimlane) diagrams are not required for this final project.** 

### **5. ADVANCED DATABASE DESIGN** 

This section is one of the most important components of the project. Students must identify the PostgreSQL database objects required by their proposed system. These objects must support actual system requirements and business processes. 

#### **5.1 Database Tables** 

|**Table Name**|**Description**|**Purpose**|
|---|---|---|
|users|Stores user information|Authentication and user management|
|audit_logs|Records database activities|Audit trail and monitoring|
|transactions|Stores system transactions|Transaction management|



Advanced Database Systems – Final Project 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Students must identify the actual tables needed by their proposed system. The examples above must be modified according to the system's requirements. 

#### **5.2 Database Structure** 

Provide the structure of the major database tables. 

|**Field Name**|**Data Type**|**Constraint**|**Description**|
|---|---|---|---|
|id|SERIAL / INTEGER|PRIMARY KEY|Unique record identifier|
|name|VARCHAR(100)|NOT NULL|Name of the record|
|created_at|TIMESTAMP|DEFAULT<br>CURRENT_TIMESTAMP|Record creation date|
|updated_at|TIMESTAMP||Last update date|
|deleted_at|TIMESTAMP|NULL|Soft deletion timestamp|



The sample structure must be modified based on the actual requirements of the system. 

#### **5.3 User-Defined Functions** 

Required Documentation: 

|**Function Name**|**Parameters**|**Return Type**|**Purpose**|
|---|---|---|---|
|fn_calculate_total|Quantity, Price|NUMERIC|Calculates transaction total|
|fn_get_active_records|None|TABLE / SETOF|Retrieves active records|
|fn_validate_transaction|Transaction ID|BOOLEAN|Validates a transaction|



Discussion: Explain how each function works, its parameters, return type, processing logic, and role in the proposed system. Identify where the backend API will invoke these functions. 

#### **5.4 Stored Procedures** 

Required Documentation: 

|**Procedure Name**|**Parameters**|**Purpose**|
|---|---|---|
|sp_process_transaction|Transaction details|Processes a transaction|
|sp_update_record_status|Record ID, Status|Updates record status|
|sp_generate_report|Date range|Generates report data|



Discussion: Explain the business processes handled by each stored procedure, including the sequence of database operations and how transactions are managed. Identify which API endpoints will execute the procedures. 

#### **5.5 Database Triggers** 

Required Documentation: 

|**Trigger Name**|**Trigger Event**|**Trigger Timing**|**Purpose**|
|---|---|---|---|
|trg_audit_insert|INSERT|AFTER|Records newly inserted data|
|trg_audit_update|UPDATE|AFTER|Records changes to existing<br>data|
|trg_update_timestamp|UPDATE|BEFORE|Automatically updates<br>modification timestamp|
|trg_validate_transaction|INSERT|BEFORE|Validates transaction data|



Discussion: Explain what event activates each trigger, whether it executes BEFORE or AFTER the database operation, which table it monitors, what action it performs, and how it maintains data integrity, automates processes, or records database activities. Also explain the difference between a trigger and the trigger function it executes. 

#### **5.6 Database Views** 

Required Documentation: 

|**View Name**|**Purpose**|
|---|---|
|vw_active_records|Displays active records|
|vw_transaction_summary|Summarizes transactions|
|vw_user_activity|Displays user activities|



Advanced Database Systems – Final Project 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

Discussion: Explain how views organize and present information from database tables and how they support reporting and information retrieval. 

#### **5.7 Transaction Management** 

Identify system operations that require transaction management. Discuss: 

- BEGIN, COMMIT, and ROLLBACK. 

- Transaction consistency. 

- Handling database errors. 

- Maintaining data integrity during multi-step operations. 

Provide at least one example of a business process where a failed operation should result in a rollback. 

#### **5.8 Audit Trail and Database Logging** 

Identify how the system records database activities. Discuss: 

- User activities. 

- INSERT, UPDATE, and DELETE operations. 

- Previous and updated values, where applicable. 

- Transaction timestamps. 

- Responsible users. 

- Automatic logging using database triggers. 

#### **5.9 Advanced Database Implementation Summary** 

Provide a summary of the PostgreSQL objects required by the proposed system. 

|**Database Component**|**Minimum Required Quantity**|**Purpose**|
|---|---|---|
|Tables|Based on system requirements|Data storage|
|User-Defined Functions|5|Computation, validation, retrieval, or<br>processing|
|Stored Procedures|5|Multi-stepbusinessprocesses|
|Triggers|5|Automated database operations|
|Views|5|Datapresentation and reporting|
|Audit Trail|At least 1 implementation|Activity monitoring|



**These are minimum project requirements. Students must provide meaningful implementations, not merely create database objects to satisfy the required count. Each object must have a clear purpose and must be relevant to the proposed system.** 

### **6. ERD (ENTITY RELATIONSHIP DIAGRAM)** 

Required Output: Complete and Final Entity Relationship Diagram (ERD) 

Insert the complete ERD of the proposed PostgreSQL database. This is the official ERD documentation for the project. 

#### **6.1 ERD Diagram** 

Provide the complete ERD showing all database entities, their attributes, primary keys, foreign keys, and relationships. The diagram must clearly identify: 

- All major entities or tables required by the system. 

- Attributes or fields of each entity. 

- Primary keys (PK) and foreign keys (FK). 

- Relationships between entities. 

- Relationship cardinalities, such as One-to-One (1:1), One-to-Many (1:M), and Many-to-Many (M:N), where applicable. 

- Junction or associative tables used to implement Many-to-Many relationships. 

Advanced Database Systems – Final Project 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

#### **6.2 ERD Discussion and Description** 

Provide a clear explanation of the proposed database structure. Discuss: 

- Entities and their purposes – identify each entity and explain what information it stores. 

- Attributes and data types – explain the important fields and their PostgreSQL data types. 

- Primary keys and foreign keys – explain how records are uniquely identified and related. 

- Relationships and cardinalities – explain the relationships among entities. 

- Referential integrity and constraints – explain how PK, FK, NOT NULL, UNIQUE, CHECK, and other appropriate constraints maintain data accuracy. 

- Database normalization – briefly explain how the structure minimizes unnecessary duplication and supports data consistency. 

- Relationship to advanced database operations – explain how the structure supports functions, procedures, triggers, views, transaction management, audit trail, and reporting. 

#### **6.3 ERD and PostgreSQL Implementation Consistency** 

- The ERD must correspond to the PostgreSQL database structure. 

- Tables, attributes, primary keys, and foreign keys must be properly represented. 

- Relationships and cardinalities must reflect the actual database design. 

- Junction tables must be included when necessary. 

- Database constraints must be consistent with the proposed structure. 

- Any changes made during implementation must be reflected in the final ERD. 

- **Section 4.1(D) refers to this same ERD as part of the five required diagrams. Section 6 contains the complete diagram and its detailed explanation. Do not submit two separate or conflicting ERDs.** 

### **7. SYSTEM MODULES** 

Identify the major modules of the proposed system. 

|**Module Name**|**Description**|**Database Integration**|
|---|---|---|
|Authentication|Handles user login and access<br>management|Functions / Tables|
|Management|Handles information management|Functions / Procedures|
|Transaction|Processes system transactions|Procedures / Triggers|
|Reporting|Generates reports and summaries|Functions / Views|
|Audit Monitoring|Tracks database activities|Triggers / Audit Tables|



Modify the modules according to the actual system. 

### **8. API DESIGN AND POSTGRESQL INTEGRATION** 

#### **8.1 API Endpoints** 

Students must document a minimum of 10 or more RESTful API endpoints. The endpoints must demonstrate how the backend communicates with PostgreSQL functions, stored procedures, and database operations. 

|**Endpoint**|**Method**|**Description**|**PostgreSQL Integration**|
|---|---|---|---|
|/api/users|GET|Retrieve users|Function / SELECT|
|/api/users|POST|Register user|Procedure / INSERT|
|/api/users/:id|GET|Retrieve specific user|Function|
|/api/users/:id|PUT|Update user|Procedure / UPDATE|
|/api/users/:id|DELETE|Soft delete user|Procedure / UPDATE+Trigger|
|/api/transactions|POST|Process transaction|Stored Procedure|
|/api/transactions/:id|GET|Retrieve transaction details|Function|
|/api/reports/summary|GET|Retrieve summary report|Function / View|
|/api/audit-logs|GET|Retrieve audit records|View / Function|
|/api/dashboard|GET|Retrieve dashboard information|Functions / Views|



These are examples. Students must customize their endpoints according to their system. 

Advanced Database Systems – Final Project 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

#### **8.2 Sample API Request and Response** 

Provide at least three representative API examples. For each example, include: 

- HTTP method and endpoint. 

- Request body or parameters. 

- Backend processing. 

- PostgreSQL function or procedure invoked. 

- Expected API response. 

- Possible error response. 

#### **8.3 API and Database Integration Discussion** 

Explain how the backend API invokes PostgreSQL functions and procedures. Discuss how the API handles database responses, exceptions, validation errors, and transaction failures. 

#### **8.4 Postman API Testing** 

Provide screenshots of actual API testing using Postman. Include: 

- GET, POST, PUT, and DELETE requests (Soft Delete). 

- Requests that invoke PostgreSQL functions. 

- Requests that invoke stored procedures. 

- Responses showing successful and unsuccessful operations. 

### **9. USER INTERFACE (UI)** 

#### **9.1 System Screens / Pages** 

|**Page**|**Description**|
|---|---|
|Login|User authentication|
|Dashboard|Displays system overview|
|Management|Manages system records|
|Transaction|Processes business transactions|
|Reports|Displays generated reports|
|Audit Monitoring|Displays recorded database activities|



#### **9.2 GUI Design / Wireframes** 

Provide screenshots, mockups, or wireframes of the proposed system. Students may use Figma, Canva, or other appropriate design tools. These are interface design materials and are not counted as additional required system diagrams. 

#### **9.3 Frontend and Backend Integration** 

Explain how the user interface communicates with the backend API and how the API invokes the PostgreSQL database objects. 

### **10. IMPLEMENTATION PLAN (CALENDAR OF ACTIVITIES AND GANTT CHART)** 

Provide the proposed schedule of project activities. 

|**Date**|**Activities**|
|---|---|
|November 16–20|System Conceptualization and Proposal Development|
|November 21–25|Database Design and PostgreSQL Implementation|
|November 26–27|Backend API and Advanced Database Integration|
|November 28–29|Frontend Development and System Integration|
|November 30–December 3|Testing, Debugging, and Documentation|
|December 4–6|Final System Preparation|
|December 7|Final System Presentation and Defense|



Advanced Database Systems – Final Project 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

The schedule should be adjusted according to the approved project timeline. Include a Gantt Chart illustrating the activities, duration, and project milestones. 

### **11. CONCLUSION** 

Explain the expected outcome and contribution of the proposed system. Discuss: 

- The problem the system intends to address. 

- How the proposed system improves existing processes. 

- How PostgreSQL advanced database programming supports the system. 

- How functions, stored procedures, and triggers improve automation and data management. 

- How the system ensures data integrity, consistency, and reliability. 

- The expected benefits to the target users. 

### **12. MANDATORY PROJECT REQUIREMENTS** 

All groups must comply with the following requirements. 

#### **A. Database Requirements** 

- Must use PostgreSQL. 

- Must implement appropriate relational database tables and relationships. 

- Must implement a minimum of 3 user-defined functions. 

- Must implement a minimum of 3 stored procedures. 

- Must implement a minimum of 3 database triggers. 

- Must implement a minimum of 2 database views. 

- Must demonstrate transaction management. 

- Must implement an audit trail or database activity logging. 

#### **B. Backend and API Requirements** 

- Must develop a working RESTful API. 

- Must have at least 10 API endpoints. 

- Must integrate the backend with PostgreSQL. 

- Must demonstrate API execution of PostgreSQL functions and stored procedures. 

- Must properly handle database errors and API responses. 

#### **C. Frontend Requirements** 

- Must have a working frontend interface. 

- Must connect the frontend to the backend API. 

- Must demonstrate actual database operations through the user interface. 

#### **D. Documentation Requirements** 

- Must submit a complete system proposal. 

- Must provide the five required diagrams: System Architecture, Hierarchical IPO, DFD, ERD, and Use Case Diagram. 

- Must provide a discussion or description for each of the five diagrams. 

- Must submit a complete ERD consistent with the actual PostgreSQL database. 

- Must document PostgreSQL functions, stored procedures, triggers, and views. 

- Must provide API endpoint documentation. 

- Must ensure that the database design, ERD, API documentation, and actual system implementation are consistent. 

Advanced Database Systems – Final Project 

ADVANCED DATABASE SYSTEMS | FINAL PROJECT PROPOSAL 

#### **E. Final Demonstration Requirements** 

- Must present a working system LIVE. 

- Must demonstrate PostgreSQL functions. 

- Must demonstrate stored procedures. 

- Must demonstrate automatic trigger execution. 

- Must demonstrate transaction management. 

- Must demonstrate audit logging. 

- Must demonstrate API requests and responses using Postman. 

- Must demonstrate frontend, backend, and database integration. 

##### **END OF SYSTEM PROPOSAL TEMPLATE** 

Advanced Database Systems – Final Project 

