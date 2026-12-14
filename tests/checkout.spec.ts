import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// TASK 4: verify that products can be added to the cart and that
// it is possible to proceed through checkout.
//
// Framework: Playwright Test (TypeScript) using the Page Object Model.
// Each page's locators/actions live in /pages; the test reads like a user story.

test.describe('SauceDemo - Add to cart & checkout', () => {
  let login: LoginPage;
  let inventory: InventoryPage;
  let cart: CartPage;
  let checkout: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    inventory = new InventoryPage(page);
    cart = new CartPage(page);
    checkout = new CheckoutPage(page);
    await login.loginAsStandardUser();
  });

  test('products can be added to the cart', async () => {
    await inventory.addItemsToCart(2);
    // The cart badge must reflect the 2 items we added.
    await inventory.expectCartCount(2);

    await inventory.openCart();
    await cart.expectItemCount(2);
  });

  test('it is possible to proceed through checkout to order completion', async () => {
    await inventory.addItemsToCart(2);
    await inventory.expectCartCount(2);

    await inventory.openCart();
    await cart.expectItemCount(2);

    // Proceed: cart -> information -> overview -> complete
    await cart.proceedToCheckout();
    await checkout.fillInformation('Fahim', 'Rahman', '1207');

    // The overview page should show a total before we finish.
    await expect(checkout.totalLabel).toContainText('Total:');

    await checkout.finishOrder(); // asserts "Thank you for your order!"
  });

  // Negative check (shows QA thinking): checkout must block missing info.
  test('checkout blocks when required information is missing', async ({ page }) => {
    await inventory.addItemsToCart(1);
    await inventory.openCart();
    await cart.proceedToCheckout();

    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
  });
});
