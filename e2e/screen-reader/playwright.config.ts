import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: '*.reader.ts',
  outputDir: '../test-results/pembaca-layar-gagal',
  timeout: 15 * 60_000,
  workers: 1,
  retries: 0,
  reporter: [['list']],
});
