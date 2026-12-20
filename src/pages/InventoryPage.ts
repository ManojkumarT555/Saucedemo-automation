import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly title: Locator;
  readonly inventoryItems: Locator;
  readonly sortSelect: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.getByText('Products', { exact: true });
    this.inventoryItems = page.locator('.inventory_item');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async expectLoaded(): Promise<void> {
    await this.expectUrl('inventory.html');
    await expect(this.title).toBeVisible();
  }

  async addItem(productName: string): Promise<void> {
    await this.productCard(productName)
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async removeItem(productName: string): Promise<void> {
    await this.productCard(productName)
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortSelect.selectOption(value);
  }

  async itemNames(): Promise<string[]> {
    return this.inventoryItems.locator('.inventory_item_name').allTextContents();
  }

  async cartItemCount(): Promise<string> {
    const badge = this.page.locator('[data-test="shopping-cart-badge"]');
    if (!(await badge.isVisible())) {
      return '0';
    }
    return (await badge.textContent()) ?? '0';
  }

  private productCard(productName: string): Locator {
    return this.inventoryItems.filter({ hasText: productName });
  }
}
