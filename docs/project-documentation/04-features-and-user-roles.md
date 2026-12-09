# 04 — Features & User Roles

## 1. User Roles

| Role | Description | Primary Access |
|---|---|---|
| **Guest (Unauthenticated)** | Visitor who has not logged in | View catalog, register, login |
| **Customer** | Registered user who books laundry services | Book services, view own bookings, track status, cancel pending booking |
| **Admin** | Shop staff/manager account | Manage services, manage bookings/statuses, view dashboard, record payments, view customers |

## 2. Feature Summary

### 2.1 Public / Shared Features

- View service catalog (name, description, price, unit, availability)
- User registration and login
- JWT-based authenticated session
- Role-based page access (admin routes restricted)

### 2.2 Customer Features

- Browse available laundry services
- Book a service with:
  - quantity
  - delivery/drop-off date
  - time slot (`09:00-11:00`, `13:00-15:00`, `16:00-18:00`)
- View slot availability per date
- Receive booking confirmation details (booking ID, schedule, total amount)
- View "My Bookings" list
- Track booking status timeline/details
- Cancel own booking while status is `pending`
- View payment status (unpaid/paid) for own booking

### 2.3 Admin Features

- Dashboard overview with operational metrics:
  - total customers
  - total services
  - total bookings
  - total revenue (paid payments)
  - pending payments
  - today's bookings
  - bookings by status
- View all bookings with filters (status/date)
- Advance booking status step-by-step
- Cancel pending/confirmed bookings (admin status endpoint)
- Manage services (create, edit, disable/enable, delete when no booking history)
- View payments and mark eligible payments as paid (cash)
- View customer list with booking counts

## 3. Core User Flows

### 3.1 Customer Flow (Booking to Claim)

1. Customer registers or logs in.
2. Customer browses the service catalog.
3. Customer selects a service and chooses quantity, drop-off date, and time slot.
4. System validates slot availability and creates the booking (`pending`) with an unpaid cash payment record.
5. Customer tracks booking progress in "My Bookings" / tracking page.
6. Admin processes the order through the status workflow.
7. Once ready/delivered/claimed, admin records cash payment as paid.

### 3.2 Admin Flow (Operations)

1. Admin logs in.
2. Admin reviews dashboard and booking queue.
3. Admin confirms and advances bookings based on actual shop progress.
4. Admin manages service catalog (price/availability) as needed.
5. Admin records cash payment when order is claimable and payment is received.
6. Admin monitors pending payments and daily bookings.

## 4. Booking Status Workflow

### 4.1 Status Meanings

| Status | Meaning |
|---|---|
| `pending` | Booking submitted; awaiting admin confirmation |
| `confirmed` | Booking accepted; customer may drop off |
| `received` | Laundry received at the shop |
| `washing` | Laundry is being processed |
| `ready` | Laundry is ready for pickup/delivery |
| `delivered` | Laundry handed over to customer |
| `claimed` | Laundry claimed/picked up by customer |
| `cancelled` | Booking cancelled (no further processing) |

### 4.2 Allowed Transitions (Business Rule)

```text
pending   -> confirmed, cancelled
confirmed -> received, cancelled
received  -> washing
washing   -> ready
ready     -> delivered, claimed
delivered -> (final)
claimed   -> (final)
cancelled -> (final)
```

**Notes:**
- Customers can cancel only their own booking and only while `pending`.
- Admin can cancel `pending` or `confirmed` bookings through the status update endpoint.
- Invalid status jumps are rejected by the API.

## 5. Slot & Scheduling Rules

- Available slots are fixed to:
  - `09:00-11:00`
  - `13:00-15:00`
  - `16:00-18:00`
- Maximum capacity per slot per date: **5 bookings** (cancelled bookings do not consume capacity).
- Past delivery dates are rejected.
- Slot availability is checked before booking creation.

## 6. Payment Rules (Current Scope)

- Payment method: **Cash only**.
- One payment record per booking (created automatically when booking is created).
- Initial payment status: `unpaid`.
- Payment can be marked `paid` only when booking status is `ready`, `delivered`, or `claimed`.
- Cancelled bookings remove the unpaid payment record.

## 7. Role-Based Access Control (Summary)

| Action | Guest | Customer | Admin |
|---|---|---|---|
| View services | Yes | Yes | Yes |
| Register/Login | Yes | Yes | Yes |
| Create booking | No | Yes | Yes (if authenticated) |
| View own bookings | No | Yes | Yes |
| View all bookings / dashboard | No | No | Yes |
| Manage services | No | No | Yes |
| Update booking status | No | No | Yes |
| Mark payment paid | No | No | Yes |

*Note: Actual enforcement is implemented in backend middleware and controller checks; frontend also hides/routes based on role.*  
