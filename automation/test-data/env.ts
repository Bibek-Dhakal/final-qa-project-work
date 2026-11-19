export interface QaEnvConfig {
  aeBaseUrl: string;
  reqresBaseUrl: string;
  reqresApiKey: string;
  testUserName: string;
  testUserEmail: string;
  testUserPassword: string;
}

export function getEnvConfig(): QaEnvConfig {
  const reqresApiKey = (process.env.REQRES_API_KEY || '').trim();

  return {
    aeBaseUrl: process.env.AE_BASE_URL || 'https://automationexercise.com',
    reqresBaseUrl: process.env.REQRES_BASE_URL || 'https://reqres.in',
    reqresApiKey,
    testUserName: process.env.TEST_USER_NAME || 'QA Candidate',
    testUserEmail: process.env.TEST_USER_EMAIL || 'qa.candidate@example.com',
    testUserPassword: process.env.TEST_USER_PASSWORD || 'ChangeMe123!',
  };
}

export function hasConfiguredReqResKey(key: string): boolean {
  return key.length > 0 && !key.includes('your_reqres_api_key') && !key.includes('REPLACE_WITH');
}