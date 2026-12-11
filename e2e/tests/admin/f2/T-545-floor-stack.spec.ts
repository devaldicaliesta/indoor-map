import type { Venue } from '@indoor/domain';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';

const shot = (name: string) => `evidence/T-545/${name}.png`;

test.describe('T-545 Warna kategori dan lantai bertumpuk', () => {
  test('TC-MPX-05 jarak dan kepekatan lantai bertumpuk diatur di Pengaturan, tampil di Visitor 3D setelah publish', async ({
    page,
    browser,
    loginAs,
    superAdmin,
    fullVenue,
  }) => {
    const venueId = fullVenue.venueId as Venue['id'];
    await loginAs('admin');
    await new AdminShell(page).selectVenue(fullVenue.name);
    await page.goto('/settings');
    await page.getByRole('tab', { name: 'Tampilan' }).click();

    const enable = page.getByRole('checkbox', { name: 'Tampilkan lantai di atas lantai aktif' });
    const gap = page.getByLabel('Jarak antarlantai (m)');
    await expect(enable).not.toBeChecked();
    await expect(gap).toBeDisabled();
    await enable.check();

    // Validasi: jarak di luar 0–20 m ditolak dengan pesan cara memperbaiki.
    await gap.fill('25');
    await page.getByRole('button', { name: 'Simpan tampilan' }).click();
    await expect(page.locator('#stack-gap-error')).toHaveText(/0 sampai 20 m/);

    await gap.fill('3,5');
    await page.getByRole('combobox', { name: 'Kepekatan lantai lain' }).click();
    await page.getByRole('option', { name: '40%' }).click();

    // Pratinjau 3D memakai isian yang belum disimpan.
    const preview = page.getByTestId('display-preview-map');
    await page.getByRole('button', { name: '3D', exact: true }).click();
    await expect(preview).toHaveAttribute('data-stack', /^[1-9]/, { timeout: 15_000 });
    await page.screenshot({ path: shot('01-pengaturan-pratinjau-3d'), fullPage: true });

    await page.getByRole('button', { name: 'Simpan tampilan' }).click();
    await expect(page.getByText('Tampilan disimpan')).toBeVisible();
    const settings = await superAdmin.displaySettings.get(venueId);
    expect(settings.stack).toEqual({ enabled: true, gapM: 3.5, opacity: 0.4 });

    await superAdmin.publications.publish(venueId);
    const published = await superAdmin.snapshots.latest(venueId);
    expect(published.venue.display.stack).toEqual({ gapM: 3.5, opacity: 0.4 });

    const visitor = await browser.newPage({
      baseURL: env.visitorUrl,
      viewport: { width: 1280, height: 800 },
    });
    await visitor.goto(`/v/${venueId}`);
    const map = visitor.getByTestId('venue-map');
    await expect(map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
    const mode3d = visitor.getByRole('button', { name: '3D', exact: true });
    if ((await mode3d.getAttribute('aria-pressed')) === 'true') {
      await visitor.getByRole('button', { name: '2D', exact: true }).click();
    }
    // 2D tidak membayar biaya ekstrusi: lantai bertumpuk kosong.
    await expect(map).toHaveAttribute('data-stack', '0');
    await mode3d.click();
    await expect(map).toHaveAttribute('data-stack', /^[1-9]/);
    await expect(map).toHaveAttribute('data-camera', 'idle');
    await visitor.screenshot({ path: shot('02-visitor-3d-bertumpuk') });

    // Dimatikan lagi: setelah publish, Visitor 3D kembali hanya lantai aktif.
    await enable.uncheck();
    await page.getByRole('button', { name: 'Simpan tampilan' }).click();
    await expect(page.getByText('Tampilan disimpan').first()).toBeVisible();
    await superAdmin.publications.publish(venueId);
    await visitor.reload();
    await expect(map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
    if ((await mode3d.getAttribute('aria-pressed')) !== 'true') await mode3d.click();
    await expect(map).toHaveAttribute('data-stack', '0');
    await expect(map).toHaveAttribute('data-camera', 'idle');
    await visitor.screenshot({ path: shot('03-visitor-3d-mati') });
    await visitor.close();
  });
});
