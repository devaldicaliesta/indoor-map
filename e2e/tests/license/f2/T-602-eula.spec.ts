import { writeFileSync } from 'node:fs';
import { EULA_VERSION } from '@indoor/domain';
import type { Page } from '@playwright/test';
import { expect, test } from '../../../fixtures';
import { DataTablePage } from '../../../pages/data-table';
import { freshInstallation } from '../../../support/fresh-installation';
import { devLicenseFile, sql } from '../../../support/license';

const shot = (name: string) => `evidence/T-602/${name}.png`;

test.describe.configure({ mode: 'serial' });

async function capture(page: Page, name: string) {
  await page.screenshot({ path: shot(name), fullPage: true });
}

test.describe('T-602 Persetujuan EULA saat aktivasi', () => {
  test('TC-KOM-03: aktivasi pertama wajib menyetujui EULA; persetujuan tercatat di audit', async ({
    page,
    superAdmin,
  }) => {
    test.setTimeout(120_000);
    // Berkas dari Super Admin seed dibuat sebelum akunnya dinonaktifkan.
    const refusedFile = await devLicenseFile();
    const license = await devLicenseFile({ client: 'RS EULA E2E' });
    const email = `eula-${Date.now().toString(36)}@e2e.test`;
    const restore = freshInstallation(email);
    try {
      await page.goto('/login');
      await expect(page).toHaveURL(/\/aktivasi$/);
      const consent = page.getByRole('region', { name: 'Teks EULA' });
      await expect(
        page.getByRole('heading', {
          name: `Perjanjian Lisensi Pengguna Akhir (EULA) versi ${EULA_VERSION}`,
        }),
      ).toBeVisible();
      await expect(consent).toContainText('3. Larangan');
      await expect(consent).toContainText('9. Batas tanggung jawab');
      await page.getByRole('tab', { name: 'Unggah berkas' }).click();
      const path = test.info().outputPath('lisensi-eula.json');
      writeFileSync(path, JSON.stringify(license));
      await page.getByLabel('Berkas lisensi (.json)').setInputFiles(path);
      const install = page.getByRole('button', { name: 'Pasang lisensi' });
      await expect(install).toBeDisabled();
      await capture(page, '01-eula-belum-disetujui');

      // Server tetap menolak tanpa persetujuan, walau tombol di UI dilewati.
      const refused = await superAdmin.license.activateManual(refusedFile).catch((e: unknown) => e);
      expect(String(refused)).toContain(`EULA) versi ${EULA_VERSION}`);

      await consent.evaluate((element) => element.scrollTo(0, element.scrollHeight));
      await page.getByLabel(/Saya telah membaca dan menyetujui EULA ini/).check();
      await expect(install).toBeEnabled();
      await capture(page, '02-eula-disetujui');
      await install.click();

      await expect(page.getByRole('heading', { name: 'Buat Super Admin pertama' })).toBeVisible();
      expect(
        sql(`select version || '|' || licensee || '|' || license_id from public.eula_acceptances`),
      ).toBe(`${EULA_VERSION}|RS EULA E2E|${license.licenseId}`);
      await page.getByLabel('Nama lengkap').fill('Penyetuju EULA');
      await page.getByLabel('Email').fill(email);
      await page.getByLabel('Password', { exact: true }).fill('Rahasia-Eula-1');
      await page.getByLabel('Ulangi password').fill('Rahasia-Eula-1');
      await page.getByRole('button', { name: 'Buat Super Admin' }).click();
      await expect(page).not.toHaveURL(/\/aktivasi/);

      await page.goto('/settings?tab=audit');
      const audit = new DataTablePage(page, 'Log audit');
      await audit.ready();
      await audit.check('Aksi', ['EULA disetujui']);
      const row = audit.rows.filter({ hasText: license.licenseId });
      await expect(row).toHaveCount(1);
      await expect(row).toContainText(`Versi ${EULA_VERSION} · RS EULA E2E`);
      await capture(page, '03-log-audit-eula');

      // Sudah disetujui: pemasangan lisensi berikutnya tidak meminta lagi.
      await page.goto('/aktivasi');
      await expect(page.getByRole('heading', { name: 'Pasang lisensi baru' })).toBeVisible();
      await expect(page.getByRole('region', { name: 'Teks EULA' })).toHaveCount(0);
      await page.getByRole('tab', { name: 'Unggah berkas' }).click();
      await expect(page.getByRole('button', { name: 'Pasang lisensi' })).toBeEnabled();
      await capture(page, '04-lisensi-berikutnya-tanpa-eula');
    } finally {
      restore();
    }
  });
});
