import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { AutomationExerciseApiService } from '../services/AutomationExerciseApiService';
import { getEnvConfig } from '../test-data/env';
import { createUniqueAeUser } from '../test-data/userFactory';
import usersFixture from '../test-data/users.json';

test.describe('Shopping Cart & Checkout UI Workflows', () => {
  test('TC_CART_001_001 & TC_CART_003_001: Add product to cart, verify price & quantity, then remove item', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.open();
    const added = await productsPage.addProductByIndexToCart(0, true);

    await cartPage.expectItemInCart(added.name, added.price, '1');
    await cartPage.removeFirstItem();
    await cartPage.expectCartEmpty();
  });

  test('TC_CHK_002_001: Guest user clicking Proceed To Checkout sees Register/Login prompt', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.open();
    await productsPage.addProductByIndexToCart(0, true);
    await cartPage.proceedToCheckout();

    await expect(cartPage.checkoutLoginModal).toBeVisible();
    await expect(cartPage.registerLoginModalLink).toBeVisible();
  });

  test('TC_CHK_001_001: Authenticated user completes end-to-end checkout and order confirmation', async ({ page, request }) => {
    const env = getEnvConfig();
    const aeApi = new AutomationExerciseApiService(request, env.aeBaseUrl);
    const tempUser = createUniqueAeUser('chk_ui');

    const createRes = await aeApi.createAccount(tempUser);
    expect(createRes.body.responseCode).toBe(201);

    try {
      const loginPage = new LoginPage(page);
      const productsPage = new ProductsPage(page);
      const cartPage = new CartPage(page);
      const checkoutPage = new CheckoutPage(page);

      await loginPage.open();
      await loginPage.login(tempUser.email, tempUser.password);
      await loginPage.expectLoggedInAs(tempUser.name);

      await productsPage.open();
      await productsPage.addProductByIndexToCart(0, true);

      await cartPage.proceedToCheckout();
      await checkoutPage.verifyAddressAndPlaceOrder('Playwright E2E Checkout Verification');
      await checkoutPage.completePayment(usersFixture.paymentCard);
      await checkoutPage.expectOrderPlaced();
    } finally {
      await aeApi.deleteAccount(tempUser.email, tempUser.password);
    }
  });
});