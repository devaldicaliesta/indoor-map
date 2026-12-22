import type { PlacementInput, Venue } from '@indoor/domain';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { DataTablePage } from '../../../pages/data-table';
import { sql } from '../../../support/license';

const evidence = (name: string) => `evidence/T-625b/${name}.png`;
const HOUR = 3_600_000;
const BELOW = 'Di bawah ambang';

const banner = (title: string): PlacementInput => ({
  kind: 'ad',
  slot: 'visitor_banner',
  title: { id: title, en: '' },
  summary: { id: '', en: '' },
  imagePath: null,
  linkUrl: null,
  locationId: null,
  advertiserName: 'PT Contoh',
  startsAt: new Date(Date.now() - HOUR).toISOString(),
  endsAt: new Date(Date.now() + 24 * HOUR).toISOString(),
  priority: 0,
  featuredLocationIds: [],
});

test.describe('T-625b Laporan tayang dan klik di Admin', () => {
  test.afterAll(() => {
    sql('update public.system_settings set analytics_enabled = false');
  });

  test('TC-ADS-12: angka cocok dengan event uji, ambang berlaku, Editor tanpa laporan', async ({
    page,
    loginAs,
    superAdmin,
    testVenue,
  }) => {
    test.setTimeout(120_000);
    const venueId = testVenue.venue.id as Venue['id'];
    const approve = async (title: string) => {
      const ad = await superAdmin.placements.create(venueId, banner(title));
      await superAdmin.placements.moderate(ad.id, { approve: true });
      return ad.id;
    };
    const busy = await approve('Promo Ramai');
    await approve('Promo Sepi');

    sql('update public.system_settings set analytics_enabled = true');
    const events = (kind: string, count: number) =>
      Array.from({ length: count }, () => ({
        kind,
        source: 'direct',
        language: 'id',
        device: 'mobile',
        placementId: busy,
      }));
    const batch = [...events('placement_view', 12), ...events('placement_click', 4)];
    expect(sql(`select public.analytics_ingest('${venueId}', '${JSON.stringify(batch)}')`)).toBe(
      '16',
    );

    await loginAs('viewer');
    await new AdminShell(page).selectVenue(testVenue.venue.name);
    await page.goto('/placements');
    await expect(page.getByRole('tab', { name: 'Menunggu persetujuan' })).toHaveCount(0);
    await page.getByRole('tab', { name: 'Laporan' }).click();
    await expect(page).toHaveURL(/tab=report/);
    const report = new DataTablePage(page, 'Laporan iklan');
    const cells = (title: string) => report.rows.filter({ hasText: title }).getByRole('cell');
    // 4 klik di bawah ambang 5: bukan nol dan bukan 4.
    await expect(cells('Promo Ramai').nth(4)).toHaveText('12');
    await expect(cells('Promo Ramai').nth(5)).toHaveText(BELOW);
    await expect(cells('Promo Sepi').nth(4)).toHaveText(BELOW);
    await expect(cells('Promo Sepi').nth(5)).toHaveText(BELOW);

    sql(
      `select public.analytics_ingest('${venueId}', '${JSON.stringify(events('placement_click', 1))}')`,
    );
    await page.reload();
    await expect(cells('Promo Ramai').nth(5)).toHaveText('5');
    await page.screenshot({ path: evidence('01-laporan') });

    await page.context().clearCookies();
    await page.evaluate(() => localStorage.clear());
    await loginAs('editor');
    await new AdminShell(page).selectVenue(testVenue.venue.name);
    await page.goto('/placements?tab=report');
    await expect(page.getByRole('row').filter({ hasText: 'Promo Ramai' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Laporan' })).toHaveCount(0);
    await expect(report.root).toHaveCount(0);
  });
});
