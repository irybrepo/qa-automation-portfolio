import { test, expect } from '../fixtures/auth.fixture';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Complete item purchase flow', async ({ loggedInPage }) => {
  const inventoryPage = new InventoryPage(loggedInPage);
  const cartPage = new CartPage(loggedInPage);
  const checkoutPage = new CheckoutPage(loggedInPage);

  // User is already logged in via auth fixture
  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.goToCart();
  await expect(cartPage.itemName).toHaveText('Sauce Labs Backpack');

  await cartPage.proceedToCheckout();
  await checkoutPage.fillShippingDetails('Ihor', 'Rybakov', '21000');
  await checkoutPage.finishOrder();

  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});
