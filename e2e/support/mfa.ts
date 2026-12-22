import { totpCode } from '@indoor/data/testing/totp';
import { type Browser, expect, type Page } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import type { InvitedUser } from './auth-users';

/** Masuk dengan password di konteks baru; layar 2FA (bila wajib) belum dilewati. */
export async function signInAs(browser: Browser, user: InvitedUser): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  const login = new LoginPage(page);
  await login.goto();
  await login.signIn(user.email, user.password);
  return page;
}

/** Layar pendaftaran: kunci rahasia dari halaman, kode salah ditolak, lalu kode benar. */
export async function enroll(
  page: Page,
  atSecret?: () => Promise<void>,
): Promise<{ secret: string; codes: string[] }> {
  await expect(page.getByRole('heading', { name: 'Pasang verifikasi dua langkah' })).toBeVisible();
  await expect(page.getByAltText('QR untuk aplikasi autentikator')).toBeVisible();
  const secret = (await page.getByTestId('totp-secret').textContent()) ?? '';
  await atSecret?.();
  await page.getByLabel('Kode 6 digit').fill('000000');
  await page.getByRole('button', { name: 'Aktifkan' }).click();
  await expect(page.getByRole('alert')).toContainText('Kode salah');
  await page.getByLabel('Kode 6 digit').fill(totpCode(secret));
  await page.getByRole('button', { name: 'Aktifkan' }).click();
  await expect(page.getByRole('heading', { name: 'Simpan kode cadangan' })).toBeVisible();
  const codes = await page.getByTestId('recovery-code').allTextContents();
  expect(codes).toHaveLength(10);
  return { secret, codes };
}
