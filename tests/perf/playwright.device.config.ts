import { defineConfig } from '@playwright/test';
import type { DeviceOptions } from './specs/device-fixtures';
import { TARGETS } from './src/targets';

export default defineConfig<object, DeviceOptions>({
  testDir: './specs',
  testMatch: /\.device\.ts/,
  outputDir: './test-results',
  timeout: 10 * 60_000,
  workers: 1,
  retries: 0,
  reporter: [['list'], ['json', { outputFile: 'results/perangkat/hasil.json' }]],
  projects: [
    ...Object.keys(TARGETS).map((name) => ({ name, use: { target: name } })),
    { name: 'simulator', testMatch: /\.simulator\.ts/ },
  ],
});
