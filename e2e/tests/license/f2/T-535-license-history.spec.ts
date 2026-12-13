import { expect, test } from '../../../fixtures';
import { DataTablePage } from '../../../pages/data-table';
import { currentLicenseId, devLicenseFile, restoreLicense, sql } from '../../../support/license';

const shot = (name: string) => `evidence/T-535/${name}.png`;

test.describe.configure({ mode: 'serial' });

test.describe('T-535 Riwayat lisensi', () => {
  let original = '';

  test.beforeAll(() => {
    original = currentLicenseId();
  });

  test.afterAll(() => {
    restoreLicense(original);
  });

  test('lisensi baru berlaku, lisensi lama tercatat digantikan, riwayat bisa dicari sendiri', async ({
    page,
    loginAs,
    superAdmin,
  }) => {
    const previousId = sql(`select license_id from public.licenses where id = '${original}'`);
    const license = await devLicenseFile({ plan: 'enterprise' });
    await superAdmin.license.activateManual(license);

    await loginAs('super_admin');
    await page.goto('/license');
    const history = new DataTablePage(page, 'Riwayat lisensi');
    await history.ready();
    const latest = history.rows.first();
    await expect(latest).toContainText(license.licenseId);
    await expect(latest).toContainText('Berkas manual');
    await expect(latest).toContainText('enterprise');
    await expect(latest).toContainText('Berlaku');
    const replaced = history.rows.filter({ hasText: previousId });
    await expect(replaced.first()).toContainText('Digantikan');
    await expect(history.rows.filter({ hasText: 'Berlaku' })).toHaveCount(1);
    await history.root.scrollIntoViewIfNeeded();
    await page.screenshot({ path: shot('01-riwayat-lisensi') });

    await history.searchFor(license.licenseId);
    await history.expectTotal(1);
    await expect(history.rows).toHaveCount(1);
    // Pencarian riwayat tidak ikut menyaring tabel kuota di halaman yang sama.
    await expect(new DataTablePage(page, 'Kuota lisensi').search).toHaveValue('');
    await page.screenshot({ path: shot('02-riwayat-dicari') });
  });
});
