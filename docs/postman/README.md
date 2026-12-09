# LaundryHops — Postman Integration

**Owner:** Cipreano Mellomida (QA) · **API contract:** [`../api-reference.md`](../api-reference.md)

This folder contains the executable Postman contract for the LaundryHops API:

| File | Purpose |
|---|---|
| [`LaundryHops.postman_collection.json`](LaundryHops.postman_collection.json) | **Import this file** — 30 requests with tests and collection variables |
| [`LaundryHops.postman_environment.json`](LaundryHops.postman_environment.json) | Optional `base_url` override only |
| [`run-collection.bat`](run-collection.bat) | One-click Newman run from Windows |

**Validated:** 2026-12-08 against `http://localhost:5000` — **30 requests, 56 assertions, 0 failures**.

---

## 1. Prerequisites

1. PostgreSQL is running and the database is migrated/seeded.
2. The backend is running:

   ```powershell
   cd backend
   npm run dev
   ```

3. Confirm the API is reachable: <http://localhost:5000/api/health>.
4. Demo accounts (created by the seeders):

   | Role | Email | Password |
   |---|---|---|
   | Admin | `admin@laundryhops.com` | `admin123` |
   | Customer | `juan@example.com` | `juan123` |

---

## 2. Import into Postman

1. Open Postman → **Import** → **Files**.
2. Select **only** `docs/postman/LaundryHops.postman_collection.json`.
3. The collection already defines `base_url = http://localhost:5000`, so an environment is optional.
4. Open the **LaundryHops API** collection → **Run**.
5. Click **Run LaundryHops API** and run requests **in collection order**.

Expected result: all requests green, with **30 requests** and **56 assertions** passing.

> To test another host, either edit the collection's `base_url` variable or import `LaundryHops.postman_environment.json` and change `base_url` there. Tokens and IDs are captured automatically as collection variables. Do not run folders out of order — the Admin and Payments folders depend on records created earlier.

---

## 3. Run with Newman (CLI)

From the repository root:

```powershell
npx --yes newman run docs/postman/LaundryHops.postman_collection.json --reporters cli
```

To override the host with the optional environment:

```powershell
npx --yes newman run docs/postman/LaundryHops.postman_collection.json `
  -e docs/postman/LaundryHops.postman_environment.json `
  --reporters cli
```

Or double-click [`run-collection.bat`](run-collection.bat). To run without the final pause (for CI), use:

```powershell
.\docs\postman\run-collection.bat --no-pause
```

Newman is fetched with `npx` on first use; Node.js 18+ is required.

---

## 4. Collection structure and coverage

| Folder | Requests | What it verifies |
|---|---:|---|
| Health | 1 | API is up and reports `ok` |
| Auth | 4 | Registration, customer/admin login, `/auth/me` |
| Services | 6 | Public list/detail, admin create/update/delete, customer blocked from admin writes |
| Bookings | 6 | Slots, create, list, detail, create-to-cancel, customer cancellation |
| Admin | 9 | Admin bookings list/filter, dashboard stats, customer list, full status flow |
| Payments | 4 | List, receipt, mark paid, double-pay rejection |
| **Total** | **30** | **56 assertions** |

Run order is intentional:

```text
Health → Auth → Services → Bookings → Admin → Payments
```

The status-flow requests in **Admin** move the test booking from `pending` through `delivered`; only then can **Payments** mark it paid.

---

## 5. Collection variables

The collection is self-contained. Its tests capture these values automatically:

| Variable | Source | Purpose |
|---|---|---|
| `base_url` | Collection default (`http://localhost:5000`) | API origin; requests append `/api/...` |
| `token` | Captured by register/customer login | Customer Authorization header |
| `admin_token` | Captured by admin login | Admin Authorization header |
| `service_id` | Captured by service list | Booking service |
| `created_service_id` | Captured by admin create service | Update/delete service |
| `booking_id` | Captured by create booking | Detail/status/payment flow |
| `cancel_booking_id` | Captured by create booking (to cancel) | Cancellation test |
| `payment_id` | Captured by booking detail | Payment receipt/mark-paid tests |
| `tomorrow` | Computed by pre-request scripts | Valid future delivery date |

To test another host, edit the collection's `base_url` variable (for example `https://api.example.com`) and keep the same paths. The optional environment can override it without editing the collection.

---

## 6. Repeated runs and database state

The collection creates real records:

- a test customer account,
- a temporary service (deleted by the same run),
- two bookings for tomorrow (one is cancelled).

Slot capacity is **5 bookings per date + slot**, so repeated runs will eventually return `409 Conflict` on the booking requests. Reset the database before a clean run:

```powershell
cd backend
npm run db:reset
```

Then restart the API and run the collection again.

---

## 7. Troubleshooting

| Symptom | Fix |
|---|---|
| `401 Invalid or expired token` | Rerun **Auth** before protected folders so collection variables are populated |
| `403 Admin access required` | An admin request is using `{{token}}` instead of `{{admin_token}}` |
| `409` on booking creation | Tomorrow's test slot is full; reset the DB or run on the next date |
| `ECONNREFUSED` / request errors | Backend is not running, or `base_url` points to the wrong host/port |
| Variables stay empty | The collection was run out of order; start again from **Health** |
| `npm`/`npx` not found | Install Node.js 18+ and reopen the terminal |
| Postman Cloud vs repository | The JSON files are the source of truth; re-import after pulling changes |

For the full endpoint contract, error catalog, and status rules, see [`../api-reference.md`](../api-reference.md).
