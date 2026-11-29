# Playwright Test Automation Portfolio (TypeScript)

Automated End-to-End (E2E) UI tests for the [Swag Labs](https://saucedemo.com) e-commerce web application, built with **Playwright** and **TypeScript** using the **Page Object Model (POM)** design pattern.

## Tech Stack

- **TypeScript** — strongly-typed programming language built on JavaScript
- **Playwright Test (`@playwright/test`)** — browser automation framework and built-in test runner
- **HTML Reporter & Trace Viewer** — built-in interactive test reporting and step-by-step execution traces
- **GitHub Actions** — CI/CD pipeline for automated test execution on push

## Project Structure

```text
├── .github/workflows/playwright.yml  # CI/CD pipeline configuration
├── pages/                            # Page Object Model (UI locators & actions)
│   ├── LoginPage.ts                  # Authorization page interactions
│   ├── InventoryPage.ts              # Product catalog & cart badge actions
│   ├── CartPage.ts                   # Shopping cart verification & checkout trigger
│   └── CheckoutPage.ts               # Shipping form, order summary & confirmation
├── tests/                            # Automated test suites
│   ├── login.spec.ts                 # Smoke test for user authentication
│   └── e2e-purchase.spec.ts          # Full End-to-End purchase flow
├── playwright.config.ts              # Playwright configuration (baseURL, browser, reporting)
└── package.json                      # Project dependencies and scripts
```

## Covered Test Scenarios (Manual QA Logic -> Automation)

### 1. User Authorization (`tests/login.spec.ts`)
* **Goal:** Verify that a registered user can log into the store with valid credentials.
* **Preconditions:** User is on the Swag Labs login page (`/`).
* **Steps:**
  1. Enter valid username (`standard_user`) and password (`secret_sauce`).
  2. Click the **Login** button.
* **Expected Result:** User is successfully authenticated and redirected to the product catalog (`/inventory.html`).

### 2. E2E Item Purchase Flow (`tests/e2e-purchase.spec.ts`)
* **Goal:** Validate the complete critical user journey from logging in to completing an order.
* **Preconditions:** User has valid credentials (`standard_user`) and the shopping cart is empty.
* **Steps & Verifications:**
  1. **Authorization:** Log in with valid credentials -> *Verify redirect to `/inventory.html`.*
  2. **Add to Cart:** Add *Sauce Labs Backpack* to the cart -> *Verify cart badge counter displays `1`.*
  3. **Cart Review:** Open the shopping cart (`/cart.html`) -> *Verify `Sauce Labs Backpack` is listed in the cart and click **Checkout**.*
  4. **Checkout Information:** Fill in shipping details (`John`, `Doe`, `12345`) and click **Continue** -> *Verify transition to order overview (`/checkout-step-two.html`).*
  5. **Order Completion:** Click **Finish** -> *Verify redirect to `/checkout-complete.html` and confirmation message `"Thank you for your order!"`.*

## How to Run Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run all tests (headless mode):**
   ```bash
   npx playwright test
   ```

3. **Run tests in headed mode (visible browser):**
   ```bash
   npx playwright test --headed
   ```

4. **Open interactive HTML report:**
   ```bash
   npx playwright show-report
   ```
