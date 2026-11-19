import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { AutomationExerciseApiService } from '../services/AutomationExerciseApiService';
import { getEnvConfig } from '../test-data/env';
import { AeUserPayload, createUniqueAeUser } from '../test-data/userFactory';

test.describe('Hybrid API + UI User Lifecycle', () => {
  let createdUser: AeUserPayload | null = null;

  test.afterEach(async ({ request }) => {
    if (!createdUser) {
      return;
    }
    const env = getEnvConfig();
    const aeApi = new AutomationExerciseApiService(request, env.aeBaseUrl);
    const delRes = await aeApi.deleteAccount(createdUser.email, createdUser.password);
    expect(delRes.body.responseCode).toBe(200);
    expect(delRes.body.message).toBe('Account deleted!');
    createdUser = null;
  });

  test('Create user via API -> Login in Browser UI -> Add item to cart -> Delete user via API teardown', async ({ page, request }) => {
    const env = getEnvConfig();
    const aeApi = new AutomationExerciseApiService(request, env.aeBaseUrl);
    createdUser = createUniqueAeUser('hybrid_lifecycle');

    // Step 1 (API): Provision fresh unique user cleanly without slow UI registration steps
    const createRes = await aeApi.createAccount(createdUser);
    expect(createRes.httpStatus).toBe(200);
    expect(createRes.body.responseCode).toBe(201);
    expect(createRes.body.message).toBe('User created!');

    // Step 2 (UI): Navigate to /login and authenticate via browser UI
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(createdUser.email, createdUser.password);
    await loginPage.expectLoggedInAs(createdUser.name);

    // Step 3 (UI): Add a product to cart and verify cart displays accurate item & price
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    await productsPage.open();
    const added = await productsPage.addProductByIndexToCart(0, true);
    await cartPage.expectItemInCart(added.name, added.price, '1');
  });
});