# 05 — Database Design

## 1. Database Overview

- **Database:** PostgreSQL
- **ORM:** Sequelize
- **Schema management:** Sequelize migrations (`backend/migrations`)
- **Seed data:** Sequelize seeders (`backend/seeders`)

The system uses four core tables:
- `users`
- `services`
- `bookings`
- `payments`

## 2. Entity Relationship Summary

```text
USERS (1) ----< (N) BOOKINGS (1) ---- (1) PAYMENTS
SERVICES (1) --< (N) BOOKINGS
```

- A **user** can have many **bookings**.
- A **service** can be used in many **bookings**.
- A **booking** has exactly one **payment** record.

> Full ERD diagram and detailed dictionary: [`../database/erd.md`](../database/erd.md)

## 3. Table Summary

### 3.1 `users`

Stores customer and admin accounts.

| Column | Type | Notes |
|---|---|---|
| `id` | SERIAL (PK) | Unique user ID |
| `full_name` | VARCHAR(100) | Required |
| `email` | VARCHAR(255) | Required, unique |
| `password_hash` | VARCHAR(255) | Bcrypt hash (never exposed) |
| `phone` | VARCHAR(20) | Optional |
| `address` | TEXT | Optional |
| `role` | ENUM(`customer`,`admin`) | Default `customer` |
| `created_at`, `updated_at` | TIMESTAMP | Audit fields |

### 3.2 `services`

Stores laundry service catalog entries.

| Column | Type | Notes |
|---|---|---|
| `id` | SERIAL (PK) | Unique service ID |
| `name` | VARCHAR(100) | Required, unique |
| `description` | TEXT | Optional |
| `price` | DECIMAL(10,2) | Required, >= 0 |
| `unit` | ENUM(`per_kg`,`per_item`,`fixed`) | Pricing unit |
| `is_available` | BOOLEAN | Default `true` |
| `created_at`, `updated_at` | TIMESTAMP | Audit fields |

### 3.3 `bookings`

Stores customer booking transactions and order status.

| Column | Type | Notes |
|---|---|---|
| `id` | SERIAL (PK) | Unique booking ID |
| `user_id` | INTEGER (FK) | References `users.id` |
| `service_id` | INTEGER (FK) | References `services.id` |
| `quantity` | DECIMAL(10,2) | Required, >= 0.5 |
| `delivery_date` | DATE | Required, not in past |
| `time_slot` | ENUM | `09:00-11:00`, `13:00-15:00`, `16:00-18:00` |
| `status` | ENUM | Booking workflow state |
| `total_amount` | DECIMAL(10,2) | `price × quantity` |
| `notes` | TEXT | Optional customer notes |
| `created_at`, `updated_at` | TIMESTAMP | Audit fields |

### 3.4 `payments`

Stores cash payment records for bookings.

| Column | Type | Notes |
|---|---|---|
| `id` | SERIAL (PK) | Unique payment ID |
| `booking_id` | INTEGER (FK, UNIQUE) | One payment per booking |
| `amount` | DECIMAL(10,2) | Required, >= 0 |
| `method` | ENUM(`cash`) | Cash only |
| `status` | ENUM(`unpaid`,`paid`) | Default `unpaid` |
| `paid_at` | TIMESTAMP | Nullable; set when paid |
| `created_at`, `updated_at` | TIMESTAMP | Audit fields |

## 4. Relationships & Referential Integrity

| Relationship | Cardinality | On Delete | Notes |
|---|---|---|---|
| `users` → `bookings` | 1 : N | CASCADE | Deleting a user cascades bookings (schema-level) |
| `services` → `bookings` | 1 : N | RESTRICT | Prevents deleting services with booking history |
| `bookings` → `payments` | 1 : 1 | CASCADE | Payment row is removed when booking is deleted/cancelled flow removes it |

## 5. Constraints & Indexes (Operational)

- Unique constraints:
  - `users.email`
  - `services.name`
  - `payments.booking_id` (one payment per booking)
- Booking indexes (per ERD/migrations):
  - `bookings(delivery_date, time_slot)` for slot availability queries
  - `bookings(status)` for status filtering
  - `payments(status)` for payment summaries/revenue filtering

## 6. Booking & Payment Data Rules

### 6.1 Booking Rules
- `delivery_date` must not be in the past.
- `time_slot` must be one of the supported slots.
- Slot capacity is limited to 5 active (non-cancelled) bookings per date+slot.
- `total_amount` is computed by the backend from service price and quantity.
- Status transitions follow the defined step-by-step workflow.

### 6.2 Payment Rules
- A payment record is created when a booking is created (default `unpaid`, method `cash`).
- Payment can only be marked `paid` when booking status is `ready`, `delivered`, or `claimed`.
- Marking an already paid record as paid is rejected (conflict).
- Cancelled booking flow removes associated payment record.

## 7. Seeded Reference Data

### 7.1 Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@laundryhops.com` | `admin123` |
| Customer | `juan@example.com` | `juan123` |

### 7.2 Demo Services

| Service | Price | Unit |
|---|---:|---|
| Wash & Fold | ₱60 | per kg |
| Wash & Iron | ₱90 | per kg |
| Dry Cleaning | ₱120 | per item |
| Comforters & Beddings | ₱150 | per item |
| Express Service | ₱100 | per kg |

## 8. Migration Files

| Migration | Purpose |
|---|---|
| `20261111000001-create-users.js` | Creates `users` table |
| `20261111000002-create-services.js` | Creates `services` table |
| `20261111000003-create-bookings.js` | Creates `bookings` table and indexes |
| `20261111000004-create-payments.js` | Creates `payments` table and index |
