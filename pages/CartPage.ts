import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

// Page Object for the Cart page.
export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async expectItemCount(expected: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(expected);
  }

  async proceedToCheckout(): Promise<void> {
    await this.click(this.checkoutButton);
    await this.expectUrl(/checkout-step-one.html/);
  }
}
