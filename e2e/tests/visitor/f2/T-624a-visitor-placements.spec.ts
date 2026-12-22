import type { PlacementInput, Venue } from '@indoor/domain';
import type { Page } from '@playwright/test';
import { expect, test } from '../../../fixtures';
import { VisitorPage } from '../../../pages/visitor-page';

const evidence = (name: string) => `evidence/T-624a/${name}.png`;
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

const base = (overrides: Partial<PlacementInput>): PlacementInput => ({
  kind: 'ad',
  slot: 'visitor_banner',
  title: { id: 'Iklan', en: '' },
  summary: { id: '', en: '' },
  imagePath: null,
  linkUrl: null,
  locationId: null,
  advertiserName: 'Pengiklan Uji',
  startsAt: new Date(Date.now() - HOUR).toISOString(),
  endsAt: new Date(Date.now() + HOUR).toISOString(),
  priority: 0,
  featuredLocationIds: [],
  ...overrides,
});

/** Judul hasil organik (baris pertama tiap hasil, tanpa lencana). */
const organicTitles = async (visitor: VisitorPage) =>
  (await visitor.results.allInnerTexts()).map((text) => text.split('\n')[0]);

async function searchWithoutPlacements(page: Page, venueId: string, query: string) {
  await page.route('**/rest/v1/rpc/live_placements**', (route) => route.fulfill({ json: [] }));
  const visitor = new VisitorPage(page);
  await visitor.goto(venueId);
  await visitor.search.fill(query);
  await expect(visitor.results.first()).toBeVisible();
  return organicTitles(visitor);
}

test.describe('T-624a Iklan dan sponsor di Visitor', () => {
  test.describe('desktop', () => {
    test.use({ viewport: { width: 1280, height: 800 } });

    test('TC-ADS-08/13: banner, sponsor pencarian, lencana dan penanda, selalu berlabel', async ({
      page,
      browser,
      superAdmin,
      publishedVenue,
    }) => {
      test.setTimeout(120_000);
      const venueId = publishedVenue.venue.id as Venue['id'];
      const snapshot = await superAdmin.snapshots.latest(venueId);
      const radiology = snapshot.locations.find((l) => l.name === 'Radiologi');
      if (!radiology) throw new Error('Radiologi belum terbit');

      const image = await superAdmin.placements.uploadImage(
        venueId,
        new File([PNG], 'iklan.png', { type: 'image/png' }),
      );
      const approve = async (input: PlacementInput) => {
        const created = await superAdmin.placements.create(venueId, input);
        await superAdmin.placements.moderate(created.id, { approve: true });
      };
      await approve(
        base({
          title: { id: 'Diskon Kopi', en: 'Coffee Deal' },
          summary: { id: '<script>window.__iklan = 1</script> Setiap pagi.', en: '' },
          imagePath: image,
          linkUrl: 'https://contoh.id/kopi',
          locationId: radiology.id,
          advertiserName: 'Kafe Contoh',
        }),
      );
      await approve(
        base({
          kind: 'sponsor',
          slot: 'search_featured',
          title: { id: 'Cek Kesehatan Gratis', en: '' },
          locationId: radiology.id,
          advertiserName: 'Lab Mitra',
        }),
      );
      await approve(
        base({
          kind: 'sponsor',
          slot: 'location_featured',
          title: { id: 'Radiologi Unggulan', en: '' },
          featuredLocationIds: [radiology.id],
        }),
      );
      // Belum disetujui: tidak pernah tampil.
      await superAdmin.placements.create(venueId, base({ title: { id: 'Draf Iklan', en: '' } }));

      const visitor = new VisitorPage(page);
      await visitor.goto(venueId);
      const banner = page.getByRole('complementary', { name: 'Iklan dan sponsor' });
      await expect(banner).toBeVisible();
      await expect(banner.locator('[data-slot="ad-label"]')).toHaveText('Iklan');
      await expect(banner.getByText('Dari Kafe Contoh')).toBeVisible();
      await expect(
        banner.getByText('<script>window.__iklan = 1</script> Setiap pagi.'),
      ).toBeVisible();
      expect(await page.evaluate(() => (window as { __iklan?: number }).__iklan)).toBeUndefined();
      const link = banner.getByRole('link', { name: 'Kunjungi situs' });
      await expect(link).toHaveAttribute('href', 'https://contoh.id/kopi');
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer sponsored');
      await expect(page.getByText('Draf Iklan')).toHaveCount(0);
      // Rasio gambar sama dengan pratinjau Admin (16:9), jadi tidak ada bagian yang terpotong.
      const imageBox = await banner.locator('img').boundingBox();
      expect((imageBox?.width ?? 0) / (imageBox?.height ?? 1)).toBeCloseTo(16 / 9, 1);
      // Banner di panel kiri, bukan di atas peta.
      const bannerBox = await banner.boundingBox();
      const mapBox = await visitor.map.boundingBox();
      expect((bannerBox?.x ?? 0) + (bannerBox?.width ?? 0)).toBeLessThanOrEqual(mapBox?.x ?? 0);
      await expect(visitor.map).toHaveAttribute('data-featured-marks', '1');
      await page.screenshot({ path: evidence('01-banner-dan-penanda') });

      await visitor.search.fill('Radio');
      const sponsor = page.getByRole('complementary', { name: 'Sponsor pencarian' });
      await expect(sponsor).toBeVisible();
      await expect(sponsor.locator('[data-slot="ad-label"]')).toHaveText('Sponsor');
      await expect(visitor.results.first()).toBeVisible();
      const withSponsor = await organicTitles(visitor);
      await expect(
        visitor.results.filter({ hasText: 'Radiologi' }).locator('[data-slot="ad-label"]'),
      ).toHaveText('Sponsor');
      await page.screenshot({ path: evidence('02-sponsor-pencarian') });
      const plain = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      expect(await searchWithoutPlacements(plain, venueId, 'Radio')).toEqual(withSponsor);
      await plain.close();

      await sponsor.getByRole('button', { name: /Cek Kesehatan Gratis/ }).click();
      const profile = page.getByRole('article', { name: 'Radiologi' });
      await expect(profile.locator('[data-slot="ad-label"]')).toHaveText('Sponsor');
      await page.screenshot({ path: evidence('03-lencana-profil') });

      await profile.getByRole('button', { name: 'Rute ke sini' }).click();
      await expect(page.getByText('Anda sedang di mana?')).toBeVisible();
      await visitor.search.fill('UJI-GF-002');
      await visitor.results.filter({ hasText: 'UJI-GF-002' }).first().click();
      await visitor.profile.getByRole('button', { name: 'Saya di sini' }).click();
      await expect(page.getByRole('region', { name: 'Rute' })).toBeVisible();
      await expect(page.locator('[data-placement-slot]')).toHaveCount(0);
      await page.screenshot({ path: evidence('04-rute-tanpa-iklan') });
    });
  });

  test('TC-ADS-09: dimuat setelah peta, berakhir tanpa publish dan tanpa muat ulang', async ({
    page,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(120_000);
    const venueId = publishedVenue.venue.id as Venue['id'];
    const created = await superAdmin.placements.create(
      venueId,
      base({
        title: { id: 'Promo Singkat', en: '' },
        endsAt: new Date(Date.now() + 2 * MINUTE).toISOString(),
      }),
    );
    await superAdmin.placements.moderate(created.id, { approve: true });

    await page.clock.install();
    const visitor = new VisitorPage(page);
    const requested = page.waitForRequest((r) => r.url().includes('/rest/v1/rpc/live_placements'));
    await page.goto(`/v/${venueId}`);
    await requested;
    expect(await visitor.map.getAttribute('data-ready')).toBe('true');

    const banner = page.locator('[data-placement-slot="visitor_banner"]');
    await expect(banner).toHaveCount(1);
    // HP: banner di bottom sheet, tidak di area peta.
    await expect(page.locator('main [data-placement-slot]')).toHaveCount(0);
    await banner.scrollIntoViewIfNeeded();
    await page.screenshot({ path: evidence('05-banner-hp') });

    await page.clock.fastForward('03:00');
    await expect(banner).toHaveCount(0);
    await page.screenshot({ path: evidence('06-iklan-berakhir-hilang') });
  });
});
