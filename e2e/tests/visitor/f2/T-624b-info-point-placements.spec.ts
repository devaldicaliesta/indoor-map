import type { DataClient } from '@indoor/data';
import type { FullVenue } from '@indoor/data/testing/full-venue';
import type { EventInput, PlacementInput, Venue } from '@indoor/domain';
import type { Browser, Page } from '@playwright/test';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { sql } from '../../../support/license';

const evidence = (name: string) => `evidence/T-624b/${name}.png`;
const HOUR = 3_600_000;
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

const event = (overrides: Partial<EventInput>): EventInput => ({
  kind: 'event',
  status: 'active',
  title: { id: 'Event', en: '' },
  summary: { id: '', en: '' },
  description: { id: '', en: '' },
  imagePath: null,
  linkUrl: null,
  startsAt: new Date(Date.now() - HOUR).toISOString(),
  endsAt: new Date(Date.now() + 4 * HOUR).toISOString(),
  repeat: 'none',
  repeatUntil: null,
  point: null,
  locationIds: [],
  ...overrides,
});

const placement = (overrides: Partial<PlacementInput>): PlacementInput => ({
  kind: 'ad',
  slot: 'infopoint_idle',
  title: { id: 'Iklan', en: '' },
  summary: { id: '', en: '' },
  imagePath: null,
  linkUrl: null,
  locationId: null,
  advertiserName: 'Pengiklan Uji',
  startsAt: new Date(Date.now() - HOUR).toISOString(),
  endsAt: new Date(Date.now() + 4 * HOUR).toISOString(),
  priority: 0,
  featuredLocationIds: [],
  ...overrides,
});

async function setUp(superAdmin: DataClient, fullVenue: FullVenue) {
  const venueId = fullVenue.venueId as Venue['id'];
  const infoPointId = fullVenue.ids.lobbyInfoPoint;
  await superAdmin.publications.publish(venueId);
  const snapshot = await superAdmin.snapshots.latest(venueId);
  const radiology = snapshot.locations.find((l) => l.name === 'Radiologi');
  if (!radiology) throw new Error('Radiologi belum terbit');
  const expo = await superAdmin.events.create(
    venueId,
    event({ title: { id: 'Pameran Alat Medis', en: '' }, locationIds: [radiology.id] }),
  );
  const approve = async (input: PlacementInput) => {
    const created = await superAdmin.placements.create(venueId, input);
    await superAdmin.placements.moderate(created.id, { approve: true });
  };
  await approve(
    placement({
      title: { id: 'Cek Rontgen Hemat', en: '' },
      summary: { id: 'Diskon minggu ini.', en: '' },
      imagePath: await superAdmin.placements.uploadImage(
        venueId,
        new File([PNG], 'iklan.png', { type: 'image/png' }),
      ),
      linkUrl: 'https://contoh.id/rontgen',
      locationId: radiology.id,
      priority: 5,
    }),
  );
  await approve(
    placement({
      kind: 'sponsor',
      title: { id: 'Air Mineral Segar', en: '' },
      linkUrl: 'https://contoh.id/air',
    }),
  );
  // Slot Visitor: tidak pernah tampil di Info Point.
  await approve(placement({ slot: 'visitor_banner', title: { id: 'Banner Visitor', en: '' } }));
  sql(`update public.info_points set idle_seconds = 15, playlist_enabled = true,
         playlist_slide_seconds = 5, playlist_event_ids = array['${expo.id}']::uuid[]
       where id = '${infoPointId}'`);
  await superAdmin.publications.publish(venueId);
  const code = sql(`select code from public.info_points where id = '${infoPointId}'`);
  return { url: `${env.visitorUrl}/ip/${code}?venue=${venueId}` };
}

async function openScreen(browser: Browser, url: string) {
  const context = await browser.newContext({
    viewport: { width: 1080, height: 1920 },
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.clock.install();
  await page.goto(url);
  await expect(page.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
    timeout: 30_000,
  });
  return { context, page };
}

const playlist = (page: Page) => page.getByRole('region', { name: 'Event & Promo' });
const slide = (page: Page, title: string) => playlist(page).getByRole('article', { name: title });
const anyPlacement = (page: Page) => page.locator('[data-placement-id], [data-placement-slot]');

test.describe('T-624b Iklan di slide idle Info Point', () => {
  test('TC-ADS-10: iklan hanya di slide idle, berlabel, tanpa tautan luar', async ({
    browser,
    superAdmin,
    fullVenue,
  }) => {
    test.setTimeout(180_000);
    const { url } = await setUp(superAdmin, fullVenue);
    const { context, page } = await openScreen(browser, url);
    // Sedang dipakai: tanpa banner, sponsor, atau slide iklan.
    await expect(anyPlacement(page)).toHaveCount(0);

    await page.clock.fastForward('00:16');
    await expect(slide(page, 'Pameran Alat Medis')).toBeVisible();
    await expect(playlist(page).locator('[data-placement-id]')).toHaveCount(2);
    await expect(playlist(page).locator('a')).toHaveCount(0);
    await expect(page.getByText('Banner Visitor')).toHaveCount(0);

    await page.clock.fastForward('00:05');
    const ad = slide(page, 'Cek Rontgen Hemat');
    await expect(ad).toBeVisible();
    await expect(ad.locator('[data-slot="ad-label"]')).toHaveText('Iklan');
    await expect(ad.getByText('Dari Pengiklan Uji')).toBeVisible();
    await expect(ad.getByText('https://contoh.id/rontgen')).toHaveCount(0);
    const qr = ad.getByRole('img', { name: 'QR rute ke lokasi iklan untuk HP' });
    await expect(qr).toHaveAttribute('data-url', /ip=.*to=/);
    await page.screenshot({ path: evidence('01-slide-iklan-qr-rute') });

    await page.clock.fastForward('00:05');
    const sponsor = slide(page, 'Air Mineral Segar');
    await expect(sponsor).toBeVisible();
    await expect(sponsor.locator('[data-slot="ad-label"]')).toHaveText('Sponsor');
    await expect(sponsor.getByRole('img')).toHaveCount(0);
    await page.screenshot({ path: evidence('02-slide-sponsor-tanpa-lokasi') });

    await page.clock.fastForward('00:10');
    await expect(slide(page, 'Cek Rontgen Hemat')).toBeVisible();
    await page.getByRole('button', { name: 'Sentuh layar untuk rute dan peta' }).click();
    await expect(playlist(page)).toHaveCount(0);
    const route = page.getByRole('region', { name: 'Rute' });
    await expect(route).toBeVisible();
    await expect(
      route.getByRole('list', { name: 'Langkah rute' }).getByRole('listitem').last(),
    ).toContainText('Radiologi');
    await expect(anyPlacement(page)).toHaveCount(0);
    await page.screenshot({ path: evidence('03-sentuh-rute-tanpa-iklan') });
    await context.close();
  });
});
