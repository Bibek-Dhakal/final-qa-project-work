import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly allProductsHeading: Locator;
  readonly searchedProductsHeading: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productCards: Locator;
  readonly cartModal: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartModalLink: Locator;

  constructor(page: Page) {
    super(page);
    this.allProductsHeading = page.getByRole('heading', { name: /All Products/i });
    this.searchedProductsHeading = page.getByRole('heading', { name: /Searched Products/i });
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.cartModal = page.locator('#cartModal');
    this.continueShoppingButton = page.locator('#cartModal button', { hasText: 'Continue Shopping' });
    this.viewCartModalLink = page.locator('#cartModal a[href="/view_cart"]');
  }

  async open(): Promise<void> {
    await this.goto('/products');
    await this.page.waitForLoadState('load');
    await expect(this.allProductsHeading).toBeVisible();
  }

  async searchProduct(keyword: string): Promise<void> {
    await expect(this.searchInput).toBeVisible();
    await this.searchInput.fill(keyword);
    await this.searchButton.scrollIntoViewIfNeeded();
    await this.searchButton.click();

    try {
      await expect(this.searchedProductsHeading).toBeVisible({ timeout: 5_000 });
    } catch {
      await this.searchInput.fill(keyword);
      await this.searchButton.click();
      await expect(this.searchedProductsHeading).toBeVisible();
    }
  }

  async getProductTitles(): Promise<string[]> {
    const titles = await this.productCards.locator('.productinfo p').allTextContents();
    return titles.map((t) => t.trim());
  }

  async addProductByIndexToCart(index = 0, viewCartAfter = false): Promise<{ name: string; price: string }> {
    const card = this.productCards.nth(index);
    const name = (await card.locator('.productinfo p').textContent())?.trim() || '';
    const price = (await card.locator('.productinfo h2').textContent())?.trim() || '';

    const addButton = card.locator('.productinfo a.add-to-cart');
    await addButton.scrollIntoViewIfNeeded();
    await addButton.click();
    await expect(this.cartModal).toBeVisible();

    if (viewCartAfter) {
      await this.viewCartModalLink.click();
      await this.page.waitForURL('**/view_cart');
    } else {
      await this.continueShoppingButton.click();
      await expect(this.cartModal).toBeHidden();
    }

    return { name, price };
  }
}