import { test, expect } from '../fixtures/test.fixture';

test(
  'user can log out',
  { tag: '@regression' },
  async ({ page, header, inventoryPage, loginPage }) => {
    await inventoryPage.goto();
    await expect(inventoryPage.pageTitle).toBeVisible();

    await header.logout();

    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
  },
);
