import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

// TASK 4: verify that products can be added to the cart.
//
// Framework: Playwright Test (TypeScript) using the Page Object Model.
// Each page's locators/actions live in /pages; the test reads like a user story.

test.describe('SauceDemo - Add to cart & checkout', () => {
  let login: LoginPage;
  let inventory: InventoryPage;
  let cart: CartPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    inventory = new InventoryPage(page);
    cart = new CartPage(page);
    await login.loginAsStandardUser();
  });

  test('products can be added to the cart', async () => {
    await inventory.addItemsToCart(2);
    // The cart badge must reflect the 2 items we added.
    await inventory.expectCartCount(2);

    await inventory.openCart();
    await cart.expectItemCount(2);
  });
});
