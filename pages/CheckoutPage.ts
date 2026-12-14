import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

// Page Object covering both checkout steps:
//  - step one: Your Information form
//  - step two: Overview + Finish
export class CheckoutPage extends BasePage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly totalLabel: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.totalLabel = page.locator('.summary_total_label');
    this.completeHeader = page.locator('.complete-header');
  }

  async fillInformation(first: string, last: string, zip: string): Promise<void> {
    await this.fill(this.firstName, first);
    await this.fill(this.lastName, last);
    await this.fill(this.postalCode, zip);
    await this.click(this.continueButton);
    await this.expectUrl(/checkout-step-two.html/);
  }

  async finishOrder(): Promise<void> {
    await this.click(this.finishButton);
    await this.expectUrl(/checkout-complete.html/);
    await this.expectText(this.completeHeader, 'Thank you for your order!');
  }
}
