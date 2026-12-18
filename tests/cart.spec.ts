import { test, expect } from '../fixtures/test.fixture';

test(
  'user can remove a product from the cart',
  { tag: '@regression' },
  async ({ page, header, inventoryPage, cartPage }) => {
    const productName = 'Sauce Labs Backpack';

    await inventoryPage.goto();
    await inventoryPage.addProductToCart(productName);
    await header.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.productName(productName)).toBeVisible();

    await cartPage.removeProduct(productName);

    await expect(cartPage.productName(productName)).toHaveCount(0);
    await expect(cartPage.checkoutButton).toBeVisible();
  },
);
