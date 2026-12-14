import { Page, Locator, expect } from '@playwright/test';

// BasePage holds the actions every page shares, so individual page objects
// stay small and focused on their own locators. Each page object extends this
// class and reuses these helpers instead of repeating page.* calls.
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navigate to a path relative to the configured baseURL.
  async goto(path: string = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  // Trimmed visible text of an element.
  async getText(locator: Locator): Promise<string> {
    return (await locator.innerText()).trim();
  }

  // How many elements the locator currently matches.
  async count(locator: Locator): Promise<number> {
    return locator.count();
  }

  // Common assertions used across pages.
  async expectUrl(pattern: RegExp): Promise<void> {
    await expect(this.page).toHaveURL(pattern);
  }

  async expectVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  async expectText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toHaveText(text);
  }
}
