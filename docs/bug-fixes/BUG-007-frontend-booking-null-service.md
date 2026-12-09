# BUG-007 — Booking page crashed when the service failed to load

| Field | Value |
|---|---|
| ID | BUG-007 |
| Severity | Major |
| Component | Frontend — `frontend/src/pages/Booking.jsx` |
| Status | Fixed in working tree (uncommitted) |
| Found | 2026-12-09 |
| Reporter | Christian (Backend Developer) |

## Summary

When `GET /api/services/:id` failed (for example a deleted service, an invalid id,
or a network error), the page stored the error but left `service` as `null`. The
render guard only handled the "loading" case, so the form still rendered and
dereferenced `service.unit`. React threw a `TypeError`, producing a blank/broken
page instead of showing the error.

## Evidence

Before the fix:

```js
if (!service && !error) return <p className="muted">Loading service…</p>;

return (
  <>
    <h1>Book: {service?.name}</h1>
    {/* ... later in the form ... */}
    Quantity ({unitLabel(service.unit).replace('per ', '')})
    min={service.unit === 'per_kg' ? 0.5 : 1}
  </>
);
```

When the request failed:

- `service` stayed `null`
- `error` was set, so the early return was skipped
- `unitLabel(service.unit)` threw `TypeError: Cannot read properties of null (reading 'unit')`

The submit handler also used `service.id`, so even a successful render could fail
later in the same state.

## Root cause

The component had two states (loading vs loaded) but three possible outcomes
(loading, loaded, failed). The failure outcome was not handled before rendering
fields that require a service.

## Fix

**File:** `frontend/src/pages/Booking.jsx`

- Added an explicit "service could not be loaded" branch before the form:

  ```jsx
  if (!service) {
    return (
      <>
        <div className="page-header">
          <div>
            <h1>Book service</h1>
            <p className="muted">The requested service could not be loaded.</p>
          </div>
          <Link to="/" className="btn btn-secondary btn-sm">
            ← Back to services
          </Link>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
      </>
    );
  }
  ```

- After that guard, `service` is guaranteed non-null, so the render uses direct
  access (`service.name`, `service.price`, `service.unit`) instead of optional
  chaining that masked the missing state.

## Verification (after fix)

| Scenario | Result |
|---|---|
| Open `/book/<valid id>` | form loads normally, booking flow works |
| Open `/book/<deleted or invalid id>` | error panel + "Back to services" link; no crash |
| Backend temporarily stopped / network error | error panel shown; no blank page |
| `npm run build` in `frontend/` | production build succeeds |

The backend booking flow used by this page is covered by the smoke test
(`create booking`, `available slots`), which still passes 30/30.

## Behavior changes / notes

- Users now see the API error message and a way back instead of a blank page.
- This is a frontend fix; it does not change any API response.
