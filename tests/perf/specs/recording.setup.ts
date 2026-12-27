import { writeFileSync } from 'node:fs';
import { createDataClient } from '@indoor/data';
import { insertVenue, signedInDb } from '@indoor/data/testing/full-venue';
import type { SnapshotSource, Venue } from '@indoor/domain';
import { factoryVenue } from '@indoor/domain/fixtures/demo-venues/index.ts';
import { expect, type Page, test } from '@playwright/test';
import { perfEnv } from '../env';
import { createAppServer } from '../src/app-server';
import type { RouteText, Scenario } from '../src/scenario';
import { seeded } from '../support';

const VISITOR = 'http://localhost:4173';
const READER_QUERY = 'gudang';
const DEVICE_QUERY = 'Radiologi';

const centerOf = (source: SnapshotSource): [number, number] => {
  const ring = source.buildings[0]?.footprint?.coordinates[0] ?? [];
  const xs = ring.map((p) => p[0]);
  const ys = ring.map((p) => p[1]);
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
};

async function publishReaderVenue() {
  const db = await signedInDb(perfEnv.apiUrl, perfEnv.anonKey, perfEnv);
  const data = createDataClient({ url: perfEnv.apiUrl, anonKey: perfEnv.anonKey });
  await data.auth.signIn(perfEnv.email, perfEnv.password);
  const source = factoryVenue();
  const { venueId } = await insertVenue(db, source.venue.name, source, centerOf(source));
  await data.publications.publish(venueId as Venue['id']);
  const snapshot = await data.snapshots.latestWithGraph(venueId as Venue['id']);
  const origin = snapshot.originPoints.find((p) => p.name === 'Pos Masuk Produksi');
  if (!origin) throw new Error('Pos Masuk Produksi tidak ada di snapshot');
  return {
    venueId,
    venueName: snapshot.venue.name,
    originCode: origin.code,
    originName: origin.name ?? '',
  };
}

async function mapReady(page: Page) {
  await expect(page.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
    timeout: 120_000,
  });
}

async function routeText(page: Page): Promise<RouteText> {
  const steps = page.getByRole('list', { name: 'Langkah rute' }).getByRole('listitem');
  await expect(steps.first()).toBeVisible();
  return {
    duration: (await page.getByTestId('route-duration').textContent()) ?? '',
    distance: (await page.getByTestId('route-distance').textContent()) ?? '',
    floors: await page
      .getByRole('list', { name: 'Lantai yang dilewati' })
      .getByRole('listitem')
      .allInnerTexts(),
    steps: await steps.allInnerTexts(),
  };
}

test('rekam jawaban API dan teks acuan untuk uji di browser lain', async ({ browser }) => {
  const dist = process.env.PERF_VISITOR_DIST;
  if (!dist) throw new Error('PERF_VISITOR_DIST wajib diisi (lihat tests/perf/README.md).');
  const { sample, venueId: largeId, originCode, targetLocationId } = seeded();
  const venue = await publishReaderVenue();
  const { server, listen } = createAppServer({
    mode: 'rekam',
    dist,
    port: 4173,
    apiUrl: perfEnv.apiUrl,
    recordings: 'results/rekaman',
  });
  await listen();
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await context.addInitScript(() => {
    localStorage.setItem('indoor.tour.seen', '["venue@1"]');
  });
  const page = await context.newPage();

  await page.goto(`${VISITOR}/v/${venue.venueId}?o=${venue.originCode}&lang=id`);
  await mapReady(page);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.getByRole('searchbox').fill(READER_QUERY);
  const rows = page.locator('#search-results li button');
  await expect(rows.first()).toBeVisible();
  const results = (await rows.allInnerTexts()).map((text) => {
    const [name = '', place = ''] = text.split('\n').filter(Boolean);
    return { name, place };
  });
  const count = (await page.locator('#search-results > p').first().textContent()) ?? '';
  await rows.first().click();
  await page.getByRole('button', { name: 'Rute ke sini' }).click();
  const readerRoute = await routeText(page);
  await page.getByRole('button', { name: 'Tampilkan peta' }).click();
  await mapReady(page);

  await page.goto(`${VISITOR}/v/${sample.venueId}?o=${sample.originCode}&lang=id`);
  await mapReady(page);
  const floors = await page
    .getByRole('group', { name: 'Lantai' })
    .getByRole('button')
    .allInnerTexts();
  await page.getByRole('searchbox').fill(DEVICE_QUERY);
  await page
    .getByRole('button', { name: new RegExp(`^${DEVICE_QUERY}`) })
    .first()
    .click();
  await page.getByRole('button', { name: 'Rute ke sini' }).click();
  const deviceRoute = await routeText(page);

  await page.goto(`${VISITOR}/v/${largeId}?o=${originCode}&loc=${targetLocationId}&lang=id`);
  await mapReady(page);
  await page.getByRole('button', { name: 'Rute ke sini' }).click();
  const loadRoute = await routeText(page);
  await context.close();
  server.close();

  const scenario: Scenario = {
    commit: process.env.GITHUB_SHA ?? '',
    reader: { ...venue, query: READER_QUERY, count, results, route: readerRoute },
    device: {
      venueId: sample.venueId,
      venueName: sample.name,
      originCode: sample.originCode,
      query: DEVICE_QUERY,
      route: deviceRoute,
      floors,
    },
    load: { venueId: largeId, originCode, targetLocationId, steps: loadRoute.steps.length },
  };
  expect(results.length).toBeGreaterThan(0);
  expect(readerRoute.steps.length).toBeGreaterThan(5);
  writeFileSync('results/skenario.json', `${JSON.stringify(scenario, null, 2)}\n`);
});
