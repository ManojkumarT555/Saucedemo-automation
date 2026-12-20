import { checkoutInformation } from '../src/data/checkout';
import { users } from '../src/data/users';
import { expect, test } from '../src/fixtures/test';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('completes checkout for a cart product', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutCompletePage,
  }) => {
    await inventoryPage.addItem('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    expect(await cartPage.itemNames()).toEqual(['Sauce Labs Backpack']);

    await cartPage.checkout();
    await checkoutPage.expectInformationStep();
    await checkoutPage.enterInformation(
      checkoutInformation.firstName,
      checkoutInformation.lastName,
      checkoutInformation.postalCode,
    );
    await checkoutPage.expectOverviewStep();
    await checkoutPage.finish();
    await checkoutCompletePage.expectComplete();
  });

  test('requires checkout information', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.addItem('Sauce Labs Bike Light');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.continueButton.click();
    await checkoutPage.expectError('First Name is required');
  });

  test('removes a product from the cart', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addItem('Sauce Labs Bolt T-Shirt');
    await inventoryPage.openCart();
    await cartPage.removeItem('Sauce Labs Bolt T-Shirt');
    await cartPage.expectItemCount(0);
  });
});
