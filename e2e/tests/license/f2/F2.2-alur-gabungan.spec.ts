import { totpCode } from '@indoor/data/testing/totp';
import type { Page } from '@playwright/test';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { DataTablePage } from '../../../pages/data-table';
import { inviteUser } from '../../../support/auth-users';
import { currentLicenseId, devLicenseFile, restoreLicense, sql } from '../../../support/license';
import { countMails, waitForMail } from '../../../support/mailpit';
import { enroll, signInAs } from '../../../support/mfa';
import { backup, clearHealth, report } from '../../../support/server-health';

const shot = (name: string) => `evidence/F2.2/${name}.png`;
const DAY_MS = 86_400_000;
const REMINDER = 'Lisensi PanduArah berakhir dalam 7 hari';

async function capture(page: Page, name: string) {
  await expect(page.locator('[data-slot="skeleton"]')).toHaveCount(0);
  await page.screenshot({ path: shot(name), animations: 'disabled' });
}

// Kewajiban 2FA, lisensi, dan kesehatan server berlaku untuk seluruh instalasi, jadi spec ini ikut
// proyek serial `license`.
test.describe('F2.2 alur gabungan', () => {
  let license = '';

  const reset = () => {
    sql(`update public.system_settings set mfa_required_roles = '{}' where id`);
    clearHealth();
  };
  test.beforeAll(() => {
    license = currentLicenseId();
    reset();
  });
  test.afterAll(() => {
    restoreLicense(license);
    reset();
  });

  test('2FA wajib → masuk dengan kode TOTP → pengingat lisensi H-7 → backup gagal → log audit', async ({
    page,
    browser,
    loginAs,
    superAdmin,
  }) => {
    test.setTimeout(180_000);
    const user = await inviteUser(superAdmin, `f22-${Date.now().toString(36)}`, 'admin');
    await loginAs('super_admin');

    await test.step('Super Admin mewajibkan 2FA untuk Admin', async () => {
      await page.goto('/settings?tab=system');
      await page.getByRole('checkbox', { name: 'Admin', exact: true }).check();
      await page.getByRole('button', { name: 'Simpan pengaturan' }).click();
      await expect(page.getByText('Pengaturan sistem tersimpan')).toBeVisible();
    });

    await test.step('Lisensi berakhir 7 hari lagi: email ke Super Admin', async () => {
      const before = await countMails(ACCOUNTS.super_admin.email, REMINDER);
      const file = await devLicenseFile({
        validUntil: new Date(Date.now() + 7 * DAY_MS - 60_000).toISOString(),
      });
      await superAdmin.license.activateManual(file);
      expect(sql('select app.license_reminders()')).toBe('7');
      // Tahap yang sama tidak dikirim dua kali.
      expect(sql(`select coalesce(app.license_reminders()::text, '-')`)).toBe('-');
      const mail = await waitForMail(ACCOUNTS.super_admin.email, before + 1, REMINDER);
      expect(mail.subject).toBe(REMINDER);
      const inbox = await browser.newPage();
      await inbox.goto(`${env.mailpitUrl}/view/${mail.id}`);
      await inbox.screenshot({ path: shot('01-email-pengingat-h7'), animations: 'disabled' });
      await inbox.close();
    });

    await test.step('Admin memasang 2FA, lalu masuk lagi dengan kode TOTP', async () => {
      const first = await signInAs(browser, user);
      const { secret } = await enroll(first);
      await first.context().close();

      const admin = await signInAs(browser, user);
      await expect(admin.getByRole('heading', { name: 'Verifikasi dua langkah' })).toBeVisible();
      await capture(admin, '02-minta-kode-totp');
      await admin.getByLabel('Kode 6 digit').fill(totpCode(secret));
      await admin.getByRole('button', { name: 'Verifikasi' }).click();
      await expect(admin.getByRole('button', { name: new RegExp(user.fullName) })).toBeVisible();
      await admin.goto('/venues');
      await expect(admin.getByText(/Lisensi berakhir dalam 7 hari/)).toBeVisible();
      await expect(admin.getByRole('link', { name: 'Kesehatan sistem' })).toHaveCount(0);
      await capture(admin, '03-admin-masuk-banner-lisensi');
      await admin.context().close();
    });

    await test.step('Super Admin melihat peringatan backup gagal', async () => {
      report(62, 60);
      backup(false, 'Berhenti dengan kode 2 saat backup database.');
      backup(false, 'Berhenti dengan kode 2 saat backup database.');
      await page.getByRole('link', { name: 'Kesehatan sistem' }).click();
      await expect(page.getByRole('list', { name: 'Peringatan' })).toContainText(
        'Backup gagal 2 kali berturut-turut',
      );
      await expect(page.getByRole('table', { name: 'Riwayat backup' })).toContainText('Gagal');
      await capture(page, '04-backup-gagal');
    });

    await test.step('Perubahan dan login tercatat di log audit', async () => {
      await page.goto('/settings?tab=audit');
      const audit = new DataTablePage(page, 'Log audit');
      await audit.ready();
      for (const action of ['Pengaturan diubah', 'Lisensi berubah']) {
        await expect(audit.rows.filter({ hasText: action }).first()).toContainText(
          ACCOUNTS.super_admin.name,
        );
      }
      await audit.searchFor(user.fullName);
      await expect(audit.rows.filter({ hasText: '2FA diaktifkan' })).toHaveCount(1);
      await expect(audit.rows.filter({ hasText: 'Masuk' }).first()).toBeVisible();
      await capture(page, '05-log-audit');
    });
  });
});
