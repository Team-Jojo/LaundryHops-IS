# 03 — Setup & Deployment Guide

## 1. Prerequisites

| Tool | Recommended Version | Purpose |
|---|---|---|
| Node.js | 18+ (tested on v26.x) | Run backend and frontend |
| npm | 9+ (tested on 12.x) | Install dependencies and run scripts |
| PostgreSQL | 14+ | Application database |
| Git | Any recent version | Source control (optional for local run) |
| Postman | Optional | API manual/collection testing |

Default local ports used by the project:
- Backend API: `http://localhost:5000`
- Frontend app: `http://localhost:5173`
- PostgreSQL: `127.0.0.1:5432`

## 2. Environment Configuration

### 2.1 Backend (`backend/.env`)

Create from `backend/.env.example` and set values:

```ini
DB_NAME=laundryhops
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_HOST=127.0.0.1
DB_PORT=5432

PORT=5000
NODE_ENV=development
JWT_SECRET=change-this-to-a-long-random-string
JWT_EXPIRES_IN=1d
SQL_LOG=false
```

### 2.2 Frontend (`frontend/.env`)

```ini
VITE_API_URL=http://localhost:5000
```

> Use the backend base URL only (no `/api` suffix). The frontend API client appends `/api`.

## 3. Installation & Run (Local)

### Step 1 — Create Database

Create a PostgreSQL database named `laundryhops` (or let the script create it).

```sql
CREATE DATABASE laundryhops;
```

### Step 2 — Setup Backend

```bash
cd backend
npm install
copy .env.example .env      # Windows (or: cp .env.example .env)
# edit backend/.env

npm run db:create
npm run db:migrate
npm run db:seed
npm run dev
```

Backend health check:
- `GET http://localhost:5000/api/health`
- Expected response includes `{ "status": "ok", ... }`

### Step 3 — Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
copy .env.example .env      # Windows (or: cp .env.example .env)
npm run dev
```

Open the app:
- `http://localhost:5173`

## 4. Demo Accounts (Seeded)

| Role | Email | Password |
|---|---|---|
| Admin | `admin@laundryhops.com` | `admin123` |
| Customer | `juan@example.com` | `juan123` |

## 5. Useful Commands

### Backend

| Command | Purpose |
|---|---|
| `npm run dev` | Start API with nodemon |
| `npm start` | Start API without watch mode |
| `npm run db:create` | Create database |
| `npm run db:migrate` | Run migrations |
| `npm run db:seed` | Seed demo users/services |
| `npm run db:reset` | Drop, recreate, migrate, seed |
| `npm run smoke-test` | Run automated API smoke suite (30 assertions) |

### Frontend

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build production bundle |
| `npm run preview` | Preview production build |

## 6. Verification Checklist (After Setup)

- [ ] Backend starts without errors on port 5000
- [ ] `/api/health` returns `ok`
- [ ] Frontend loads on port 5173
- [ ] Admin and customer demo accounts can log in
- [ ] Services are visible in catalog
- [ ] Booking creation works for a future date/available slot

## 7. Troubleshooting

| Symptom | Likely Cause | Fix |
|---|---|---|
| `ECONNREFUSED 127.0.0.1:5432` | PostgreSQL not running / wrong port | Start PostgreSQL service; verify `DB_HOST`/`DB_PORT` |
| `password authentication failed for user "postgres"` | Wrong DB password | Update `DB_PASSWORD` in `backend/.env` |
| `database "laundryhops" does not exist` | DB not created | Run `npm run db:create && npm run db:migrate && npm run db:seed` |
| `relation "users" does not exist` | Migrations not run | Run `npm run db:migrate` |
| Frontend network/API errors | Wrong API URL or backend down | Check `VITE_API_URL=http://localhost:5000`; restart Vite and backend |
| Vite/esbuild binary error on npm 12 | npm 12 blocked install scripts | Run `node node_modules/esbuild/install.js` in `frontend/` then rerun `npm run dev` |
| `EADDRINUSE :5000` | Port already in use | Stop existing process or change `PORT` in backend `.env` |
| Login fails after reseed/reset | Old token / stale data | Log in again using seeded demo accounts |
| `Invalid or expired token` | JWT expired (1 day) | Log in again |

## 8. Deployment Notes (Current Project State)

- The project is currently configured and documented for **local deployment/demo**.
- No production hosting/CI-CD pipeline is included in the capstone scope.
- For a production deployment, the following should be added first: secure secret management, production DB config, HTTPS/CORS policy, logging/monitoring, and deployment scripts.
