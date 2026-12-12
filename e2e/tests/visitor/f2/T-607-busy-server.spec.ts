import { expect, test } from '../../../fixtures';

const shot = (name: string) => `evidence/T-607/${name}.png`;

test.describe('T-607 Server sibuk', () => {
  test('TC-LOAD-15: snapshot ditolak 503 berulang, Visitor mencoba lagi lalu memberi tahu server sibuk', async ({
    page,
    publishedVenue,
  }) => {
    test.setTimeout(120_000);
    let attempts = 0;
    await page.route('**/snapshots/*/latest.json', (route) => {
      attempts += 1;
      return route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: '{"code":"server_busy","message":"Server sedang sibuk. Coba lagi sebentar lagi."}',
      });
    });
    await page.goto(`/v/${publishedVenue.venue.id}`);
    // Jeda bertahap 1, 2, 4, 8, 16 s (±50%) sebelum menyerah: maksimal ±46 s.
    await expect(page.getByRole('heading', { name: 'Server sedang sibuk' })).toBeVisible({
      timeout: 60_000,
    });
    // Satu permintaan awal (pramuat HTML) ditambah lima percobaan ulang.
    expect(attempts).toBeGreaterThanOrEqual(6);
    await page.screenshot({ path: shot('02-visitor-server-sibuk') });

    // Server pulih: tombol coba lagi langsung membuka peta.
    await page.unroute('**/snapshots/*/latest.json');
    await page.getByRole('button', { name: 'Coba lagi' }).click();
    await expect(page.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
      timeout: 30_000,
    });
  });
});
