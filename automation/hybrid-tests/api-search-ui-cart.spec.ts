import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { ProductsPage } from '../pages/ProductsPage';
import { AutomationExerciseApiService } from '../services/AutomationExerciseApiService';
import { getEnvConfig } from '../test-data/env';

test.describe('Hybrid API Catalog -> UI Cart Consistency', () => {
  test('Verify UI Cart price matches backend /api/searchProduct catalog price', async ({ page, request }) => {
    const env = getEnvConfig();
    const aeApi = new AutomationExerciseApiService(request, env.aeBaseUrl);

    // Step 1 (API): Fetch product truth directly from backend API
    const searchRes = await aeApi.searchProduct('Blue Top');
    expect(searchRes.body.responseCode).toBe(200);
    const targetProduct = (searchRes.body.products || []).find((p) =>
      p.name.toLowerCase().includes('blue top')
    );
    expect(targetProduct).toBeDefined();

    // Step 2 (UI): Search exact product in browser UI, add to cart, and cross-verify price
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.open();
    await productsPage.searchProduct(targetProduct!.name);
    await productsPage.addProductByIndexToCart(0, true);

    await cartPage.expectItemInCart(targetProduct!.name, targetProduct!.price, '1');
  });
});