import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { sql } from '../../../support/license';

const shot = (name: string) => `evidence/T-607/${name}.png`;

// Balasan gateway (deploy/Caddyfile) saat layanan penuh.
const BUSY = {
  status: 503,
  headers: { 'Content-Type': 'application/json', 'Retry-After': '5' },
  body: JSON.stringify({
    code: 'server_busy',
    message: 'Server sedang sibuk. Coba lagi sebentar lagi.',
  }),
};

test.describe('T-607 Server sibuk', () => {
  test('TC-LOAD-15: simpan lokasi ditolak 503, isian tetap ada, lalu tersimpan saat dicoba lagi', async ({
    page,
    loginAs,
    fullVenue,
  }) => {
    await loginAs('admin');
    await new AdminShell(page).selectVenue(fullVenue.name);
    await page.goto('/locations');
    await page
      .getByRole('row')
      .filter({ hasText: 'Radiologi' })
      .getByRole('button', { name: 'Ubah' })
      .click();
    const sheet = page.getByRole('dialog');
    const description = sheet.getByLabel(/^Deskripsi \(/);
    await description.fill('Lantai dasar, dekat IGD.');

    await page.route('**/rest/v1/rpc/save_location*', (route) => route.fulfill(BUSY));
    await sheet.getByRole('button', { name: 'Simpan lokasi' }).click();
    await expect(sheet.getByText('Server sedang sibuk. Coba lagi sebentar lagi.')).toBeVisible();
    await expect(description).toHaveValue('Lantai dasar, dekat IGD.');
    await page.screenshot({ path: shot('01-admin-simpan-ditolak') });

    await page.unroute('**/rest/v1/rpc/save_location*');
    await sheet.getByRole('button', { name: 'Simpan lokasi' }).click();
    await expect(page.getByText('Lokasi disimpan')).toBeVisible();
    expect(
      sql(`select description from public.locations where id = '${fullVenue.ids.radiology}'`),
    ).toBe('Lantai dasar, dekat IGD.');
  });
});
