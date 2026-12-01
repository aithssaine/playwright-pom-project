import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { trace: 'on-first-retry', screenshot: 'only-on-failure' },

  projects: [
    // Producteur du token (API)
    {
      name: 'setup-api',
      testMatch: /api\.setup\.ts$/,
      use: { baseURL: env.apiUrl },
    },
    // Producteur de la session (UI)
    {
      name: 'setup-ui',
      testMatch: /ui\.setup\.ts$/,
      use: { ...devices['Desktop Chrome'], baseURL: env.uiUrl },
    },
    // Consommateurs du token
    {
      name: 'api',
      testDir: './tests/api',
      dependencies: ['setup-api'],
      use: { baseURL: env.apiUrl },
    },
    // Consommateurs de la session
    {
      name: 'ui',
      testDir: './tests/ui',
      dependencies: ['setup-ui'],
      use: {
        ...devices['Desktop Chrome'],
        baseURL: env.uiUrl,
        storageState: '.auth/user.json',
      },
    },
  ],
});
