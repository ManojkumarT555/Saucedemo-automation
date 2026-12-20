import { expect, type Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async expectUrl(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${path}(?:/)?$`));
  }
}
