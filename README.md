# QA Automation Portfolio - Playwright/TypeScript

End-to-end UI and REST API test automation framework built with **Playwright** and **TypeScript**. Designed around maintainable architecture, isolated test state, and automated CI execution.

## Architecture & Key Patterns

- **Page Object Model (POM):** Decoupled UI locators and page actions (`pages/`) from test assertions (`tests/`).
- **Custom Fixtures:** Reusable authentication and page injection (`fixtures/`) to eliminate boilerplate setup.
- **API & Contract Testing:** REST API validation covering Bearer token auth, HTTP status codes, SLA response thresholds, and strict JSON schema/contract validation using **Zod** (`schemas/`).
- **Network Interception:** Request mocking and edge-case simulation via `page.route`.
- **CI/CD:** Automated test execution (native & Docker) and HTML report artifact generation on every push via GitHub Actions.

## Repository Structure

```text
├── .github/workflows/   # GitHub Actions CI pipeline
├── fixtures/            # Custom Playwright fixtures & test setup
├── pages/               # Page Object Model classes
├── schemas/             # Zod JSON contract validation schemas
├── tests/               # E2E UI, API, and contract test suites
├── Dockerfile           # Containerized test runner configuration
└── playwright.config.ts # Runner, browser, and reporting configuration
```

## Quick Start

```bash
# Install dependencies and browsers
npm ci
npx playwright install --with-deps

# Run all tests headless
npx playwright test

# Run specific suite (UI, API, or Contract)
npx playwright test tests/e2e-purchase.spec.ts
npx playwright test tests/api-users.spec.ts
npx playwright test tests/api-contract.spec.ts

# Open HTML report
npx playwright show-report
```

## Run in Docker

```bash
docker build -t qa-playwright-tests .
docker run --rm --ipc=host qa-playwright-tests
```
