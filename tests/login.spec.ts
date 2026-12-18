import { users } from '../data/users';
import { test, expect } from '../fixtures/test.fixture';

test.use({ storageState: { cookies: [], origins: [] } });

test(
  'user can log in with valid credentials',
  { tag: ['@smoke', '@regression'] },
  async ({ page, loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.pageTitle).toBeVisible();
  },
);

test(
  'user cannot log in with invalid credentials',
  { tag: '@regression' },
  async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.invalid.username, users.invalid.password);

    await expect(loginPage.invalidCredentialsMessage).toBeVisible();
    await expect(page).toHaveURL('/');
  },
);

test(
  'locked-out user cannot log in',
  { tag: '@regression' },
  async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.lockedUserMessage).toBeVisible();
    await expect(page).toHaveURL('/');
  },
);
