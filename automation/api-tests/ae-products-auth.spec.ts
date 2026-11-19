import { expect, test } from '@playwright/test';
import { AutomationExerciseApiService } from '../services/AutomationExerciseApiService';
import { getEnvConfig } from '../test-data/env';

test.describe('Automation Exercise REST API Suite', () => {
  test('GET /api/productsList returns non-empty product catalog', async ({ request }) => {
    const env = getEnvConfig();
    const aeApi = new AutomationExerciseApiService(request, env.aeBaseUrl);

    const { httpStatus, body } = await aeApi.getProductsList();
    expect(httpStatus).toBe(200);
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect((body.products || []).length).toBeGreaterThan(0);
  });

  test('POST /api/searchProduct filters matching products', async ({ request }) => {
    const env = getEnvConfig();
    const aeApi = new AutomationExerciseApiService(request, env.aeBaseUrl);

    const { httpStatus, body } = await aeApi.searchProduct('Blue Top');
    expect(httpStatus).toBe(200);
    expect(body.responseCode).toBe(200);
    expect((body.products || []).some((p) => p.name.toLowerCase().includes('blue top'))).toBeTruthy();
  });

  test('POST /api/verifyLogin without email returns responseCode 400', async ({ request }) => {
    const env = getEnvConfig();
    const aeApi = new AutomationExerciseApiService(request, env.aeBaseUrl);

    const { httpStatus, body } = await aeApi.verifyLoginWithoutEmail('Secret123!');
    expect(httpStatus).toBe(200);
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('email or password parameter is missing');
  });
});