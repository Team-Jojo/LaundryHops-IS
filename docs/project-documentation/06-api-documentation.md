# 06 — API Documentation (Summary)

## 1. API Overview

- **Base URL (local):** `http://localhost:5000/api`
- **Protocol:** HTTP (local development)
- **Format:** JSON request/response
- **Auth:** JWT Bearer token for protected endpoints

```http
Authorization: Bearer <jwt_token>
```

**Detailed endpoint contracts and examples:** see [`../api-reference.md`](../api-reference.md) and the Postman collection in [`../postman/`](../postman/).

## 2. Authentication & Authorization

### Public Endpoints
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/services`
- `GET /api/services/:id`

### Protected Endpoints (Logged-in User)
- `/api/auth/me`
- `/api/bookings/*` (most endpoints; ownership rules apply)

### Admin-Only Endpoints
- Service create/update/delete
- Booking status updates (admin workflow)
- Admin dashboard/stats and admin booking list
- Users list
- Payments list/detail/mark-paid

## 3. Endpoint Summary

### 3.1 System
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/health` | Public | API health check |

### 3.2 Auth
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register customer account and return JWT |
| POST | `/auth/login` | Public | Login and return JWT |
| GET | `/auth/me` | Authenticated | Get current user profile |

### 3.3 Services
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/services` | Public | List services |
| GET | `/services/:id` | Public | Get service details |
| POST | `/services` | Admin | Create service |
| PUT | `/services/:id` | Admin | Update service |
| DELETE | `/services/:id` | Admin | Delete service (blocked if bookings exist) |

### 3.4 Bookings
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/bookings/slots?date=YYYY-MM-DD` | Authenticated | Get slot availability for a date |
| POST | `/bookings` | Authenticated | Create booking (creates unpaid payment) |
| GET | `/bookings` | Authenticated | List own bookings |
| GET | `/bookings/:id` | Owner/Admin | Get booking detail |
| PATCH | `/bookings/:id/cancel` | Owner | Cancel own booking (pending only) |
| PATCH | `/bookings/:id/status` | Admin | Advance/update booking status |

### 3.5 Admin / Users
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/admin/bookings` | Admin | List all bookings (supports filters) |
| GET | `/admin/stats` | Admin | Dashboard statistics |
| GET | `/users` | Admin | List customers with booking counts |

### 3.6 Payments
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/payments` | Admin | List payments |
| GET | `/payments/:id` | Admin | Get payment/receipt detail |
| PATCH | `/payments/:id` | Admin | Mark payment as paid |

## 4. Common Response Patterns

The API uses JSON responses. Based on the implemented controllers and docs:

- **Success responses** typically return the resource or an object with a message and resource (e.g., booking/payment/service).
- **Validation/business rule errors** return an error message and appropriate status code.
- **Auth errors** return `401` (missing/invalid token) or `403` (insufficient role/ownership).

Common status codes used:

| Code | Meaning | Typical Use |
|---|---|---|
| 200 | OK | Successful read/update |
| 201 | Created | Successful registration/creation |
| 400 | Bad Request | Validation error, invalid transition/date/slot |
| 401 | Unauthorized | Missing/invalid/expired token |
| 403 | Forbidden | Not admin / not booking owner |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate email/name, slot full, invalid state conflict, double payment, delete blocked |

## 5. Key API Business Rules (Enforced Server-Side)

- **Slot capacity:** max 5 non-cancelled bookings per date + slot.
- **Date validation:** past delivery dates are rejected.
- **Booking total:** computed as `service.price * quantity`.
- **Status machine:** only allowed next-step transitions are accepted.
- **Cancellation rules:**
  - Customer: only own booking, only when `pending`
  - Admin: can cancel `pending` or `confirmed` via status endpoint
- **Payment rules:**
  - one payment per booking
  - cash only
  - mark paid only when booking is `ready`, `delivered`, or `claimed`

## 6. Sample Request (Create Booking)

```http
POST /api/bookings
Authorization: Bearer <customer_token>
Content-Type: application/json

{
  "service_id": 1,
  "quantity": 3,
  "delivery_date": "2026-12-15",
  "time_slot": "09:00-11:00",
  "notes": "Handle with care"
}
```

## 7. Sample Request (Mark Payment Paid)

```http
PATCH /api/payments/12
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "status": "paid"
}
```

## 8. API Testing Assets

- **Postman collection:** `docs/postman/LaundryHops.postman_collection.json`
- **Postman environment:** `docs/postman/LaundryHops.postman_environment.json`
- **Automated smoke test:** `backend/scripts/smoke-test.js` (`npm run smoke-test` in `backend/`)

For complete request/response examples, edge cases, and error catalog, use the detailed [API Reference](../api-reference.md).
