import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  timeout: 1200000,
  testDir: './tests',
  headless: false,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 4,
  reporter: [
    ['html'],
    ['allure-playwright']
  ],
  use: {
    baseURL: 'https://www-qa2.autozone.com.br',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    headless: false,
    slowMo: 1000,
    permissions: [],
  },

  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 720 },
      },
    },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 15'] },
    // },
  ],
});
