import { test as setup, expect } from '@playwright/test';
import path from 'path';
import { users } from '../data/users';
import { InventoryPage } from '../pages/inventory.page';
import { LoginPage } from '../pages/login.page';

const authFile = path.join(process.cwd(), 'playwright/.auth/user.json');

setup('authenticate standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);

  await expect(page).toHaveURL('/inventory.html');
  await expect(inventoryPage.pageTitle).toBeVisible();

  await page.context().storageState({ path: authFile });
});
