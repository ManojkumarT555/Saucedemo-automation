import { users } from '../src/data/users';
import { expect, test } from '../src/fixtures/test';

test.describe('Inventory', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('adds and removes a product from the cart', async ({ inventoryPage }) => {
    await inventoryPage.expectLoaded();
    await inventoryPage.addItem('Sauce Labs Backpack');
    await expect(await inventoryPage.cartItemCount()).toBe('1');

    await inventoryPage.removeItem('Sauce Labs Backpack');
    await expect(await inventoryPage.cartItemCount()).toBe('0');
  });

  test('sorts products by name in descending order', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.itemNames();

    expect(names).toEqual([...names].sort().reverse());
  });
});
