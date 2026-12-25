import type { Browser, Route } from '@playwright/test';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { EditorPage } from '../../../pages/editor-page';
import { LoginPage } from '../../../pages/login-page';
import {
  enableAutoTours,
  resetTourProgress,
  TourPopover,
  tourProgress,
} from '../../../support/tour';

const shot = (name: string) => `evidence/T-599/${name}.png`;
const SUPER_ADMIN = ACCOUNTS.super_admin.email;
const VIEWER = ACCOUNTS.viewer.email;

/** Setiap menu Admin dan judul langkah pertama turnya. */
const MENU_TOURS = [
  { path: '/dashboard', key: 'dashboard@2', first: 'Dasbor venue' },
  { path: '/venues', key: 'venues@1', first: 'Venue' },
  { path: '/map-editor', key: 'editor@1', first: 'Editor Peta' },
  { path: '/locations', key: 'locations@1', first: 'Halaman Lokasi' },
  { path: '/media', key: 'media@1', first: 'Pustaka media' },
  { path: '/closures', key: 'closures@1', first: 'Penutupan' },
  { path: '/events', key: 'events@1', first: 'Event & Promo' },
  { path: '/placements', key: 'placements@2', first: 'Iklan & Sponsor' },
  { path: '/origin-points', key: 'origin-points@1', first: 'Titik Asal dan Info Point' },
  { path: '/publish', key: 'publish@1', first: 'Publish' },
  { path: '/analytics', key: 'analytics@3', first: 'Analitik' },
  { path: '/settings', key: 'settings@1', first: 'Pengaturan' },
  { path: '/users', key: 'users@1', first: 'Pengguna' },
  { path: '/integrations', key: 'integrations@1', first: 'Integrasi' },
  { path: '/license', key: 'license@1', first: 'Lisensi' },
  { path: '/system-health', key: 'system-health@1', first: 'Kesehatan sistem' },
] as const;

async function signedIn(browser: Browser, email: string, venueName: string) {
  const context = await browser.newContext({
    baseURL: env.adminUrl,
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  await enableAutoTours(context);
  const page = await context.newPage();
  const login = new LoginPage(page);
  await login.goto();
  await login.signIn(email, env.password);
  await expect(page).not.toHaveURL(/\/login/);
  await new AdminShell(page).selectVenue(venueName);
  return { context, page, tour: new TourPopover(page) };
}

test.describe.configure({ mode: 'serial' });

test.describe('T-599b Tur setiap halaman Admin', () => {
  test('TC-TUR-01/11: setiap menu memulai turnya sendiri sekali dan tur berjalan sampai Selesai', async ({
    browser,
    publishedVenue,
  }) => {
    test.setTimeout(240_000);
    resetTourProgress(SUPER_ADMIN);
    const { context, page, tour } = await signedIn(browser, SUPER_ADMIN, publishedVenue.venue.name);
    for (const menu of MENU_TOURS) {
      await page.goto(menu.path);
      await expect(tour.title, menu.path).toHaveText(menu.first, { timeout: 15_000 });
      await page.screenshot({ path: shot(`b-${menu.key.replace(/@\d+$/, '')}`) });
      const titles = await tour.walkTitles();
      expect(titles.length, menu.path).toBeGreaterThan(1);
    }
    await expect
      .poll(() => tourProgress(SUPER_ADMIN))
      .toEqual(MENU_TOURS.map((menu) => menu.key).sort());

    // Setelah Selesai, tur tidak mulai lagi saat halaman dibuka ulang.
    await page.goto('/publish');
    await expect(page.getByRole('button', { name: 'Tur halaman' })).toBeVisible();
    await page.waitForTimeout(1_500);
    await expect(tour.root).toHaveCount(0);
    await context.close();
  });

  test('TC-TUR-04: Viewer tidak ditunjukkan tombol tulis di Publish dan Venue', async ({
    browser,
    publishedVenue,
  }) => {
    resetTourProgress(VIEWER);
    const { context, page, tour } = await signedIn(browser, VIEWER, publishedVenue.venue.name);
    await page.goto('/publish');
    await expect(tour.title).toHaveText('Publish');
    const publish = await tour.walkTitles();
    expect(publish).not.toContain('Terbitkan');
    expect(publish).not.toContain('Validasi dulu');
    expect(publish).toContain('Riwayat versi');

    await page.goto('/venues');
    await expect(tour.title).toHaveText('Venue');
    const venues = await tour.walkTitles();
    expect(venues).not.toContain('Tambah gedung');
    expect(venues).not.toContain('Lantai');
    expect(venues).toContain('Cari dan saring');
    await context.close();
  });

  test('TC-TUR-10: Editor Peta tidak memulai tur sendiri saat ada gambar yang belum selesai', async ({
    browser,
    publishedVenue,
  }) => {
    resetTourProgress(SUPER_ADMIN);
    const { context, page, tour } = await signedIn(browser, SUPER_ADMIN, publishedVenue.venue.name);
    // Status tur ditahan sampai pengguna sudah mulai menggambar, agar tur otomatis pasti datang
    // sesudahnya (bukan balapan waktu).
    let release: () => void = () => {};
    const held = new Promise<void>((resolve) => {
      release = resolve;
    });
    await page.route('**/rest/v1/tour_progress*', async (route: Route) => {
      if (route.request().method() === 'GET') await held;
      await route.continue();
    });

    const editor = new EditorPage(page);
    await editor.goto();
    await editor.tool('Poligon').click();
    const box = await editor.canvas.boundingBox();
    if (!box) throw new Error('Kanvas editor tidak terlihat.');
    await page.mouse.click(box.x + box.width / 2 - 60, box.y + box.height / 2 - 40);
    await page.mouse.click(box.x + box.width / 2 + 60, box.y + box.height / 2 - 40);
    release();
    await page.waitForTimeout(2_500);
    await expect(tour.root).toHaveCount(0);
    await page.screenshot({ path: shot('b-editor-menggambar-tanpa-tur') });

    // Gambar dibatalkan: tur tetap menunggu tombol, tidak muncul di tengah pekerjaan.
    await page.keyboard.press('Escape');
    await expect(editor.tool('Pilih')).toHaveAttribute('aria-pressed', 'true');
    await page.waitForTimeout(2_000);
    await expect(tour.root).toHaveCount(0);
    expect(tourProgress(SUPER_ADMIN)).toEqual([]);

    await page.getByRole('button', { name: 'Tur halaman' }).click();
    await expect(tour.title).toHaveText('Editor Peta');
    await context.close();
  });
});
