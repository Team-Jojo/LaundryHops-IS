# 02 — System Architecture

## 1. Architecture Overview

LaundryHops uses a **client-server web architecture**:

- **Frontend (View layer):** React SPA that handles user interaction and calls the backend API.
- **Backend (Controller + Model layer):** Express REST API that applies business rules, authentication, and data access.
- **Database:** PostgreSQL stores users, services, bookings, and payments.
- **API Contract / Testing:** Postman collection + smoke test validate API behavior.

```text
[ React (Vite) SPA ]  -- HTTP/JSON (Axios) -->  [ Express REST API ]  -- Sequelize ORM -->  [ PostgreSQL ]
        |                                                  |
        |                                                  +-- JWT auth / role guards / business rules
        |
        +-- Customer & Admin pages (role-based UI)
```

## 2. Technology Stack

| Layer | Technology | Version / Notes |
|---|---|---|
| Frontend | React | 18.3.1 |
| Frontend build tool | Vite | 5.4.11 |
| Frontend routing | React Router DOM | 6.28.0 |
| HTTP client | Axios | 1.7.9 |
| Backend runtime | Node.js | v18+ (tested on v26.x) |
| Backend framework | Express | 4.21.2 |
| ORM | Sequelize | 6.37.5 |
| Database | PostgreSQL | 14+ |
| Auth | JSON Web Token (`jsonwebtoken`) | 9.0.2 |
| Password hashing | bcryptjs | 2.4.3 |
| API logging | morgan | 1.10.0 |
| Dev server | nodemon | 3.1.7 |
| API testing | Postman + Node smoke script | Collection + `backend/scripts/smoke-test.js` |

## 3. Project Structure

```text
LaundryHops-IS-main/
├── backend/
│   ├── src/
│   │   ├── config/           # Sequelize DB config
│   │   ├── controllers/      # Request handlers (auth, services, bookings, admin, payments)
│   │   ├── middleware/       # verifyToken, requireAdmin, errorHandler
│   │   ├── models/           # Sequelize models + associations
│   │   ├── routes/           # API route modules
│   │   ├── utils/            # Helpers
│   │   ├── constants.js      # Slots, capacity, status machine, payable statuses
│   │   └── server.js         # Express app entrypoint
│   ├── migrations/           # Database schema migrations
│   ├── seeders/              # Demo users and services
│   ├── scripts/              # smoke-test.js (QA-owned script)
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── context/          # AuthContext
│   │   ├── pages/            # Customer and admin pages
│   │   ├── services/         # Axios API client/endpoints
│   │   ├── constants.js      # UI status maps/formatting
│   │   ├── theme.css         # Solarized Dark theme tokens
│   │   └── App.jsx           # Route definitions/guards
│   └── .env.example
├── docs/
│   ├── project-documentation/ # Consolidated project docs (this folder)
│   ├── api-reference.md
│   ├── database/
│   ├── milestones/
│   ├── postman/
│   └── qa/
├── Plan.md
├── README.md
└── TEAM_FILES.md
```

## 4. Backend Design

### 4.1 Entry Point & Middleware

- `backend/src/server.js` initializes Express, CORS, JSON parsing, morgan logging, `/api` routes, 404 handler, and centralized error handler.
- API base path: `/api`
- Health check: `GET /api/health`

### 4.2 Route Modules

| Route Module | Base Path | Purpose |
|---|---|---|
| `authRoutes.js` | `/api/auth` | Register, login, current user profile |
| `serviceRoutes.js` | `/api/services` | Service catalog and admin service CRUD |
| `bookingRoutes.js` | `/api/bookings` | Slot availability, booking creation/list/detail/cancel/status |
| `adminRoutes.js` | `/api/admin` | Admin booking list and dashboard stats |
| `paymentRoutes.js` | `/api/payments` | Payment listing/receipt/mark-paid |
| `userRoutes.js` | `/api/users` | Admin customer list |

### 4.3 Controllers / Responsibilities

| Controller | Responsibility |
|---|---|
| `authController` | User registration/login, password verification, JWT issuance |
| `serviceController` | Service CRUD, validation, delete protection |
| `bookingController` | Slot availability, booking creation, ownership checks, status transitions |
| `adminController` | Admin booking filters, dashboard statistics, customer listing |
| `paymentController` | Payment list/detail and mark-as-paid rules |

### 4.4 Security Controls

- Passwords are hashed with `bcryptjs` (cost 10).
- JWT token required for protected endpoints (`Authorization: Bearer <token>`).
- `requireAdmin` enforces admin-only routes.
- Booking detail access is restricted to owner or admin.
- Password hash is excluded from serialized user responses.

## 5. Frontend Design

### 5.1 Routing (App.jsx)

| Route | Access | Page |
|---|---|---|
| `/` | Public | Service catalog |
| `/login` | Public | Login |
| `/register` | Public | Register |
| `/services/:id/book` | Authenticated customer/user | Booking form |
| `/my-bookings` | Authenticated | My bookings list |
| `/bookings/:id` | Authenticated (owner/admin) | Booking tracking/detail |
| `/admin` | Admin only | Admin dashboard |
| `/admin/bookings` | Admin only | Booking management |
| `/admin/services` | Admin only | Service management |
| `/admin/payments` | Admin only | Payment management |

### 5.2 UI/State Components

- `AuthContext` manages auth state/token and current user.
- `api.js` centralizes Axios calls and endpoint functions.
- Reusable components: `Navbar`, `ServiceCard`, `BookingCard`, `StatusBadge`, `Toast`.
- `theme.css` defines Solarized Dark tokens and visual styling.

## 6. Key Design Decisions

- **REST + JSON:** simple, testable contract for Postman and frontend integration.
- **Server-side rule enforcement:** slot capacity, status transitions, and payment eligibility are validated in backend (not only UI).
- **Single payment per booking:** enforces simple cash workflow and prevents duplicate settlement records.
- **Step-by-step status machine:** prevents invalid operational jumps (e.g., pending to ready).
- **Local-first deployment:** reduces capstone demo complexity and environment dependencies.

## 7. External/Internal Integrations

- **Internal integration:** React frontend ↔ Express API via Axios.
- **Database integration:** Sequelize ORM ↔ PostgreSQL.
- **Testing integration:** Postman collection and Node smoke script against running local API.
- **No external third-party business APIs** (no payment gateway, SMS provider, or cloud service) in the current scope.
