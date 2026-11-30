import AxeBuilder from '@axe-core/playwright';
import type { DataClient } from '@indoor/data';
import { createDataClient } from '@indoor/data';
import { insertVenue, signedInDb } from '@indoor/data/testing/full-venue';
import {
  exitFacilities,
  indexSnapshot,
  type Snapshot,
  type SnapshotSource,
  type Venue,
} from '@indoor/domain';
import { factoryVenue } from '@indoor/domain/fixtures/demo-venues/index.ts';
import { buildRouteGraph, nearestPlace, roundStepDistance } from '@indoor/routing';
import { expect, type Page, test } from '@playwright/test';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { VisitorPage } from '../../../pages/visitor-page';

const shot = (name: string) => `evidence/T-555/${name}.png`;

const centerOf = (source: SnapshotSource): [number, number] => {
  const ring = source.buildings[0]?.footprint?.coordinates[0] ?? [];
  const xs = ring.map((p) => p[0]);
  const ys = ring.map((p) => p[1]);
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
};

/** Pelanggaran WCAG 2.2 AA berdampak serius atau kritis; peta kanvas dikecualikan (diwakili teks). */
async function seriousViolations(page: Page): Promise<string[]> {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .exclude('.maplibregl-canvas')
    .analyze();
  return result.violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
}

test.describe
  .serial('T-555 Lapisan keselamatan dan mode teks', () => {
    let data: DataClient;
    let venueId: Venue['id'];
    let snapshot: Snapshot;
    let originCode: string;

    test.beforeAll(async () => {
      test.setTimeout(120_000);
      const credentials = { email: ACCOUNTS.super_admin.email, password: env.password };
      const db = await signedInDb(env.supabaseUrl, env.anonKey, credentials);
      data = createDataClient({ url: env.supabaseUrl, anonKey: env.anonKey });
      await data.auth.signIn(credentials.email, credentials.password);
      const source = factoryVenue();
      const name = `${source.venue.name} T-555 ${Date.now().toString(36)}`;
      const inserted = await insertVenue(db, name, source, centerOf(source));
      venueId = inserted.venueId as Venue['id'];
      await data.publications.publish(venueId);
      snapshot = await data.snapshots.latestWithGraph(venueId);
      const origin = snapshot.originPoints.find((p) => p.name === 'Pos Masuk Produksi');
      if (!origin) throw new Error('Pos Masuk Produksi tidak ada di snapshot');
      originCode = origin.code;
    });

    test.afterAll(async () => {
      await data.venues.remove(venueId);
    });

    test('TC-NVX-08: lapisan keselamatan tampil dan rute ke pintu keluar terdekat', async ({
      page,
    }) => {
      const visitor = new VisitorPage(page);
      await page.goto(`/v/${venueId}?o=${originCode}`);
      await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });

      await visitor.chip('Keselamatan').click();
      const layer = visitor.list('Keselamatan');
      await expect(layer.getByRole('heading', { name: /^APAR/ })).toBeVisible();
      await expect(layer.getByRole('heading', { name: /^Pintu Darurat/ })).toBeVisible();
      const index = indexSnapshot(snapshot);
      const exits = exitFacilities(snapshot, index);
      const safetyCount = snapshot.features.features.filter((f) =>
        snapshot.facilityTypes.some((t) => t.isSafety && t.id === f.properties.facilityTypeId),
      ).length;
      await expect(layer.getByRole('listitem')).toHaveCount(safetyCount);
      await expect(visitor.map).toHaveAttribute('data-camera', 'idle');
      await page.screenshot({ path: shot('01-lapisan-keselamatan') });

      // Pintu keluar yang diharapkan dihitung dengan fungsi rute yang sama dengan Visitor.
      const expected = nearestPlace(
        buildRouteGraph(snapshot),
        snapshot,
        { kind: 'origin_point', code: originCode },
        exits.map((f) => ({ kind: 'feature' as const, featureId: f.id })),
      );
      if (!expected) throw new Error('Tidak ada rute ke pintu keluar di venue demo');
      const route = page.getByRole('region', { name: 'Rute' });
      await layer.getByRole('button', { name: 'Rute ke pintu keluar terdekat' }).click();
      await expect(route.getByRole('list', { name: 'Langkah rute' })).toBeVisible();
      await expect(route.getByRole('definition').nth(2)).toHaveText(/Pintu Darurat/);
      const distance = Number(
        ((await route.getByTestId('route-distance').textContent()) ?? '').replace(/\D/g, ''),
      );
      expect(distance).toBe(roundStepDistance(expected.plan.route.distanceM));
      await page.screenshot({ path: shot('02-rute-pintu-keluar-terdekat') });
    });

    test('TC-NVX-09: mode teks — cari dan rute tanpa peta, dibuka dari keyboard', async ({
      page,
    }) => {
      const visitor = new VisitorPage(page);
      await page.goto(`/v/${venueId}?o=${originCode}`);
      await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });

      // Tab pertama dari halaman: tautan mode teks, sebelum kolom cari dan kontrol peta.
      await page.keyboard.press('Tab');
      const skip = page.getByRole('button', { name: 'Buka mode teks: cari dan rute tanpa peta' });
      await expect(skip).toBeFocused();
      await page.screenshot({ path: shot('03-tautan-mode-teks-difokus') });
      await page.keyboard.press('Enter');
      await expect(visitor.map).toHaveCount(0);
      await expect(page.getByRole('main')).toBeVisible();
      await expect(page.getByRole('button', { name: 'Tampilkan peta' })).toBeVisible();

      await visitor.search.fill('gudang');
      await expect(visitor.results.first()).toBeVisible();
      await page.screenshot({ path: shot('04-mode-teks-hasil-cari') });
      expect(await seriousViolations(page)).toEqual([]);

      await visitor.results.first().click();
      await page.getByRole('button', { name: 'Rute ke sini' }).first().click();
      const route = page.getByRole('region', { name: 'Rute' });
      const steps = route.getByRole('list', { name: 'Langkah rute' });
      await expect(steps.getByRole('listitem').first()).toBeVisible();
      await page.screenshot({ path: shot('05-mode-teks-rute'), fullPage: true });
      expect(await seriousViolations(page)).toEqual([]);

      // Pilihan tersimpan di perangkat: halaman dibuka lagi tetap tanpa peta.
      await page.reload();
      await expect(page.getByRole('button', { name: 'Tampilkan peta' })).toBeVisible();
      await expect(visitor.map).toHaveCount(0);
      await page.getByRole('button', { name: 'Tampilkan peta' }).click();
      await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
    });

    test('axe WCAG 2.2 AA tanpa pelanggaran serius: cari dan rute dengan peta, lapisan keselamatan', async ({
      page,
    }) => {
      const visitor = new VisitorPage(page);
      await page.goto(`/v/${venueId}?o=${originCode}`);
      await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
      expect(await seriousViolations(page)).toEqual([]);
      await visitor.search.fill('gudang');
      await expect(visitor.results.first()).toBeVisible();
      expect(await seriousViolations(page)).toEqual([]);
      await visitor.results.first().click();
      await page.getByRole('button', { name: 'Rute ke sini' }).first().click();
      await expect(page.getByRole('region', { name: 'Rute' })).toBeVisible();
      expect(await seriousViolations(page)).toEqual([]);
      await page.goto(`/v/${venueId}?o=${originCode}`);
      await expect(visitor.map).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
      await visitor.chip('Keselamatan').click();
      await expect(visitor.list('Keselamatan')).toBeVisible();
      expect(await seriousViolations(page)).toEqual([]);
    });
  });
