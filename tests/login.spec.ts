import { users } from '../src/data/users';
import { test } from '../src/fixtures/test';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('logs in with valid credentials', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('shows an error for a locked out user', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectError('Sorry, this user has been locked out');
  });

  test('shows an error for invalid credentials', async ({ loginPage }) => {
    await loginPage.login('invalid_user', 'invalid_password');
    await loginPage.expectError(
      'Username and password do not match any user in this service',
    );
  });
});
