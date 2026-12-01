# playwright-api-testing
 
[![API tests](https://github.com/Paudavi/playwright-api-testing/actions/workflows/api-test.yaml/badge.svg)](https://github.com/Paudavi/playwright-api-testing/actions/workflows/api-test.yaml)
 
API test framework built with **Playwright + TypeScript** against the public [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html) API.
 
## What it shows
 
- **API clients**: one class per resource (`AuthClient`, `BookingClient`), so endpoints live in one place and tests read like the business flow.
- **Fixtures**: the auth token is created once per worker; `createdBooking` creates a booking before the test and deletes it after.
- **Data factory**: unique random data for every test, with overrides for the fields a test cares about.
- **Contract validation** with [zod](https://zod.dev): responses are checked against a schema, not just by status code.
- **Positive and negative cases**: authentication, CRUD and authorization (update without token).
- **CI** with GitHub Actions: type check and tests on every push and pull request, with the HTML report saved as an artifact.
## Project structure
 
```
src/
  clients/    API clients (AuthClient, BookingClient)
  config/     environment variables
  data/       test data factory
  fixtures/   custom Playwright fixtures
  schemas/    zod response schemas
tests/
  health.spec.ts
  auth.spec.ts
  booking.crud.spec.ts
```
 
## How to run
 
Requirements: Node.js 20 or later.
 
```bash
npm ci
cp .env.example .env
npm test              # run all tests
npm run test:smoke    # run only @smoke tests
npm run typecheck     # check TypeScript types
npm run report        # open the HTML report
```
 
## API quirks found
 
| Behavior | Expected | Actual |
| --- | --- | --- |
| `GET /ping` | 200 | 201 |
| `POST /auth` with wrong credentials | 401 | 200 with `{"reason":"Bad credentials"}` |
 
The tests assert the real behavior and document the difference with a comment.
 
## Next steps
 
- Update and delete tests
- More negative cases: invalid token, missing required fields, booking not found
 