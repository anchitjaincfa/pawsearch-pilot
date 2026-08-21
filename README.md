# PawSearch Pilot

A private, high-fidelity UI prototype for a safety-first missing-pet coordination workflow.

## Non-negotiable scope

- Every person, pet, report, assignment, area, and event is fictional demo data.
- No data is stored, no messages are sent, and no payments, geolocation, flight operations, or emergency services are connected.
- The UI never promises response, dispatch, pilot availability, ETA, or search coverage.
- The source repository is private. The CI workflow fails if it becomes public.

## What the prototype demonstrates

- Compassionate owner intake and non-promissory case states.
- Human-review gates before matching a qualified pilot.
- Mobile-oriented pilot checklist and a clear unable-to-search path.
- Privacy-limited, opt-in-only neighborhood notice design.
- Dispatcher review, proposal, and audit-trail surfaces.

## Quality gate

GitHub Actions verifies private visibility, no credentials/live-service SDKs, required safety copy, ESLint, TypeScript, and a production Next.js build.
