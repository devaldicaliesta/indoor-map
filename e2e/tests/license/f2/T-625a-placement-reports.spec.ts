import type { AnalyticsEvent, PlacementInput, Venue } from '@indoor/domain';
import type { Browser, Page } from '@playwright/test';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { sql } from '../../../support/license';

const evidence = (name: string) => `evidence/T-625a/${name}.png`;
// Desktop: banner di panel kiri, bukan di bottom sheet HP yang perlu dinaikkan dulu.
const DESKTOP = { viewport: { width: 1280, height: 800 } };
const HOUR = 3_600_000;

const banner = (locationId: string): PlacementInput => ({
  kind: 'ad',
  slot: 'visitor_banner',
  title: { id: 'Promo Laporan', en: '' },
  summary: { id: '', en: '' },
  imagePath: null,
  linkUrl: null,
  locationId,
  advertiserName: 'Pengiklan Laporan',
  startsAt: new Date(Date.now() - HOUR).toISOString(),
  endsAt: new Date(Date.now() + HOUR).toISOString(),
  priority: 0,
  featuredLocationIds: [],
});

/** Jumlah tayang dan klik iklan yang tersimpan di server, `view:click`. */
const stored = (placementId: string) =>
  sql(
    `select count(*) filter (where kind = 'placement_view') || ':'
       || count(*) filter (where kind = 'placement_click')
     from public.analytics_events where placement_id = '${placementId}'`,
  );

function watchPlacementEvents(page: Page): AnalyticsEvent[] {
  const events: AnalyticsEvent[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'POST' || !request.url().includes('/functions/v1/analytics')) return;
    const body = request.postDataJSON() as { events: AnalyticsEvent[] };
    events.push(...body.events.filter((e) => e.kind.startsWith('placement_')));
  });
  return events;
}

async function openVisitor(browser: Browser, venueId: string, choice: 'Oke' | 'Tolak') {
  const context = await browser.newContext(DESKTOP);
  const page = await context.newPage();
  // Jam palsu agar kiriman analitik (tiap 10 detik) tidak ditunggu.
  await page.clock.install();
  const sent = watchPlacementEvents(page);
  await page.goto(`${env.visitorUrl}/v/${venueId}`);
  const notice = page.getByRole('region', { name: 'Pemberitahuan privasi' });
  await notice.getByRole('button', { name: choice }).click();
  await expect(notice).toHaveCount(0);
  return { context, page, sent };
}

test.describe('T-625a Laporan tayang dan klik', () => {
  test.afterAll(() => {
    sql('update public.system_settings set analytics_enabled = false');
  });

  test('TC-ADS-12: tayang sekali per sesi tab walau dirender dan dimuat ulang, klik per ketukan', async ({
    browser,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(180_000);
    sql('update public.system_settings set analytics_enabled = true');
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const snapshot = await superAdmin.snapshots.latest(venueId);
    const radiology = snapshot.locations.find((l) => l.name === 'Radiologi');
    if (!radiology) throw new Error('Radiologi belum terbit');
    const ad = await superAdmin.placements.create(venueId, banner(radiology.id));
    await superAdmin.placements.moderate(ad.id, { approve: true });

    const { context, page, sent } = await openVisitor(browser, venueId, 'Oke');
    const shown = page.getByRole('complementary', { name: 'Iklan dan sponsor' });
    await expect(shown).toHaveCount(1, { timeout: 30_000 });

    // Banner hilang saat mencari lalu tampil lagi: render ulang, bukan tayang baru.
    const search = page.getByRole('searchbox');
    await search.fill('Radiologi');
    await expect(shown).toHaveCount(0);
    await search.fill('');
    await expect(shown).toHaveCount(1);
    await page.clock.fastForward(11_000);
    await expect.poll(() => stored(ad.id), { timeout: 30_000 }).toBe('1:0');

    await page.reload();
    await expect(shown).toHaveCount(1, { timeout: 30_000 });
    await shown.scrollIntoViewIfNeeded();
    await page.screenshot({ path: evidence('01-banner-dimuat-ulang') });
    await shown.getByRole('button', { name: 'Lihat lokasi' }).click();
    await expect(page.getByRole('article', { name: 'Radiologi' })).toBeVisible();
    await page.clock.fastForward(11_000);
    await expect.poll(() => stored(ad.id), { timeout: 30_000 }).toBe('1:1');
    expect(sent.map((e) => e.kind)).toEqual(['placement_view', 'placement_click']);
    await context.close();

    // Tab baru adalah sesi baru: tayang dihitung lagi.
    const next = await openVisitor(browser, venueId, 'Oke');
    await expect(next.page.getByRole('complementary', { name: 'Iklan dan sponsor' })).toHaveCount(
      1,
      { timeout: 30_000 },
    );
    await next.page.clock.fastForward(11_000);
    await expect.poll(() => stored(ad.id), { timeout: 30_000 }).toBe('2:1');
    await next.context.close();
  });

  test('TC-ADS-12: pengunjung yang menolak tidak mengirim tayang atau klik', async ({
    browser,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(120_000);
    sql('update public.system_settings set analytics_enabled = true');
    const venueId = fullVenue.venueId as Venue['id'];
    await superAdmin.publications.publish(venueId);
    const snapshot = await superAdmin.snapshots.latest(venueId);
    const radiology = snapshot.locations.find((l) => l.name === 'Radiologi');
    if (!radiology) throw new Error('Radiologi belum terbit');
    const ad = await superAdmin.placements.create(venueId, banner(radiology.id));
    await superAdmin.placements.moderate(ad.id, { approve: true });

    const { context, page, sent } = await openVisitor(browser, venueId, 'Tolak');
    const shown = page.getByRole('complementary', { name: 'Iklan dan sponsor' });
    await expect(shown).toHaveCount(1, { timeout: 30_000 });
    await shown.scrollIntoViewIfNeeded();
    await shown.getByRole('button', { name: 'Lihat lokasi' }).click();
    await expect(page.getByRole('article', { name: 'Radiologi' })).toBeVisible();
    await page.clock.fastForward(11_000);
    await page.waitForTimeout(3_000);
    await page.screenshot({ path: evidence('02-menolak-tanpa-kiriman') });
    expect(sent).toEqual([]);
    expect(stored(ad.id)).toBe('0:0');
    await context.close();
  });
});
