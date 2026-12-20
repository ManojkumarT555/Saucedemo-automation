import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutCompletePage extends BasePage {
  readonly completeHeader: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.completeHeader = page.getByRole('heading', {
      name: 'Thank you for your order!',
    });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }

  async expectComplete(): Promise<void> {
    await this.expectUrl('checkout-complete.html');
    await expect(this.completeHeader).toBeVisible();
  }
}
