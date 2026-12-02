import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly itemName: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.itemName = page.locator('.cart_item [data-test="inventory-item-name"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
