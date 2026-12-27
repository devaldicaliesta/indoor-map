import { expect, test } from '@playwright/test';
import { perfEnv } from '../env';
import { createAppServer } from '../src/app-server';
import { seeded } from '../support';

const ADMIN = 'http://localhost:4174';

test('rekam jawaban API Admin: masuk, pilih venue, editor peta', async ({ page }) => {
  const dist = process.env.PERF_ADMIN_DIST;
  if (!dist) throw new Error('PERF_ADMIN_DIST wajib diisi (lihat tests/perf/README.md).');
  const { sample } = seeded();
  const { server, listen } = createAppServer({
    mode: 'rekam',
    dist,
    port: 4174,
    apiUrl: perfEnv.apiUrl,
    recordings: 'results/rekaman-admin',
  });
  await listen();
  await page.goto(`${ADMIN}/login`);
  await page.getByLabel('Email').fill(perfEnv.email);
  await page.getByLabel('Password').fill(perfEnv.password);
  await page.getByRole('button', { name: 'Masuk' }).click();
  await page.getByRole('combobox', { name: 'Venue aktif' }).click();
  await page.getByRole('option', { name: sample.name, exact: true }).click();
  await page.waitForLoadState('networkidle');
  await page.goto(`${ADMIN}/map-editor`);
  await expect(page.getByTestId('editor-map')).toHaveAttribute('data-ready', 'true', {
    timeout: 120_000,
  });
  await page.waitForLoadState('networkidle');
  server.close();
});
