# LaundryHops Final Submission Checklist

Use this checklist against `docs/Team_Jojo_proposal_corrected.md`.

## A. Proposal and document

- [ ] Replace the blank instructor name
- [ ] Confirm final submission date
- [ ] Confirm all member names and roles
- [ ] Export and insert architecture diagram
- [ ] Export and insert hierarchical IPO diagram
- [ ] Export and insert context DFD
- [ ] Export and insert Level 1 DFD
- [ ] Export and insert ERD
- [ ] Export and insert use-case diagram
- [ ] Ensure Mermaid source and final PDF images describe the same system
- [ ] Remove every `[TEAM INPUT REQUIRED]` placeholder

## B. Database

- [ ] Verify all six tables exist after a clean migration
- [ ] Verify all five functions exist
- [ ] Verify all five procedures exist
- [ ] Verify all five triggers exist
- [ ] Verify all five views exist
- [ ] Verify check constraints
- [ ] Verify status transitions
- [ ] Verify slot lock and slot capacity
- [ ] Verify `INSERT`, `UPDATE`, and `DELETE` audit behavior
- [ ] Verify status-history actor and timestamps
- [ ] Save SQL test output

## C. Backend and API

- [ ] Verify 24 API paths
- [ ] Verify booking history endpoint
- [ ] Verify revenue endpoint
- [ ] Verify audit-log endpoint
- [ ] Standardize revenue parameter names
- [ ] Standardize audit filter names
- [ ] Document history/revenue/audit endpoints in the API reference
- [ ] Verify procedure calls are within safe transaction behavior
- [ ] Verify error mapping for `400`, `401`, `403`, `404`, `409`, and `500`
- [ ] Verify audit rows cannot be altered at the database/application layer

## D. Frontend

- [ ] Login/register
- [ ] Public catalog
- [ ] Booking form and slot availability
- [ ] My bookings
- [ ] Booking tracking timeline
- [ ] Admin dashboard
- [ ] Admin booking queue
- [ ] Admin service management
- [ ] Admin payments
- [ ] Add revenue report page
- [ ] Add audit log page
- [ ] Add customer list page
- [ ] Verify loading, success, empty, and error states

## E. QA evidence

- [ ] Run a clean database migration
- [ ] Run database seeders
- [ ] Run backend smoke test and save output
- [ ] Run Postman collection top-to-bottom
- [ ] Add Postman assertions for history, revenue, and audit
- [ ] Capture successful GET screenshot
- [ ] Capture successful POST screenshot
- [ ] Capture successful PUT/PATCH screenshot
- [ ] Capture DELETE or archive screenshot
- [ ] Capture function invocation screenshot
- [ ] Capture procedure invocation screenshot
- [ ] Capture at least one `400/403/404/409` failure screenshot
- [ ] Complete regression sign-off
- [ ] Save test summary under `docs/qa/`

## F. UI evidence

- [ ] Login/register screenshot or wireframe
- [ ] Catalog screenshot or wireframe
- [ ] Booking form screenshot or wireframe
- [ ] Tracking screenshot or wireframe
- [ ] Admin dashboard screenshot or wireframe
- [ ] Booking queue screenshot or wireframe
- [ ] Payment screenshot or wireframe
- [ ] Revenue screenshot or wireframe
- [ ] Audit-log screenshot or wireframe
- [ ] Customer-list screenshot or wireframe

## G. Final verification

- [ ] Frontend production build passes
- [ ] Backend JavaScript syntax passes
- [ ] Live demo accounts work
- [ ] Clean database reset works
- [ ] Smoke test passes
- [ ] Postman collection passes
- [ ] Final PDF opens and has all required figures
- [ ] Final PDF contains no unresolved placeholders
- [ ] Defense fallback screenshots are available
