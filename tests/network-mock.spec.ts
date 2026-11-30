import { test, expect } from '../fixtures/auth.fixture';
import { InventoryPage } from '../pages/InventoryPage';

test('Inventory page remains functional when product images fail with 500 error', async ({ loggedInPage }) => {
  const inventoryPage = new InventoryPage(loggedInPage);

  // Intercept all .jpg image requests and simulate a 500 Internal Server Error
  await loggedInPage.route('**/*.jpg', async (route) => {
    await route.fulfill({
      status: 500,
      contentType: 'text/plain',
      body: 'Internal Server Error',
    });
  });

  // Reload the page so the mocked 500 responses take effect
  await loggedInPage.reload();

  // Verify that the user can still add a product to the cart despite broken images
  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.cartBadge).toHaveText('1');
});
