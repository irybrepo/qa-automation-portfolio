# QA Automation Portfolio

End-to-end UI, REST API test automation suite built with **Playwright**/**TypeScript**.<br/>Covers core e-Commerce business logic and user flows alongside public REST API contract verification.

**UI Target.** e-Commerce web site covering product catalog, shopping cart, full checkout flows. [SauceDemo ›](https://saucedemo.com)<br/>
**API Target.** RESTful service for user management with token authentication. [DummyJSON ›](https://dummyjson.com)
<img width="860" alt="image_d30ea13d" src="https://github.com/user-attachments/assets/88abc566-8b12-4de6-a241-439af6b7f239" />

## Test Coverage

**End-to-End UI** - [tests/e2e-purchase.spec.ts ›](https://github.com/irybrepo/qa-automation-portfolio/blob/main/tests/e2e-purchase.spec.ts)
* **Authentication/Access.** Standard or locked-out user logins paired with error validation on invalid credentials.
* **Catalog Sorting.** Product ordering by price or name with immediate DOM re-render checks.
* **Cart Management.** Item addition or removal with state persistence across reloads and tax calculation checks.
* **Checkout Flow.** Full purchase lifecycle from shipping details input through final order confirmation.
* **Network Resilience.** HTTP **500** error simulation with API latency spikes via `page.route` interception.

**REST API** - [tests/api-users.spec.ts ›](https://github.com/irybrepo/qa-automation-portfolio/blob/main/tests/api-users.spec.ts) , [tests/api-contract.spec.ts ›](https://github.com/irybrepo/qa-automation-portfolio/blob/main/tests/api-contract.spec.ts)
* **Auth/Security.** Bearer token verification with **401** or **403** checks on missing or invalid tokens.
* **CRUD Operations.** Full lifecycle execution (**GET**, **POST**, **PUT**, **DELETE**) for user resources with status code and payload assertions.
* **Contract Validation.** Strict JSON schema enforcement using **Zod** inside [/schemas ›](https://github.com/irybrepo/qa-automation-portfolio/tree/main/schemas) to catch breaking API changes early.
* **SLA Thresholds.** Response time assertions failing tests when endpoints exceed acceptable latency limits.
---

## Architecture

Built on **Page Object Model** to separate UI locators from test logic, paired with **Custom Fixtures** for isolated test state with pre-authenticated session injection.


📁 [/fixtures ›](https://github.com/irybrepo/qa-automation-portfolio/tree/main/fixtures) Custom fixtures for auth state and page object initialization.<br/>
📁 [/pages ›](https://github.com/irybrepo/qa-automation-portfolio/tree/main/pages) Page Object classes covering Login, Inventory, Cart, Checkout flows.<br/>
📁 [/schemas ›](https://github.com/irybrepo/qa-automation-portfolio/tree/main/schemas) Zod schemas for API contract validation.<br/>
📁 [/tests ›](https://github.com/irybrepo/qa-automation-portfolio/tree/main/tests) E2E UI alongside API and contract test suites.<br/><br/>
📄 [Dockerfile ›](https://github.com/irybrepo/qa-automation-portfolio/blob/main/Dockerfile) Containerized test runner setup for isolated execution.<br/>
📄 [playwright.config.ts ›](https://github.com/irybrepo/qa-automation-portfolio/blob/main/playwright.config.ts) Browser targets, retry policies, or reporter settings.<br/>
📄 [playwright.yml ›](https://github.com/irybrepo/qa-automation-portfolio/blob/main/.github/workflows/playwright.yml) GitHub Actions CI pipeline and HTML report artifacts.<br/>




## Running Tests

**Local Execution:**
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

**Docker Execution:**
```bash
docker build -t qa-playwright-tests .
docker run --rm --ipc=host qa-playwright-tests
```
