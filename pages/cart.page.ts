import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.getByText('Your Cart', { exact: true });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  productName(productName: string): Locator {
    return this.page.getByText(productName, { exact: true });
  }

  async startCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
