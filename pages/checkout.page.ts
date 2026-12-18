import { type Locator, type Page } from '@playwright/test';

interface CustomerInformation {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutPage {
  readonly page: Page;
  readonly informationTitle: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly overviewTitle: Locator;
  readonly finishButton: Locator;
  readonly completeTitle: Locator;
  readonly confirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.informationTitle = page.getByText('Checkout: Your Information', {
      exact: true,
    });
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.overviewTitle = page.getByText('Checkout: Overview', { exact: true });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.completeTitle = page.getByText('Checkout: Complete!', {
      exact: true,
    });
    this.confirmationMessage = page.getByText('Thank you for your order!', {
      exact: true,
    });
  }

  productName(productName: string): Locator {
    return this.page.getByText(productName, { exact: true });
  }

  errorMessage(message: string): Locator {
    return this.page.getByText(message, { exact: true });
  }

  async fillCustomerInformation(customer: CustomerInformation): Promise<void> {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);
    await this.continueButton.click();
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }
}
