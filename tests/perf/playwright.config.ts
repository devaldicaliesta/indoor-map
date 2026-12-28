import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './specs',
  outputDir: './test-results',
  timeout: 600_000,
  workers: 1,
  reporter: [['list']],
  use: {
    // Instalasi uji memakai CA internal Caddy.
    ignoreHTTPSErrors: true,
    launchOptions: { args: ['--ignore-certificate-errors'] },
  },
  projects: [
    { name: 'seed', testMatch: /seed\.setup\.ts/ },
    { name: 'republish', testMatch: /republish\.setup\.ts/ },
    { name: 'info-points', testMatch: /info-points\.setup\.ts/, grep: /seed:/ },
    { name: 'info-points-check', testMatch: /info-points\.setup\.ts/, grep: /check:/ },
    {
      name: 'recording',
      testMatch: /recording(-admin)?\.setup\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: [
            '--use-angle=swiftshader',
            '--enable-unsafe-swiftshader',
            '--ignore-gpu-blocklist',
          ],
        },
      },
    },
    { name: 'logins', testMatch: /logins\.setup\.ts/ },
    { name: 'perf', testMatch: /\.perf\.ts/, use: { ...devices['Desktop Chrome'] } },
  ],
});
