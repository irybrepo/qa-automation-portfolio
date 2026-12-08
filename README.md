# QA Automation Portfolio - Playwright/TypeScript
End-to-end UI and REST API test automation suite built with **Playwright** and **TypeScript**. Covers core e-commerce user flows alongside public REST API contract verification.

**Test objects:**
* **UI:** [SauceDemo](https://saucedemo.com) - e-commerce web application (product catalog, shopping cart, checkout flow).
* **API:** [DummyJSON](https://dummyjson.com) - RESTful service for user management with token-based authentication.

### Test Coverage

**1. End-to-End UI (`tests/e2e-purchase.spec.ts`)**
* **Authentication & Access Control:** Login flows for standard or locked-out users, validation of error states on invalid credentials.
* **Catalog & Sorting:** Product filtering or sorting by price and name with DOM re-render verification.
* **Cart Management:** Adding or removing items, state persistence across page reloads, total price calculation including tax.
* **Checkout Flow:** Full purchase lifecycle from shipping details input to order confirmation.
* **Network Resilience:** Simulating HTTP 500 server errors with API latency spikes via `page.route` network interception.

**2. REST API (`tests/api-users.spec.ts`, `tests/api-contract.spec.ts`)**
* **Auth & Security:** Bearer token authentication with access control checks (`401`/`403` responses on missing or invalid tokens).
* **CRUD Operations:** Full lifecycle testing (`GET`, `POST`, `PATCH`, `DELETE`) for user resources, verifying status codes alongside payload consistency.
* **Contract Validation:** Strict JSON schema with data type assertions using **Zod** (`schemas/`) to catch breaking API changes early.
* **SLA Thresholds:** Response time assertions failing tests if endpoints exceed acceptable latency limits.

### Architecture (Structure)

Built on **Page Object Model** (`pages/`) to separate UI locators from test logic, paired with **Custom Fixtures** (`fixtures/`) for isolated test state with pre-authenticated session injection.

```text
├── .github/workflows/   # GitHub Actions CI pipeline (test execution & HTML report artifacts)
├── fixtures/            # Custom fixtures (auth state, page object initialization)
├── pages/               # Page Object classes (Login, Inventory, Cart, Checkout)
├── schemas/             # Zod schemas for API contract validation
├── tests/               # E2E UI, API, contract test suites
├── Dockerfile           # Containerized test runner setup
└── playwright.config.ts # Browser, retry, reporter configuration
```

### Running Tests

**Locally:**
```bash
npm ci
npx playwright install --with-deps

# Run all suites headless
npx playwright test

# Run specific suite
npx playwright test tests/e2e-purchase.spec.ts
npx playwright test tests/api-contract.spec.ts

# Open HTML report
npx playwright show-report
```

**Via Docker:**
```bash
docker build -t qa-playwright-tests .
docker run --rm --ipc=host qa-playwright-tests
```

```
