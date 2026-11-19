import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartRows: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly emptyCartMessage: Locator;
  readonly checkoutLoginModal: Locator;
  readonly registerLoginModalLink: Locator;

  constructor(page: Page) {
    super(page);
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('a.check_out');
    this.emptyCartMessage = page.locator('#empty_cart');
    this.checkoutLoginModal = page.locator('#checkoutModal');
    this.registerLoginModalLink = page.locator('#checkoutModal a[href="/login"]');
  }

  async open(): Promise<void> {
    await this.goto('/view_cart');
  }

  async expectItemInCart(productName: string, expectedPrice: string, expectedQuantity = '1'): Promise<void> {
    const row = this.cartRows.filter({ hasText: productName }).first();
    await expect(row).toBeVisible();
    await expect(row.locator('.cart_price p')).toHaveText(expectedPrice);
    await expect(row.locator('.cart_quantity button')).toHaveText(expectedQuantity);
  }

  async removeFirstItem(): Promise<void> {
    await this.cartRows.first().locator('.cart_quantity_delete').click();
  }

  async expectCartEmpty(): Promise<void> {
    await expect(this.emptyCartMessage).toBeVisible();
    await expect(this.emptyCartMessage).toContainText('Cart is empty!');
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedToCheckoutButton.click();
  }
}