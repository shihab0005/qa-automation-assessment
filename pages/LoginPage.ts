import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

// Page Object for the Login page.
// Holds the locators and actions for ONE page and reuses the shared
// helpers from BasePage, so the tests stay readable.
export class LoginPage extends BasePage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.error = page.locator('[data-test="error"]');
  }

  async login(user: string, pass: string): Promise<void> {
    await this.fill(this.username, user);
    await this.fill(this.password, pass);
    await this.click(this.loginButton);
  }

  // Convenience: log in and assert we reached the inventory page.
  async loginAsStandardUser(): Promise<void> {
    await this.goto('/');
    await this.login('standard_user', 'secret_sauce');
    await this.expectUrl(/inventory.html/);
  }
}
