import path from 'path';
import dotenv from 'dotenv';
import { defineConfig, devices } from '@playwright/test';

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const aeBaseUrl = process.env.AE_BASE_URL || 'https://automationexercise.com';
const headless = process.env.HEADLESS !== 'false';

export default defineConfig({
  testDir: '.',
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : 3,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],
  use: {
    baseURL: aeBaseUrl,
    headless,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'ui-chromium',
      testDir: './ui-tests',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'ui-firefox',
      testDir: './ui-tests',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'api-tests',
      testDir: './api-tests',
      use: {},
    },
    {
      name: 'hybrid-tests',
      testDir: './hybrid-tests',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});