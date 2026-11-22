import { expect, test } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import productsFixture from '../test-data/products.json';

test.describe('Product Catalogue & Search UI Workflows', () => {
  test('TC_PROD_001_001 & TC_PROD_002_001: All Products loads and searching valid product returns match', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.open();

    const initialCount = await productsPage.productCards.count();
    expect(initialCount).toBeGreaterThan(0);

    await productsPage.searchProduct(productsFixture.validSearch.keyword);
    const titles = await productsPage.getProductTitles();
    expect(titles.some((t) => t.toLowerCase().includes(productsFixture.validSearch.expectedProduct.toLowerCase()))).toBeTruthy();
  });

  test('TC_PROD_002_002: Searching partial category keyword returns multiple matching products', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.open();

    await productsPage.searchProduct(productsFixture.categorySearch.keyword);
    const count = await productsPage.productCards.count();
    expect(count).toBeGreaterThanOrEqual(productsFixture.categorySearch.minExpectedCount);
  });

  test('TC_PROD_003_001: Searching non-existent product shows zero product cards gracefully', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.open();

    await productsPage.searchProduct(productsFixture.invalidSearch.keyword);
    await expect(productsPage.productCards).toHaveCount(0);
  });
});