# 08 — Team Roles & Responsibilities

## 1. Team Composition (Team Jojo)

| Member | Role | Primary Responsibility |
|---|---|---|
| **Christian Mark Baje** | Back End Developer | API, database schema/models, business rules, authentication |
| **Bon Barry Brioso** | Front End Developer | React UI, page flows, API integration, theme implementation |
| **Cipreano Mellomida** | QA Tester | Postman tests, smoke tests, manual QA cases, bug/regression tracking |
| **Regie Inding** | Project Manager | Planning, coordination, documentation, milestone tracking, demo prep |

## 2. Detailed Responsibility Breakdown

### 2.1 Christian Mark Baje — Back End Developer

**Main areas**
- Express server setup and route/controller implementation
- Sequelize models, migrations, seeders
- JWT authentication and role/ownership middleware
- Booking business rules (slots, capacity, status transitions)
- Payment recording rules and admin endpoints

**Key owned paths**
- `backend/src/` (except QA-owned smoke script)
- `backend/migrations/`
- `backend/seeders/`
- `backend/package.json`, `.sequelizerc`, `.env.example`

### 2.2 Bon Barry Brioso — Front End Developer

**Main areas**
- React app structure and routing
- Customer pages (catalog, booking, my bookings, tracking)
- Admin pages (dashboard, bookings, services, payments)
- Auth context and protected routes
- API integration and UI feedback (loading/errors/toasts)

**Key owned paths**
- `frontend/` (all files)

### 2.3 Cipreano Mellomida — QA Tester

**Main areas**
- API test collection and environment maintenance (Postman)
- Automated smoke test script
- Manual test case documentation
- Bug reporting template and regression checklist
- QA verification for phase sign-off

**Key owned paths**
- `docs/qa/`
- `docs/postman/`
- `backend/scripts/smoke-test.js`

### 2.4 Regie Inding — Project Manager / Documentation Lead

**Main areas**
- Project planning and scope control
- Team coordination and milestone monitoring
- Documentation (plan, README, ERD docs, demo script, reports)
- Consolidation of project documentation and submission readiness
- Risk/issue tracking and presentation/demo preparation

**Key owned paths**
- `Plan.md`
- `README.md`
- `TEAM_FILES.md`
- `docs/README.md`
- `docs/database/erd.md`
- `docs/milestones/`
- `docs/demo-walkthrough.md`
- `docs/project-documentation/` (this consolidated documentation set)

## 3. Collaboration & Ownership Rules

- The repository is organized by **area ownership** to avoid duplicate copies and merge drift.
- Team members should commit primarily within their assigned areas.
- Cross-area changes should be coordinated with the area owner (especially shared files like root README or backend scripts).

## 4. Git Workflow (Recommended)

```bash
git pull
# edit files in your assigned area
git add <your-area>
git commit -m "<area>: <what changed>"
git push
```

### Suggested Branches

| Member | Branch |
|---|---|
| Christian | `backend/christian` |
| Bon | `frontend/bon` |
| Cipreano | `qa/cipreano` |
| Regie | `docs/regie` |

## 5. Communication / Coordination (Project Operation)

Recommended team operating practice (for capstone execution):

1. **Plan first** - confirm scope and API contract before coding changes.
2. **Build by module** - backend endpoint first, then frontend integration, then QA validation.
3. **Test before sign-off** - run smoke/Postman/manual checks for the affected module.
4. **Document changes** - update README/API/docs when behavior changes.
5. **Demo readiness check** - verify seeded data, accounts, and end-to-end flow before defense.

## 6. RACI-Style Quick Reference (Simplified)

| Activity | Christian | Bon | Cipreano | Regie |
|---|---|---|---|---|
| API & DB implementation | **Responsible** | Consulted | Consulted | Informed |
| UI implementation | Consulted | **Responsible** | Consulted | Informed |
| Test planning & execution | Consulted | Consulted | **Responsible** | Informed |
| Bug fixing (backend/frontend) | **Responsible** (BE) | **Responsible** (FE) | Verifies | Informed |
| Documentation & milestone reporting | Consulted | Consulted | Consulted | **Responsible** |
| Demo script & presentation prep | Consulted | Consulted | Consulted | **Responsible** | 

**Legend:** Responsible = does the work, Consulted = gives input, Informed = updated on progress.
