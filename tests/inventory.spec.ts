import { test, expect } from '../fixtures/test.fixture';

test(
  'user can add a product to the cart',
  { tag: '@regression' },
  async ({ page, inventoryPage, cartPage }) => {
    const productName = 'Sauce Labs Backpack';

    await inventoryPage.goto();
    await inventoryPage.addProductToCart(productName);

    await expect(inventoryPage.removeButton(productName)).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.pageTitle).toBeVisible();
    await expect(cartPage.productName(productName)).toBeVisible();
  },
);
