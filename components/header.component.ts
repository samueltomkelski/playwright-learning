import { type Locator, type Page } from '@playwright/test';

export class HeaderComponent {
  readonly menuButton: Locator;
  readonly cartButton: Locator;
  readonly cartBadge: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async openCart(): Promise<void> {
    await this.cartButton.click();
  }

  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutButton.click();
  }
}
