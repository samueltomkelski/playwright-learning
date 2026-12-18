import { test, expect } from '../fixtures/test.fixture';

test(
  'user can add a product to the cart',
  { tag: '@regression' },
  async ({ page, header, inventoryPage, cartPage }) => {
    const productName = 'Sauce Labs Backpack';

    await inventoryPage.goto();
    await inventoryPage.addProductToCart(productName);

    await expect(inventoryPage.removeButton(productName)).toBeVisible();
    await expect(header.cartBadge).toHaveText('1');

    await header.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.pageTitle).toBeVisible();
    await expect(cartPage.productName(productName)).toBeVisible();
  },
);

test.describe('product sorting', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test(
    'user can sort products by name from Z to A',
    { tag: '@regression' },
    async ({ inventoryPage }) => {
      await inventoryPage.sortProductsBy('Name (Z to A)');

      const actualNames = await inventoryPage.getProductNames();
      const expectedNames = [...actualNames].sort((first, second) =>
        second.localeCompare(first, 'en'),
      );

      expect(actualNames).toEqual(expectedNames);
    },
  );

  test(
    'user can sort products by price from low to high',
    { tag: '@regression' },
    async ({ inventoryPage }) => {
      await inventoryPage.sortProductsBy('Price (low to high)');

      const actualPrices = await inventoryPage.getProductPrices();
      const expectedPrices = [...actualPrices].sort(
        (first, second) => first - second,
      );

      expect(actualPrices).toEqual(expectedPrices);
    },
  );
});
