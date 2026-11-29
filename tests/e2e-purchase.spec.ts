import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('E2E: Complete item purchase flow in Swag Labs', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Step 1: Login with valid credentials
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);

  // Step 2: Add item to cart and verify badge count
  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.cartBadge).toHaveText('1');
  await inventoryPage.goToCart();
  await expect(page).toHaveURL(/cart\.html/);

  // Step 3: Verify item in cart and proceed to checkout
  await expect(cartPage.itemName).toHaveText('Sauce Labs Backpack');
  await cartPage.proceedToCheckout();
  await expect(page).toHaveURL(/checkout-step-one\.html/);

  // Step 4: Fill shipping details and review order
  await checkoutPage.fillShippingDetails('John', 'Doe', '12345');
  await expect(page).toHaveURL(/checkout-step-two\.html/);

  // Step 5: Finish order and verify confirmation message
  await checkoutPage.finishOrder();
  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});
