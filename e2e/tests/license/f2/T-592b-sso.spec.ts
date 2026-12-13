import type { Browser, Page } from '@playwright/test';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { sql } from '../../../support/license';
import { IDP_METADATA_URL, IDP_PASSWORD, SSO_DOMAIN } from '../../../support/sso-idp/idp';

const shot = (name: string) => `evidence/T-592/${name}.png`;

// Penyedia SSO berlaku untuk seluruh instalasi (tombol SSO di halaman masuk), jadi spec ini ikut
// proyek serial `license`. IdP uji (Keycloak + OpenLDAP) dijalankan e2e/support/sso-idp/start.sh.
test.describe.configure({ mode: 'serial' });

async function capture(page: Page, name: string) {
  await expect(page.locator('[data-slot="skeleton"]')).toHaveCount(0);
  await page.screenshot({ path: shot(name), fullPage: true, animations: 'disabled' });
}

function removeSsoData() {
  sql(`delete from auth.users where email like '%@${SSO_DOMAIN}';
       delete from auth.sso_providers where id in
         (select sso_provider_id from auth.sso_domains where domain = '${SSO_DOMAIN}')`);
}

/** Masuk lewat SSO di konteks baru: Admin → IdP (akun direktori LDAP) → kembali ke Admin. */
async function ssoSignIn(browser: Browser, email: string, uid: string, evidence?: string) {
  const page = await (await browser.newContext()).newPage();
  await page.goto('/login');
  await page.getByRole('button', { name: 'Masuk dengan SSO' }).click();
  await page.getByLabel('Email kantor').fill(email);
  await page.getByRole('button', { name: 'Lanjut ke SSO' }).click();
  await page.waitForURL(/\/realms\/kampus\//);
  await page.locator('#username').fill(uid);
  await page.locator('#password').fill(IDP_PASSWORD);
  if (evidence) await capture(page, evidence);
  await page.locator('#kc-login').click();
  return page;
}

test.describe('T-592b SSO Admin lewat SAML', () => {
  test.beforeAll(async () => {
    const response = await fetch(IDP_METADATA_URL).catch(() => null);
    if (!response?.ok) {
      throw new Error(
        `IdP uji tidak berjalan (${IDP_METADATA_URL}). Jalankan e2e/support/sso-idp/start.sh.`,
      );
    }
    removeSsoData();
  });
  test.afterAll(removeSsoData);

  test('TC-OPS-08: akun LDAP lewat IdP masuk dengan role terpetakan; tanpa pemetaan ditolak', async ({
    page,
    browser,
    loginAs,
  }) => {
    test.setTimeout(180_000);
    const metadata = await (await fetch(IDP_METADATA_URL)).text();

    // ---- Super Admin menambah penyedia dari metadata IdP ----
    await loginAs('super_admin');
    await page.goto('/settings?tab=sso');
    await expect(page.getByText('Belum ada penyedia SSO')).toBeVisible();
    await page.getByRole('button', { name: 'Tambah penyedia' }).click();
    const providerDialog = page.getByRole('dialog', { name: 'Tambah penyedia SSO' });
    await providerDialog.getByLabel('Metadata IdP (XML)').fill(metadata);
    await providerDialog.getByLabel('Domain email').fill(SSO_DOMAIN);
    await capture(page, 'sso-01-tambah-penyedia');
    await providerDialog.getByRole('button', { name: 'Tambah penyedia' }).click();
    await expect(providerDialog).toBeHidden();
    const providers = page.getByRole('table', { name: 'Penyedia SSO' });
    await expect(providers.getByRole('row', { name: new RegExp(SSO_DOMAIN) })).toContainText(
      'realms/kampus',
    );

    // ---- Mendaftarkan Sari (direktori LDAP) sebagai Editor ----
    await page.getByRole('button', { name: 'Daftarkan akun SSO' }).click();
    const accountDialog = page.getByRole('dialog', { name: 'Daftarkan akun SSO' });
    await accountDialog.getByLabel('Nama lengkap').fill('Sari Wulandari');
    await accountDialog.getByLabel('Email').fill(`sari@${SSO_DOMAIN}`);
    await accountDialog.getByRole('combobox', { name: 'Role' }).click();
    await page.getByRole('option', { name: 'Editor' }).click();
    await capture(page, 'sso-02-daftarkan-akun');
    await accountDialog.getByRole('button', { name: 'Daftarkan' }).click();
    await expect(accountDialog).toBeHidden();
    const accounts = page.getByRole('table', { name: 'Akun SSO' });
    await expect(accounts.getByRole('row', { name: /Sari Wulandari/ })).toContainText(
      'Belum pernah',
    );

    // Email di luar domain penyedia tidak bisa didaftarkan.
    await page.getByRole('button', { name: 'Daftarkan akun SSO' }).click();
    await accountDialog.getByLabel('Nama lengkap').fill('Tamu');
    await accountDialog.getByLabel('Email').fill('tamu@lain.test');
    await accountDialog.getByRole('button', { name: 'Daftarkan' }).click();
    await expect(accountDialog.getByRole('alert')).toContainText('belum punya penyedia SSO');
    await accountDialog.getByRole('button', { name: 'Batal' }).click();
    await capture(page, 'sso-03-pengaturan-sso');

    // ---- Sari masuk lewat IdP dengan akun direktori dan mendapat role Editor ----
    const sari = await ssoSignIn(browser, `sari@${SSO_DOMAIN}`, 'sari', 'sso-04-login-idp');
    await expect(new AdminShell(sari).accountButton('Sari Wulandari')).toBeVisible();
    await expect(sari).not.toHaveURL(/\/login/);
    await sari.goto('/locations');
    await expect(sari.getByRole('table', { name: 'Lokasi' })).toBeVisible();
    await capture(sari, 'sso-05-masuk-sebagai-editor');
    // Editor tidak melihat Pengaturan Sistem/SSO; role datang dari Admin, bukan dari IdP.
    await sari.goto('/settings');
    await expect(sari.getByRole('tab', { name: 'SSO' })).toHaveCount(0);
    await sari.context().close();

    // ---- Budi ada di direktori tetapi belum didaftarkan: ditolak server ----
    const budi = await ssoSignIn(browser, `budi@${SSO_DOMAIN}`, 'budi');
    await expect(budi).toHaveURL(/\/login/);
    await expect(budi.getByRole('alert')).toContainText('belum didaftarkan di Admin');
    await capture(budi, 'sso-06-akun-tanpa-pemetaan-ditolak');
    await budi.context().close();
    expect(
      sql(`select count(*) from auth.users where email = 'budi@${SSO_DOMAIN}'`),
      'Akun tanpa pemetaan tidak dibuat',
    ).toBe('0');

    // ---- Daftar akun menunjukkan login pertama; penyedia dengan akun tidak bisa dihapus ----
    await page.reload();
    await expect(accounts.getByRole('row', { name: /Sari Wulandari/ })).not.toContainText(
      'Belum pernah',
    );
    await providers.getByRole('button', { name: 'Hapus' }).click();
    const removeDialog = page.getByRole('dialog');
    await removeDialog.getByRole('button', { name: 'Hapus penyedia' }).click();
    await expect(removeDialog.getByRole('alert')).toContainText('Masih ada 1 akun SSO');
    await capture(page, 'sso-07-penyedia-masih-dipakai');

    // ---- Semua perubahan tercatat di log audit ----
    await page.goto('/settings?tab=audit');
    await expect(page.getByText('Penyedia SSO ditambah').first()).toBeVisible();
    await expect(page.getByText('Akun SSO didaftarkan').first()).toBeVisible();
    await capture(page, 'sso-08-audit');
  });
});
