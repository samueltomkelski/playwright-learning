import { customers } from '../data/customers';
import { test, expect } from '../fixtures/test.fixture';

const requiredFieldScenarios = [
  {
    field: 'firstName',
    name: 'first name',
    expectedError: 'Error: First Name is required',
  },
  {
    field: 'lastName',
    name: 'last name',
    expectedError: 'Error: Last Name is required',
  },
  {
    field: 'postalCode',
    name: 'postal code',
    expectedError: 'Error: Postal Code is required',
  },
] as const;

test(
  'user can complete a purchase',
  { tag: ['@smoke', '@regression'] },
  async ({ page, header, inventoryPage, cartPage, checkoutPage }) => {
    const productName = 'Sauce Labs Backpack';

    await inventoryPage.goto();

    await inventoryPage.addProductToCart(productName);
    await header.openCart();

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

test.describe('checkout information validation', () => {
  test.beforeEach(async ({ header, inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await header.openCart();
    await cartPage.startCheckout();
  });

  for (const scenario of requiredFieldScenarios) {
    test(
      `shows an error when ${scenario.name} is missing`,
      { tag: '@regression' },
      async ({ page, checkoutPage }) => {
        const customer = {
          ...customers.standard,
          [scenario.field]: '',
        };

        await checkoutPage.fillCustomerInformation(customer);

        await expect(page).toHaveURL('/checkout-step-one.html');
        await expect(
          checkoutPage.errorMessage(scenario.expectedError),
        ).toBeVisible();
      },
    );
  }
});
