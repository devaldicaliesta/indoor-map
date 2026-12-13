import { devices, expect, type Page, test } from '@playwright/test';
import { perfEnv } from '../env';
import { seeded } from '../support';

// Service worker hanya ada di build produksi, jadi perilaku "server sibuk" untuk pengunjung yang
// pernah membuka peta diuji di paket instalasi, bukan di server dev E2E (TC-LOAD-15).
test.use({ ...devices['Pixel 7'], ignoreHTTPSErrors: true });

async function mapReady(page: Page, url: string) {
  await page.goto(url, { waitUntil: 'commit' });
  await page.waitForFunction(
    () =>
      document.querySelector('[data-testid="venue-map"]')?.getAttribute('data-ready') === 'true',
    undefined,
    { timeout: 60_000 },
  );
}

test('pengunjung lama tetap melihat peta tersimpan saat server menjawab 503', async ({
  context,
  page,
}) => {
  const url = `${perfEnv.visitorUrl}/v/${seeded().sample.venueId}?lang=id`;
  await mapReady(page, url);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  // Kunjungan kedua lewat service worker menyimpan snapshot ke cache.
  const second = await context.newPage();
  await mapReady(second, url);
  await second.close();

  let rejected = 0;
  await context.route('**/snapshots/**/latest.json', (route) => {
    rejected++;
    return route.fulfill({
      status: 503,
      headers: { 'Retry-After': '5', 'Access-Control-Allow-Origin': '*' },
      contentType: 'application/json',
      body: JSON.stringify({ code: 'server_busy', message: 'Server sedang sibuk.' }),
    });
  });
  const busy = await context.newPage();
  await mapReady(busy, url);
  expect(rejected).toBeGreaterThan(0);
  await expect(busy.getByRole('heading', { name: 'Server sedang sibuk' })).toHaveCount(0);
  await busy.screenshot({ path: '../../e2e/evidence/T-607/03-visitor-snapshot-tersimpan.png' });
});
