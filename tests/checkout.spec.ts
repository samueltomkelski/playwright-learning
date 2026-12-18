import { customers } from '../data/customers';
import { test, expect } from '../fixtures/test.fixture';

test(
  'user can complete a purchase',
  { tag: ['@smoke', '@regression'] },
  async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    const productName = 'Sauce Labs Backpack';

    await inventoryPage.goto();

    await inventoryPage.addProductToCart(productName);
    await inventoryPage.openCart();

    await expect(cartPage.productName(productName)).toBeVisible();

    await cartPage.startCheckout();

    await expect(page).toHaveURL('/checkout-step-one.html');
    await expect(checkoutPage.informationTitle).toBeVisible();
    await expect(checkoutPage.firstNameInput).toBeVisible();
    await expect(checkoutPage.lastNameInput).toBeVisible();
    await expect(checkoutPage.postalCodeInput).toBeVisible();
    await expect(checkoutPage.continueButton).toBeVisible();

    await checkoutPage.fillCustomerInformation(customers.standard);

    await expect(page).toHaveURL('/checkout-step-two.html');
    await expect(checkoutPage.overviewTitle).toBeVisible();
    await expect(checkoutPage.productName(productName)).toBeVisible();
    await expect(checkoutPage.finishButton).toBeVisible();

    await checkoutPage.finishOrder();

    await expect(page).toHaveURL('/checkout-complete.html');
    await expect(checkoutPage.completeTitle).toBeVisible();
    await expect(checkoutPage.confirmationMessage).toBeVisible();
  },
);
