import type { Venue } from '@indoor/domain';
import type { Browser, Page } from '@playwright/test';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { DataTablePage } from '../../../pages/data-table';
import { sql } from '../../../support/license';

const evidence = (name: string) => `evidence/F2.6/${name}.png`;
const DESKTOP = { viewport: { width: 1280, height: 800 } };
const HOUR = 3_600_000;
// Ambang terendah yang diizinkan, agar cukup tiga pengunjung uji untuk mencapainya.
const MIN_GROUP = 3;
const AD = 'Cek Rontgen Hemat';

/** Waktu lokal venue (Asia/Jakarta) untuk isian `datetime-local`. */
const localInput = (offsetMs: number) =>
  new Date(Date.now() + offsetMs + 7 * HOUR).toISOString().slice(0, 16);

/** Satu pengunjung baru; `visit` berjalan sebelum kiriman analitik dikirim. */
async function visitor(browser: Browser, url: string, visit: (page: Page) => Promise<void>) {
  const context = await browser.newContext(DESKTOP);
  const page = await context.newPage();
  // Jam palsu agar kiriman analitik (tiap 10 detik) tidak ditunggu.
  await page.clock.install();
  await page.goto(url);
  const notice = page.getByRole('region', { name: 'Pemberitahuan privasi' });
  await notice.getByRole('button', { name: 'Oke' }).click();
  await visit(page);
  const stored = page.waitForResponse(
    (r) => r.request().method() === 'POST' && r.url().includes('/functions/v1/analytics'),
  );
  await page.clock.fastForward(11_000);
  expect((await stored).ok()).toBe(true);
  await context.close();
}

async function openPlace(page: Page, place: string) {
  await page.getByRole('searchbox').fill(place);
  await page.locator('#search-results li').filter({ hasText: place }).first().click();
  await expect(page.getByRole('article', { name: place })).toBeVisible();
}

async function routeTo(page: Page, place: string) {
  await openPlace(page, place);
  await page.getByRole('button', { name: 'Rute ke sini' }).click();
  await expect(
    page.getByRole('region', { name: 'Rute' }).getByRole('list', { name: 'Langkah rute' }),
  ).toBeVisible({ timeout: 30_000 });
}

async function seeAd(page: Page) {
  const banner = page.getByRole('complementary', { name: 'Iklan dan sponsor' });
  await expect(banner.getByText(AD)).toBeVisible({ timeout: 30_000 });
  await expect(banner.locator('[data-slot="ad-label"]')).toHaveText('Iklan');
}

test.describe('F2.6 alur gabungan', () => {
  test.afterAll(() => {
    sql(
      'update public.system_settings set analytics_enabled = false, analytics_min_group_size = 5',
    );
  });

  test('pengunjung → Keramaian → iklan diajukan dan disetujui → tampil berlabel → laporan tayang', async ({
    browser,
    page,
    loginAs,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(240_000);
    sql(`update public.system_settings
         set analytics_enabled = true, analytics_min_group_size = ${MIN_GROUP}`);
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const origin = sql(
      `select public_code from public.origin_points where id = '${fullVenue.ids.lobbyOrigin}'`,
    );
    const url = `${env.visitorUrl}/v/${venueId}`;
    const admin = new AdminShell(page);

    await test.step('Pengunjung mencari dan menghitung rute; satu tempat tetap di bawah ambang', async () => {
      for (let i = 0; i < MIN_GROUP; i++) {
        await visitor(browser, `${url}?o=${origin}`, (p) => routeTo(p, 'Radiologi'));
      }
      await visitor(browser, `${url}?o=${origin}`, (p) => openPlace(p, 'Laboratorium'));
    });

    await test.step('Tab Keramaian menampilkan lokasi dan ruas yang cocok', async () => {
      await loginAs('admin');
      await admin.selectVenue(fullVenue.name);
      await page.goto('/analytics?tab=crowd');
      const places = page.getByTestId('crowd-places');
      await expect(places.locator('tbody tr').first()).toHaveText(
        new RegExp(`^Radiologi\\s*${MIN_GROUP}\\s*${MIN_GROUP}\\s*${MIN_GROUP * 2}$`),
      );
      await expect(places).not.toContainText('Laboratorium');
      const expected = sql(
        `select coalesce(string_agg(count::text, ',' order by count desc), '')
         from public.analytics_edge_daily where venue_id = '${venueId}' and count >= ${MIN_GROUP}`,
      ).split(',');
      expect(expected.length).toBeGreaterThan(1);
      const counts = page
        .getByTestId('crowd-paths')
        .locator('tbody tr:not([data-testid$="-outside"]) td:last-child');
      await expect(counts).toHaveText(expected);
      await expect(page.getByTestId('crowd-map')).toHaveAttribute('data-map', 'idle');
      await page.screenshot({ path: evidence('01-keramaian') });
      await admin.signOut(ACCOUNTS.admin.name);
    });

    await test.step('Editor mengajukan iklan untuk Radiologi', async () => {
      await loginAs('editor');
      await admin.selectVenue(fullVenue.name);
      await page.goto('/placements');
      await page.getByRole('button', { name: 'Tambah iklan' }).click();
      const dialog = page.getByRole('dialog', { name: 'Iklan baru' });
      await dialog.getByLabel('Judul (Indonesia)').fill(AD);
      await dialog.getByLabel('Nama pengiklan').fill('Klinik Contoh');
      await dialog.getByLabel('Mulai').fill(localInput(-HOUR));
      await dialog.getByLabel('Selesai').fill(localInput(48 * HOUR));
      await dialog.getByLabel('Lokasi tujuan (opsional)').click();
      await page.getByRole('option', { name: /Radiologi/ }).click();
      await dialog.getByRole('button', { name: 'Simpan dan ajukan' }).click();
      await expect(page.getByText('Iklan diajukan untuk disetujui')).toBeVisible();
      await admin.signOut(ACCOUNTS.editor.name);
    });

    await test.step('Admin menyetujui', async () => {
      await loginAs('admin');
      await admin.selectVenue(fullVenue.name);
      await page.goto('/placements?tab=review');
      const row = page.getByRole('row').filter({ hasText: AD });
      await row.getByRole('button', { name: 'Setujui' }).click();
      await expect(page.getByText('Iklan disetujui')).toBeVisible();
    });

    const views = new DataTablePage(page, 'Laporan iklan').rows
      .filter({ hasText: AD })
      .getByRole('cell')
      .nth(4);

    await test.step('Visitor menampilkan iklan berlabel; laporan bertambah satu per pengunjung', async () => {
      for (let i = 0; i < MIN_GROUP; i++) await visitor(browser, url, seeAd);
      await page.goto('/placements?tab=report');
      await expect(views).toHaveText(String(MIN_GROUP));
      await visitor(browser, url, async (p) => {
        await seeAd(p);
        await p.screenshot({ path: evidence('02-iklan-berlabel') });
      });
      await page.reload();
      await expect(views).toHaveText(String(MIN_GROUP + 1));
      await page.screenshot({ path: evidence('03-laporan-tayang') });
    });
  });
});
