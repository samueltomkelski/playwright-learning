import { type Locator, type Page } from '@playwright/test';

type ProductSortOption =
  | 'Name (A to Z)'
  | 'Name (Z to A)'
  | 'Price (low to high)'
  | 'Price (high to low)';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly sortSelect: Locator;
  readonly productNameLabels: Locator;
  readonly productPriceLabels: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.getByText('Products', { exact: true });
    this.sortSelect = page.getByRole('combobox');
    this.productNameLabels = page.locator('.inventory_item_name');
    this.productPriceLabels = page.locator('.inventory_item_price');
  }

  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  productCard(productName: string): Locator {
    return this.page
      .locator('.inventory_item')
      .filter({ hasText: productName });
  }

  removeButton(productName: string): Locator {
    return this.productCard(productName).getByRole('button', {
      name: 'Remove',
    });
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productCard(productName)
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async sortProductsBy(option: ProductSortOption): Promise<void> {
    await this.sortSelect.selectOption({ label: option });
  }

  async getProductNames(): Promise<string[]> {
    return this.productNameLabels.allTextContents();
  }

  async getProductPrices(): Promise<number[]> {
    const priceTexts = await this.productPriceLabels.allTextContents();

    return priceTexts.map((price) => Number(price.replace('$', '')));
  }
}
