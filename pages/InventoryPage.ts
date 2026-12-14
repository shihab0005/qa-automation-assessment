import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

// Page Object for the Products (inventory) page.
export class InventoryPage extends BasePage {
  readonly items: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  // Add the first N products to the cart by clicking their "Add to cart" buttons.
  async addItemsToCart(count: number): Promise<void> {
    const addButtons = this.page.locator('button:has-text("Add to cart")');
    for (let i = 0; i < count; i++) {
      // Always click the first remaining "Add to cart" button, because a clicked
      // button turns into "Remove" and drops out of this locator set.
      await this.click(addButtons.nth(0));
    }
  }

  // Read the number shown on the cart badge (0 if the badge is absent).
  async getCartCount(): Promise<number> {
    if (await this.count(this.cartBadge) === 0) return 0;
    return Number(await this.getText(this.cartBadge));
  }

  async expectCartCount(expected: number): Promise<void> {
    await expect(this.cartBadge).toHaveText(String(expected));
  }

  async openCart(): Promise<void> {
    await this.click(this.cartLink);
    await this.expectUrl(/cart.html/);
  }
}
