import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { AutomationExerciseApiService } from '../services/AutomationExerciseApiService';
import { getEnvConfig } from '../test-data/env';
import { createUniqueAeUser } from '../test-data/userFactory';
import usersFixture from '../test-data/users.json';

test.describe('Authentication UI Workflows', () => {
  test('TC_REG_001_001, TC_LOGIN_001_001 & TC_LOGIN_003_002: Valid login displays username and logout clears session', async ({ page, request }) => {
    const env = getEnvConfig();
    const aeApi = new AutomationExerciseApiService(request, env.aeBaseUrl);
    const tempUser = createUniqueAeUser('auth_ui');

    const createRes = await aeApi.createAccount(tempUser);
    expect(createRes.body.responseCode).toBe(201);

    try {
      const homePage = new HomePage(page);
      const loginPage = new LoginPage(page);

      await homePage.open();
      await homePage.expectHomeVisible();
      await homePage.goToLogin();

      await loginPage.login(tempUser.email, tempUser.password);
      await loginPage.expectLoggedInAs(tempUser.name);

      await loginPage.logout();
      await expect(page).toHaveURL(/\/login/);
    } finally {
      await aeApi.deleteAccount(tempUser.email, tempUser.password);
    }
  });

  test('TC_LOGIN_002_001 & TC_LOGIN_002_002: Invalid login credentials show error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();

    await loginPage.login(
      usersFixture.invalidCredentials.email,
      usersFixture.invalidCredentials.password
    );
    await loginPage.expectInvalidLoginError();
  });
});