import { Page, Locator, expect } from '@playwright/test';

// Page Object for the Login page.
// Each page object holds the locators and the actions for ONE page,
// so the tests stay readable and selectors live in one place.
export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.error = page.locator('[data-test="error"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async login(user: string, pass: string): Promise<void> {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }

  // Convenience: log in and assert we reached the inventory page.
  async loginAsStandardUser(): Promise<void> {
    await this.goto();
    await this.login('standard_user', 'secret_sauce');
    await expect(this.page).toHaveURL(/inventory.html/);
  }
}
