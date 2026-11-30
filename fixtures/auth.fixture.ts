import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Define custom fixture type for an authenticated page
type AuthFixtures = {
  loggedInPage: Page;
};

export const test = base.extend<AuthFixtures>({
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    // Provide the already logged-in page to the test
    await use(page);
  },
});

export { expect } from '@playwright/test';
