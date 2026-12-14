import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  outputDir: './capturas/test-results',
  use: { baseURL: 'http://localhost:3000' },
  webServer: { command: 'npx --yes serve site -l 3000', url: 'http://localhost:3000', reuseExistingServer: true },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'movil', use: { ...devices['iPhone 14'], defaultBrowserType: 'chromium' } },
  ],
});
