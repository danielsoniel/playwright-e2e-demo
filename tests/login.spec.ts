import { test } from '../fixtures/test';
import { PASSWORD, users } from '../data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard, PASSWORD);
    await inventoryPage.expectLoaded();
  });

  test('locked-out user sees a clear error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut, PASSWORD);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('wrong password is rejected', async ({ loginPage }) => {
    await loginPage.login(users.standard, 'wrong_password');
    await loginPage.expectError('Username and password do not match');
  });

  const missingFields = [
    { case: 'empty username', username: '', password: PASSWORD, message: 'Username is required' },
    { case: 'empty password', username: users.standard, password: '', message: 'Password is required' },
  ];

  for (const data of missingFields) {
    test(`validation: ${data.case}`, async ({ loginPage }) => {
      await loginPage.login(data.username, data.password);
      await loginPage.expectError(data.message);
    });
  }

  test('protected page redirects to login when not authenticated', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await loginPage.expectError("You can only access '/inventory.html' when you are logged in.");
  });
});
