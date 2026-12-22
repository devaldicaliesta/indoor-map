import { totpCode } from '@indoor/data/testing/totp';
import type { Browser, Page } from '@playwright/test';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { DataTablePage } from '../../../pages/data-table';
import { LoginPage } from '../../../pages/login-page';
import { type InvitedUser, inviteUser } from '../../../support/auth-users';
import { sql } from '../../../support/license';
import { waitForMail } from '../../../support/mailpit';
import { enroll, signInAs } from '../../../support/mfa';

const shot = (name: string) => `evidence/T-592/${name}.png`;

// Kewajiban 2FA berlaku untuk semua pengguna role itu, jadi spec ini ikut proyek serial yang
// berjalan setelah proyek lain (akun seed Editor tidak boleh terkunci di tengah test paralel).
test.describe.configure({ mode: 'serial' });

async function capture(page: Page, name: string) {
  await expect(page.locator('[data-slot="skeleton"]')).toHaveCount(0);
  // Dialog dan menu memudar masuk/keluar; tanpa menunggu, gambar menangkap keduanya setengah jadi.
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
  await page.screenshot({ path: shot(name), fullPage: true });
}

/** Meminta tautan "Lupa password?" lalu membukanya di konteks baru, seperti dari email. */
async function openResetLink(browser: Browser, email: string, expectedMails: number) {
  const page = await (await browser.newContext()).newPage();
  await page.goto('/forgot-password');
  await page.getByLabel('Email').fill(email);
  await page.getByRole('button', { name: 'Kirim tautan reset' }).click();
  await expect(page.getByRole('status')).toContainText(`Jika ${email} terdaftar`);
  await page.goto((await waitForMail(email, expectedMails)).link);
  return page;
}

async function saveNewPassword(page: Page, password: string) {
  await expect(page.getByRole('heading', { name: 'Buat password baru' })).toBeVisible();
  await page.getByLabel('Password baru', { exact: true }).fill(password);
  await page.getByLabel('Ulangi password baru').fill(password);
  await page.getByRole('button', { name: 'Simpan password' }).click();
  await expect(page).toHaveURL(/\/login$/);
}

test.describe('T-592a Verifikasi dua langkah Admin', () => {
  let user: InvitedUser;

  test.beforeAll(async () => {
    sql(`update public.system_settings set mfa_required_roles = '{}' where id`);
  });
  test.afterAll(() => {
    sql(`update public.system_settings set mfa_required_roles = '{}' where id`);
  });

  test('TC-OPS-06: 2FA wajib untuk role, kode salah ditolak, kode cadangan hanya sekali', async ({
    page,
    browser,
    loginAs,
    superAdmin,
  }) => {
    test.setTimeout(180_000);
    user = await inviteUser(superAdmin, 't592', 'editor');

    // ---- Super Admin mewajibkan 2FA untuk Editor ----
    await loginAs('super_admin');
    await page.goto('/settings?tab=system');
    const editorBox = page.getByRole('checkbox', { name: 'Editor' });
    await editorBox.check();
    await capture(page, '01-pengaturan-wajib-2fa');
    await page.getByRole('button', { name: 'Simpan pengaturan' }).click();
    await expect(page.getByText('Pengaturan sistem tersimpan')).toBeVisible();
    // Super Admin tanpa 2FA tidak bisa mewajibkan role-nya sendiri.
    await page.getByRole('checkbox', { name: 'Super Admin' }).check();
    await page.getByRole('button', { name: 'Simpan pengaturan' }).click();
    await expect(page.getByText('Aktifkan verifikasi dua langkah untuk akun Anda')).toBeVisible();

    // ---- Editor: password saja tidak membuka Admin; pasang aplikasi autentikator ----
    const editor = await signInAs(browser, user);
    const first = await enroll(editor, () => capture(editor, '02-pasang-2fa'));
    await capture(editor, '03-kode-cadangan');
    await editor.getByRole('button', { name: 'Sudah saya simpan' }).click();
    await expect(editor.getByRole('button', { name: new RegExp(user.fullName) })).toBeVisible();

    // ---- Masuk berikutnya: kode salah ditolak, data tidak terbuka tanpa kode ----
    const again = await signInAs(browser, user);
    await expect(again.getByRole('heading', { name: 'Verifikasi dua langkah' })).toBeVisible();
    await again.getByLabel('Kode 6 digit').fill('000000');
    await again.getByRole('button', { name: 'Verifikasi' }).click();
    await expect(again.getByRole('alert')).toContainText('Kode salah');
    await capture(again, '04-kode-salah');
    await again.goto('/venues');
    await expect(again.getByRole('heading', { name: 'Verifikasi dua langkah' })).toBeVisible();

    // ---- Ponsel hilang: kode cadangan melepas aplikasi dan password lama; keduanya dibuat baru ----
    await again.getByRole('button', { name: 'Ponsel hilang? Pakai kode cadangan' }).click();
    await again.getByLabel('Kode cadangan').fill(first.codes[0] ?? '');
    await again.getByRole('button', { name: 'Pakai kode cadangan' }).click();
    await expect(again.getByRole('heading', { name: 'Buat password baru' })).toBeVisible();
    await capture(again, '12-password-baru-setelah-kode-cadangan');
    // Halaman yang ditinggalkan tetap kembali ke sini selama password belum ada.
    await again.goto('/venues');
    const oldPassword = user.password;
    user = { ...user, password: `${oldPassword}-baru` };
    await saveNewPassword(again, user.password);
    const leaked = await signInAs(browser, { ...user, password: oldPassword });
    await expect(leaked.getByRole('alert')).toContainText('Email atau password salah');
    await new LoginPage(again).signIn(user.email, user.password);
    const second = await enroll(again);
    await again.getByRole('button', { name: 'Sudah saya simpan' }).click();
    await expect(again.getByRole('button', { name: new RegExp(user.fullName) })).toBeVisible();

    // ---- Kode cadangan yang sudah dipakai ditolak; kode aplikasi baru diterima ----
    const third = await signInAs(browser, user);
    await third.getByRole('button', { name: 'Ponsel hilang? Pakai kode cadangan' }).click();
    await third.getByLabel('Kode cadangan').fill(first.codes[0] ?? '');
    await third.getByRole('button', { name: 'Pakai kode cadangan' }).click();
    await expect(third.getByRole('alert')).toContainText('sudah pernah dipakai');
    await capture(third, '05-kode-cadangan-ditolak');
    await third.getByRole('button', { name: 'Pakai kode dari aplikasi' }).click();
    await third.getByLabel('Kode 6 digit').fill(totpCode(second.secret));
    await third.getByRole('button', { name: 'Verifikasi' }).click();
    await expect(third.getByRole('button', { name: new RegExp(user.fullName) })).toBeVisible();

    // ---- Keamanan akun: 2FA wajib tidak bisa dimatikan sendiri ----
    await third.getByRole('button', { name: new RegExp(user.fullName) }).click();
    await third.getByRole('menuitem', { name: 'Keamanan akun' }).click();
    const dialog = third.getByRole('dialog', { name: 'Keamanan akun' });
    await expect(dialog).toContainText('Verifikasi dua langkah aktif');
    await expect(dialog).toContainText('Wajib untuk role Anda');
    await expect(dialog).toContainText('Sisa kode cadangan: 10 dari 10');
    await expect(dialog.getByRole('button', { name: 'Matikan' })).toHaveCount(0);
    await capture(third, '06-keamanan-akun');
  });

  test('TC-OPS-07: Super Admin mereset 2FA pengguna dan tercatat di audit', async ({
    page,
    browser,
    loginAs,
  }) => {
    test.setTimeout(120_000);
    await loginAs('super_admin');
    await page.goto('/users');
    const users = new DataTablePage(page, 'Pengguna');
    await users.ready();
    await users.searchFor(user.email);
    await users.expectTotal(1);
    await expect(page.getByRole('row', { name: new RegExp(user.email) })).toContainText('Aktif');

    await page.getByRole('button', { name: `Aksi data akun ${user.fullName}` }).click();
    await page.getByRole('menuitem', { name: 'Reset verifikasi dua langkah…' }).click();
    const dialog = page.getByRole('dialog', {
      name: `Reset verifikasi dua langkah ${user.fullName}?`,
    });
    await expect(page.getByRole('menu')).toHaveCount(0);
    await expect(dialog).toBeVisible();
    await capture(page, '07-konfirmasi-reset');
    await dialog.getByRole('button', { name: 'Reset 2FA' }).click();
    await expect(page.getByText(`Verifikasi dua langkah ${user.fullName} direset`)).toBeVisible();

    await page.goto('/settings?tab=audit');
    const row = page.getByRole('row', { name: /2FA direset/ }).first();
    await expect(row).toContainText(user.fullName);
    await capture(page, '08-log-audit-reset');

    // Password lama dan aplikasi lama tidak berlaku: password baru lewat email, lalu aplikasi baru.
    const old = await signInAs(browser, user);
    await expect(old.getByRole('alert')).toContainText('Email atau password salah');
    const reset = await openResetLink(browser, user.email, 2);
    const password = `${user.password}-lagi`;
    await saveNewPassword(reset, password);
    const editor = await signInAs(browser, { ...user, password });
    await enroll(editor);
  });

  test('TC-OPS-20: 5 kode 2FA salah mengunci 15 menit; pemilik diberi tahu, sesinya tidak putus', async ({
    page,
    browser,
    loginAs,
    superAdmin,
  }) => {
    test.setTimeout(120_000);
    const target = await inviteUser(superAdmin, 't592c', 'editor');
    const owner = await signInAs(browser, target);
    const { secret, codes } = await enroll(owner);
    await owner.getByRole('button', { name: 'Sudah saya simpan' }).click();
    const account = owner.getByRole('button', { name: new RegExp(target.fullName) });
    await expect(account).toBeVisible();

    const guesser = await signInAs(browser, target);
    const verify = async (code: string) => {
      await guesser.getByLabel('Kode 6 digit').fill(code);
      await guesser.getByRole('button', { name: 'Verifikasi' }).click();
    };
    for (let attempt = 1; attempt <= 5; attempt++) {
      const answered = guesser.waitForResponse(/\/factors\/[^/]+\/verify/);
      await verify('000000');
      expect((await answered).status()).toBe(422);
      await expect(guesser.getByRole('alert')).toContainText('Kode salah');
    }
    // Kode yang benar pun ditolak selama terkunci.
    await verify(totpCode(secret));
    await expect(guesser.getByRole('alert')).toContainText('Terlalu banyak percobaan');
    await capture(guesser, '09-kode-terkunci');

    await owner.reload();
    await expect(account).toBeVisible();

    // Email pertama undangan; yang kedua pemberitahuan kunci untuk pemilik akun.
    const notice = await waitForMail(target.email, 2);
    expect(notice.subject).toBe('Kode verifikasi PanduArah salah 5 kali');
    expect(notice.text.replace(/\s+/g, ' ')).toContain('pakai kode cadangan, lalu pasang lagi');
    await page.goto(`${env.mailpitUrl}/view/${notice.id}`);
    await expect(page.getByText(notice.subject).first()).toBeVisible();
    await capture(page, '09b-email-kode-terkunci');

    await loginAs('super_admin');
    await page.goto('/settings?tab=audit');
    const row = page.getByRole('row', { name: new RegExp(`Gagal masuk.*${target.fullName}`) });
    await expect(row.first()).toContainText('kode 2FA salah (5×)');
    await capture(page, '10-log-audit-kode-salah');

    // Langkah di email, selagi kode aplikasi masih terkunci: kode cadangan, lalu password baru.
    const reset = await openResetLink(browser, target.email, 3);
    await reset.getByRole('button', { name: 'Ponsel hilang? Pakai kode cadangan' }).click();
    await reset.getByLabel('Kode cadangan').fill(codes[0] ?? '');
    await reset.getByRole('button', { name: 'Pakai kode cadangan' }).click();
    await expect(reset.getByRole('heading', { name: 'Buat password baru' })).toBeVisible();
    // Penebak dikeluarkan sejak kode cadangan dipakai, sebelum password baru tersimpan.
    await guesser.reload();
    await expect(guesser).toHaveURL(/\/login$/);
    const leaked = await signInAs(browser, target);
    await expect(leaked.getByRole('alert')).toContainText('Email atau password salah');
    await saveNewPassword(reset, `${target.password}-baru`);
  });

  test('TC-OPS-21: lupa password dengan 2FA aktif meminta kode sebelum password baru', async ({
    browser,
    superAdmin,
  }) => {
    test.setTimeout(120_000);
    const target = await inviteUser(superAdmin, 't592r', 'editor');
    const owner = await signInAs(browser, target);
    const { secret } = await enroll(owner);

    const reset = await openResetLink(browser, target.email, 2);
    await capture(reset, '11-reset-password-minta-kode');
    await reset.getByLabel('Kode 6 digit').fill(totpCode(secret));
    await reset.getByRole('button', { name: 'Verifikasi' }).click();
    const password = `${target.password}-baru`;
    await saveNewPassword(reset, password);

    const again = await signInAs(browser, { ...target, password });
    await expect(again.getByRole('heading', { name: 'Verifikasi dua langkah' })).toBeVisible();
  });
});
