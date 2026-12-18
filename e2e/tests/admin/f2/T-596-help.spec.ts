import type { Browser, BrowserContext } from '@playwright/test';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { LoginPage } from '../../../pages/login-page';
import {
  enableAutoTours,
  ONBOARDING_TOUR_KEY,
  resetTourProgress,
  TourPopover,
  tourProgress,
} from '../../../support/tour';

const shot = (name: string) => `evidence/T-596/${name}.png`;
const SUPER_ADMIN = ACCOUNTS.super_admin.email;
const OPERATOR = ACCOUNTS.operator.email;
// Akun yang tidak dipakai spec tur lain: status tur direset tanpa mengganggu spec paralel.
const EDITOR = ACCOUNTS.editor.email;

/** Setiap menu Admin dan judul artikel bantuannya. */
const MENUS = [
  { path: '/dashboard', article: 'Dasbor' },
  { path: '/venues', article: 'Venue' },
  { path: '/map-editor', article: 'Editor Peta' },
  { path: '/locations', article: 'Lokasi' },
  { path: '/media', article: 'Media' },
  { path: '/closures', article: 'Penutupan' },
  { path: '/events', article: 'Event & Promo' },
  { path: '/placements', article: 'Iklan & Sponsor' },
  { path: '/origin-points', article: 'Titik Asal' },
  { path: '/publish', article: 'Publish' },
  { path: '/analytics', article: 'Analitik' },
  { path: '/settings', article: 'Pengaturan' },
  { path: '/users', article: 'Pengguna' },
  { path: '/integrations', article: 'Integrasi' },
  { path: '/license', article: 'Lisensi' },
  { path: '/system-health', article: 'Kesehatan sistem' },
] as const;

const WELCOME = 'Selamat datang di Admin';
// Editor tidak mengelola venue, jadi langkah "1. Buat venue" tidak ditunjukkan.
const EDITOR_ONBOARDING = [WELCOME, '2. Gambar peta', '3. Publish', '4. Pasang QR', 'Bantuan'];

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

/** Server klien tanpa internet: semua permintaan ke luar server lokal digagalkan. */
async function withoutInternet(context: BrowserContext) {
  const blocked: string[] = [];
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === 'data:' || url.protocol === 'blob:' || LOCAL_HOSTS.has(url.hostname)) {
      return route.continue();
    }
    blocked.push(url.hostname);
    return route.abort('internetdisconnected');
  });
  return blocked;
}

/** `start`: halaman yang dibuka sebelum masuk; setelah masuk Admin kembali ke sana. */
async function signedIn(
  browser: Browser,
  email: string,
  { autoTours = false, start = '/login' } = {},
) {
  const context = await browser.newContext({
    baseURL: env.adminUrl,
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  if (autoTours) await enableAutoTours(context);
  const page = await context.newPage();
  await page.goto(start);
  await new LoginPage(page).signIn(email, env.password);
  await expect(page).not.toHaveURL(/\/login/);
  return { context, page, tour: new TourPopover(page) };
}

test.describe.configure({ mode: 'serial' });

test.describe('T-596 Bantuan dan tur pengenalan', () => {
  test('TC-OPS-16: setiap menu punya tautan Bantuan ke artikelnya, terbuka tanpa internet', async ({
    browser,
    publishedVenue,
  }) => {
    test.setTimeout(180_000);
    const { context, page } = await signedIn(browser, SUPER_ADMIN);
    await new AdminShell(page).selectVenue(publishedVenue.venue.name);
    await withoutInternet(context);
    const main = page.getByRole('main');

    for (const menu of MENUS) {
      await page.goto(menu.path);
      await main.getByRole('link', { name: 'Bantuan', exact: true }).click();
      await expect(page, menu.path).toHaveURL(/\/help\/[a-z-]+/);
      await expect(
        page.getByRole('article').getByRole('heading', { level: 2, name: menu.article }),
        menu.path,
      ).toBeVisible();
    }
    await page.screenshot({ path: shot('01-artikel-kesehatan-sistem') });

    // Menu Bantuan di sidebar, tautan di dalam artikel, dan daftar isi bekerja tanpa internet.
    await page
      .getByRole('complementary')
      .getByRole('link', { name: 'Bantuan', exact: true })
      .click();
    await expect(page).toHaveURL(/\/help$/);
    await expect(page.getByRole('heading', { level: 2, name: 'Mulai cepat' })).toBeVisible();
    await page.getByRole('article').getByRole('link', { name: 'Publish' }).click();
    await expect(page.getByRole('heading', { level: 2, name: 'Publish' })).toBeVisible();
    await page
      .getByRole('navigation', { name: 'Daftar artikel bantuan' })
      .getByRole('link', { name: 'Istilah penting' })
      .click();
    await expect(page.getByText('Draft', { exact: true })).toBeVisible();
    await page.screenshot({ path: shot('02-istilah-penting') });

    // Tooltip istilah di samping judul halaman, juga lewat keyboard.
    await page.goto('/publish');
    await page.getByRole('button', { name: 'Arti Draft' }).focus();
    await expect(page.getByRole('tooltip')).toContainText('belum terlihat pengunjung');
    await page.screenshot({ path: shot('03-tooltip-istilah') });
    await context.close();
  });

  test('tur pengenalan tampil sekali saat pertama masuk, lalu diulang dari halaman Bantuan', async ({
    browser,
  }) => {
    resetTourProgress(EDITOR, { onboarding: 'unseen' });
    // Beranda Editor adalah Editor Peta, yang mengunci lantai seed dan mengganggu spec paralel.
    const { context, page, tour } = await signedIn(browser, EDITOR, {
      autoTours: true,
      start: '/help',
    });
    await expect(page).toHaveURL(/\/help$/);

    await expect(tour.title).toHaveText(WELCOME, { timeout: 15_000 });
    await page.screenshot({ path: shot('04-tur-pengenalan') });
    expect(await tour.walkTitles()).toEqual(EDITOR_ONBOARDING);
    await expect
      .poll(() => tourProgress(EDITOR, { withOnboarding: true }))
      .toContain(ONBOARDING_TOUR_KEY);

    // Tur halaman Bantuan baru mulai setelah tur pengenalan selesai.
    await expect(tour.title).toHaveText('Bantuan', { timeout: 15_000 });
    await expect(tour.progress).toContainText('1 dari');
    await tour.skip.click();

    // Muat ulang: tidak ada tur yang tampil sendiri.
    await page.reload();
    await expect(page.getByRole('navigation', { name: 'Menu utama' })).toBeVisible();
    await page.waitForTimeout(1_500);
    await expect(tour.root).toHaveCount(0);

    // Tur pengenalan diulang lewat tombolnya, lalu dilewati.
    await page.getByRole('button', { name: 'Tur pengenalan' }).click();
    await expect(tour.title).toHaveText(WELCOME);
    await tour.skip.click();
    await expect(tour.root).toHaveCount(0);
    await context.close();
  });

  test('Operator: tur pengenalan tanpa langkah yang tidak bisa dikerjakannya, bisa dilewati', async ({
    browser,
  }) => {
    resetTourProgress(OPERATOR, { onboarding: 'unseen' });
    const { context, page, tour } = await signedIn(browser, OPERATOR, { autoTours: true });

    await expect(tour.title).toHaveText(WELCOME, { timeout: 15_000 });
    await tour.skip.click();
    await expect
      .poll(() => tourProgress(OPERATOR, { withOnboarding: true }))
      .toContain(ONBOARDING_TOUR_KEY);
    await page.goto('/help');
    await expect(tour.title).toHaveText('Bantuan', { timeout: 15_000 });
    await tour.skip.click();
    await page.getByRole('button', { name: 'Tur pengenalan' }).click();
    expect(await tour.walkTitles()).toEqual([WELCOME, 'Bantuan']);
    await context.close();
  });
});
