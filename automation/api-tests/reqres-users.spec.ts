import { expect, test } from '@playwright/test';
import { ReqResService } from '../services/ReqResService';
import { getEnvConfig, hasConfiguredReqResKey } from '../test-data/env';
import usersFixture from '../test-data/users.json';

test.describe('ReqRes REST API Suite', () => {
  test.beforeEach(() => {
    const env = getEnvConfig();
    test.skip(
      !hasConfiguredReqResKey(env.reqresApiKey),
      'Set REQRES_API_KEY in .env (from https://app.reqres.in/?next=/api-keys) to execute ReqRes API suite'
    );
  });

  test('GET /api/users?page=2 returns paginated users with valid schema', async ({ request }) => {
    const env = getEnvConfig();
    const client = new ReqResService(request, env.reqresBaseUrl, env.reqresApiKey);

    const start = Date.now();
    const response = await client.listUsers(2);
    const elapsedMs = Date.now() - start;

    expect(response.status()).toBe(200);
    expect(elapsedMs).toBeLessThan(3000);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(body.page).toBe(2);
    expect(Array.isArray(body.data)).toBeTruthy();
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data[0]).toHaveProperty('id');
    expect(body.data[0]).toHaveProperty('email');
  });

  test('POST, PUT, PATCH, DELETE /api/users CRUD lifecycle', async ({ request }) => {
    const env = getEnvConfig();
    const client = new ReqResService(request, env.reqresBaseUrl, env.reqresApiKey);

    const createRes = await client.createUser({ name: 'Pratishtha QA', job: 'QA Engineer' });
    expect(createRes.status()).toBe(201);
    const created = await createRes.json();
    expect(created.name).toBe('Pratishtha QA');
    expect(created.id).toBeTruthy();
    expect(created.createdAt).toBeTruthy();

    const putRes = await client.updateUserPut(2, { name: 'Pratishtha QA Updated', job: 'Senior SDET' });
    expect(putRes.status()).toBe(200);
    const putBody = await putRes.json();
    expect(putBody.job).toBe('Senior SDET');
    expect(putBody.updatedAt).toBeTruthy();

    const patchRes = await client.updateUserPatch(2, { job: 'Lead QA' });
    expect(patchRes.status()).toBe(200);
    const patchBody = await patchRes.json();
    expect(patchBody.job).toBe('Lead QA');

    const delRes = await client.deleteUser(2);
    expect(delRes.status()).toBe(204);
  });

  test('POST /api/register & /api/login positive and negative (400)', async ({ request }) => {
    const env = getEnvConfig();
    const client = new ReqResService(request, env.reqresBaseUrl, env.reqresApiKey);

    const regOk = await client.register({
      email: usersFixture.reqresFixtures.validRegisterEmail,
      password: usersFixture.reqresFixtures.validRegisterPassword,
    });
    expect(regOk.status()).toBe(200);
    const regBody = await regOk.json();
    expect(regBody.token).toBeTruthy();

    const loginFail = await client.login({
      email: usersFixture.reqresFixtures.missingPasswordEmail,
    });
    expect(loginFail.status()).toBe(400);
    const failBody = await loginFail.json();
    expect(failBody.error).toBe('Missing password');
  });

  test('GET /api/users/23 returns 404 Not Found and missing/invalid API key is rejected', async ({ request }) => {
    const env = getEnvConfig();
    const client = new ReqResService(request, env.reqresBaseUrl, env.reqresApiKey);

    const notFoundRes = await client.getSingleUser(23);
    expect(notFoundRes.status()).toBe(404);
    expect(await notFoundRes.json()).toEqual({});

    // Classic /api/users allows keyless demo requests, whereas /api/collections/* strictly requires x-api-key
    const missingKeyRes = await client.listCollectionRecords('products', { omitKey: true });
    expect([401, 403]).toContain(missingKeyRes.status());

    const invalidKeyRes = await client.listCollectionRecords('products', {
      overrideKey: 'invalid_key_00000',
    });
    expect([401, 403]).toContain(invalidKeyRes.status());
  });
});