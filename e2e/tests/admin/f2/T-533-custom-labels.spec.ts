import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';

const shot = (name: string) => `evidence/T-533/${name}.png`;

test.describe('T-533 Label istilah per venue', () => {
  test('"Lokasi" diganti per venue: menu Admin langsung, Visitor ID/EN setelah publish', async ({
    page,
    browser,
    loginAs,
    publishedVenue,
    superAdmin,
  }) => {
    const { venue } = publishedVenue;
    await loginAs('admin');
    await new AdminShell(page).selectVenue(venue.name);
    const menu = page.getByRole('navigation').first();
    await expect(menu.getByRole('link', { name: 'Lokasi', exact: true })).toBeVisible();

    await page.goto('/settings');
    await page.getByRole('tab', { name: 'Label istilah' }).click();
    const location = page.getByRole('group', { name: 'Lokasi' });
    await expect(location.getByLabel('Bahasa Indonesia')).toHaveAttribute('placeholder', 'Lokasi');
    await page.screenshot({ path: shot('01-label-bawaan'), fullPage: true });

    // Terlalu panjang ditolak per kolom, tidak tersimpan.
    await location.getByLabel('Bahasa Indonesia').fill('Ruang, Layanan, dan Fasilitas Umum');
    await page.getByRole('button', { name: 'Simpan label' }).click();
    await expect(location.getByText('Maksimal 30 karakter.')).toBeVisible();
    await expect(location.getByLabel('Bahasa Indonesia')).toHaveAttribute('aria-invalid', 'true');
    await page.screenshot({ path: shot('02-terlalu-panjang'), fullPage: true });
    expect((await superAdmin.displaySettings.get(venue.id)).labels).toEqual({});

    await location.getByLabel('Bahasa Indonesia').fill('Poli & Ruangan');
    await location.getByLabel('Bahasa Inggris').fill('Clinics & Rooms');
    await page
      .getByRole('group', { name: 'Event & Promo' })
      .getByLabel('Bahasa Indonesia')
      .fill('Agenda');
    await page.getByRole('button', { name: 'Simpan label' }).click();
    await expect(page.getByText('Label istilah disimpan')).toBeVisible();
    expect((await superAdmin.displaySettings.get(venue.id)).labels).toEqual({
      location: { id: 'Poli & Ruangan', en: 'Clinics & Rooms' },
      event: { id: 'Agenda' },
    });

    // Menu Admin dan judul halaman berganti tanpa memuat ulang.
    await expect(menu.getByRole('link', { name: 'Poli & Ruangan', exact: true })).toBeVisible();
    await expect(menu.getByText('Agenda', { exact: true })).toBeVisible();
    await page.screenshot({ path: shot('03-menu-admin'), fullPage: true });
    await menu.getByRole('link', { name: 'Poli & Ruangan', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Poli & Ruangan' })).toBeVisible();
    await page.screenshot({ path: shot('04-halaman-lokasi'), fullPage: true });

    await superAdmin.publications.publish(venue.id);
    const phone = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      locale: 'id-ID',
    });
    await phone.goto(`${env.visitorUrl}/v/${venue.id}`);
    await expect(phone.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
      timeout: 30_000,
    });
    await expect(phone.getByRole('searchbox', { name: 'Cari Poli & Ruangan' })).toBeVisible();
    await expect(phone.getByRole('searchbox', { name: 'Cari Poli & Ruangan' })).toHaveAttribute(
      'placeholder',
      'Cari Poli & Ruangan…',
    );
    await phone.screenshot({ path: shot('05-visitor-id') });

    await phone.goto(`${env.visitorUrl}/v/${venue.id}?lang=en`);
    await expect(phone.getByRole('searchbox', { name: 'Search Clinics & Rooms' })).toBeVisible({
      timeout: 30_000,
    });
    await phone.screenshot({ path: shot('06-visitor-en') });

    // Label dikosongkan: kembali ke istilah bawaan di Admin dan, setelah publish, di Visitor.
    await page.goto('/settings');
    await page.getByRole('tab', { name: 'Label istilah' }).click();
    await location.getByLabel('Bahasa Indonesia').fill('');
    await location.getByLabel('Bahasa Inggris').fill('');
    await page
      .getByRole('group', { name: 'Event & Promo' })
      .getByLabel('Bahasa Indonesia')
      .fill('');
    await page.getByRole('button', { name: 'Simpan label' }).click();
    await expect(page.getByText('Label istilah disimpan')).toBeVisible();
    await expect(menu.getByRole('link', { name: 'Lokasi', exact: true })).toBeVisible();
    await superAdmin.publications.publish(venue.id);
    await phone.goto(`${env.visitorUrl}/v/${venue.id}?lang=id`);
    await expect(phone.getByRole('searchbox', { name: 'Cari lokasi' })).toBeVisible({
      timeout: 30_000,
    });
    await phone.close();
  });
});
