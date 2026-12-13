import type { Venue } from '@indoor/domain';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';

const shot = (name: string) => `evidence/T-546/${name}.png`;

test.describe('T-546 Pintu masuk venue', () => {
  test('TC-MPX-06 pintu masuk dan drop-off di info Visitor dengan tautan Google Maps', async ({
    page,
    browser,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    const { venue } = publishedVenue;
    await loginAs('admin');
    await new AdminShell(page).selectVenue(venue.name);
    await page.goto('/settings?tab=entrances');
    await expect(page.getByText('Belum ada pintu masuk atau titik drop-off.')).toBeVisible();

    await page.getByRole('button', { name: 'Tambah titik' }).click();
    await page.getByLabel('Nama').nth(0).fill('Lobi Utama');
    await page.getByLabel('Koordinat').nth(0).fill('-6.175400, 106.827200');
    await page.getByRole('button', { name: 'Tambah titik' }).click();
    await page.getByRole('combobox', { name: 'Jenis' }).nth(1).click();
    await page.getByRole('option', { name: 'Titik drop-off' }).click();
    await page.getByLabel('Nama').nth(1).fill('Drop-off IGD');
    await page.getByLabel('Koordinat').nth(1).fill('dekat lobi');

    // Koordinat yang bukan "lat, lng" ditolak sebelum disimpan.
    await page.getByRole('button', { name: 'Simpan pintu masuk' }).click();
    await expect(page.getByRole('alert')).toHaveText(
      'Tempel koordinat seperti -6.175400, 106.827200.',
    );
    await page.getByLabel('Koordinat').nth(1).fill('-6.1757, 106.8275');
    await expect(page.getByRole('link', { name: 'Periksa di Google Maps' }).nth(1)).toHaveAttribute(
      'href',
      'https://www.google.com/maps/dir/?api=1&destination=-6.175700%2C106.827500',
    );
    await page.getByRole('button', { name: 'Simpan pintu masuk' }).click();
    await expect(page.getByText('Pintu masuk disimpan.', { exact: false })).toBeVisible();
    await page.screenshot({ path: shot('01-admin-pintu-masuk') });

    const venueId = venue.id as Venue['id'];
    expect((await superAdmin.displaySettings.get(venueId)).entrances).toEqual([
      { kind: 'entrance', name: 'Lobi Utama', coordinates: [106.8272, -6.1754] },
      { kind: 'dropoff', name: 'Drop-off IGD', coordinates: [106.8275, -6.1757] },
    ]);
    await superAdmin.publications.publish(venueId);

    const visitor = await browser.newPage({
      baseURL: env.visitorUrl,
      viewport: { width: 1280, height: 800 },
    });
    await visitor.goto(`/v/${venueId}`);
    await visitor.getByRole('button', { name: 'Informasi peta' }).click();
    const dialog = visitor.getByRole('dialog');
    const entrances = dialog.getByRole('region', { name: 'Pintu masuk dan drop-off' });
    const lobby = entrances.getByRole('link', { name: /Arah ke Lobi Utama di Google Maps/ });
    await expect(lobby).toHaveAttribute(
      'href',
      'https://www.google.com/maps/dir/?api=1&destination=-6.175400%2C106.827200',
    );
    await expect(lobby).toHaveAttribute('target', '_blank');
    await expect(
      entrances.getByRole('link', { name: /Arah ke Drop-off IGD di Google Maps/ }),
    ).toHaveAttribute(
      'href',
      'https://www.google.com/maps/dir/?api=1&destination=-6.175700%2C106.827500',
    );
    await expect(entrances.getByText('Drop-off', { exact: true })).toBeVisible();
    await visitor.screenshot({ path: shot('02-visitor-info-id') });

    await visitor.close();

    // Perangkat berbahasa Inggris: teks lewat i18next.
    const english = await browser.newPage({
      baseURL: env.visitorUrl,
      viewport: { width: 1280, height: 800 },
      locale: 'en-US',
    });
    await english.goto(`/v/${venueId}`);
    await english.getByRole('button', { name: 'Map information' }).click();
    await expect(
      english
        .getByRole('region', { name: 'Entrances and drop-off' })
        .getByRole('link', { name: /Directions to Lobi Utama in Google Maps/ }),
    ).toBeVisible();
    await english.screenshot({ path: shot('03-visitor-info-en') });
    await english.close();
  });
});
