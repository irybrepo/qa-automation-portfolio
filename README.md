# QA Automation Portfolio: Playwright and TypeScript

This project contains automated UI tests for **Swag Labs** (https://saucedemo.com).
Swag Labs is a demo online store where users can log in, browse products, add items to a shopping cart, and complete orders.

## Tools Used

- **TypeScript**: programming language
- **Playwright**: tool for browser automation and test execution
- **Page Object Model (POM)**: pattern to separate page elements from test steps
- **GitHub Actions**: automatic test runs on every code push

## Project Structure

```text
├── .github/workflows/playwright.yml  # Automatic test runs on GitHub
├── pages/                            # Page elements and actions
│   ├── LoginPage.ts                  # Login form and button
│   ├── InventoryPage.ts              # Product catalog and cart icon
│   ├── CartPage.ts                   # Shopping cart items and checkout button
│   └── CheckoutPage.ts               # Shipping form and order confirmation
├── tests/                            # Test scenarios
│   ├── login.spec.ts                 # User login test
│   └── e2e-purchase.spec.ts          # Full item purchase flow
├── playwright.config.ts              # Project settings
└── package.json                      # Installed packages
```

## What Is Tested

### 1. User Login (`tests/login.spec.ts`)
* **Goal:** Check that user can log in with valid data.
* **Steps:**
  1. Open Swag Labs login page.
  2. Enter valid username (`standard_user`) and password (`secret_sauce`).
  3. Click **Login**.
* **Expected Result:** Product catalog page opens (`/inventory.html`).

### 2. Full Purchase Flow (`tests/e2e-purchase.spec.ts`)
* **Goal:** Check complete user journey from login to order confirmation.
* **Steps:**
  1. Log in with valid username and password.
  2. Add *Sauce Labs Backpack* to cart and check that cart counter shows `1`.
  3. Open cart and verify *Sauce Labs Backpack* is inside.
  4. Click **Checkout**, fill in first name, last name, and postal code, then click **Continue**.
  5. Click **Finish**.
* **Expected Result:** Order confirmation page opens with text `"Thank you for your order!"`.

## How to Run Locally

1. Install packages:
   ```bash
   npm install
   ```

2. Run tests in background:
   ```bash
   npx playwright test
   ```

3. Run tests with visible browser:
   ```bash
   npx playwright test --headed
   ```

4. Open test report:
   ```bash
   npx playwright show-report
   ```
