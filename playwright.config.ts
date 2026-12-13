import { defineConfig, devices } from '@playwright/test';

// Central Playwright configuration.
// Docs: https://playwright.dev/docs/test-configuration
export default defineConfig({
  testDir: './tests',
  timeout: 30_000,                 // max time one test can run
  expect: { timeout: 5_000 },      // max time for an expect() assertion
  fullyParallel: true,
  retries: 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: true,                // set false (or `npm run test:headed`) to watch it run
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    // SLOWMO=800 npx playwright test --headed --workers=1  -> watch it run slowly
    launchOptions: { slowMo: Number(process.env.SLOWMO) || 0 },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
