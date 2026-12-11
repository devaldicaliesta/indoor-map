import { readFileSync } from 'node:fs';
import { createDataClient } from '@indoor/data';
import type { Venue } from '@indoor/domain';
import { expect, test } from '@playwright/test';
import { perfEnv } from '../env';
import { record } from '../support';

// Publish ulang venue besar selagi profil k6 berjalan: pengunjung yang sedang membuka peta harus
// tetap jalan dan pindah ke versi baru tanpa galat (TC-LOAD-07).
test('publish ulang venue besar saat beban berjalan', async () => {
  const { venueId } = JSON.parse(readFileSync('results/venue.json', 'utf8')) as { venueId: string };
  const latestUrl = `${perfEnv.apiUrl}/storage/v1/object/public/snapshots/${venueId}/latest.json`;
  const before = (await (await fetch(latestUrl)).json()) as { version: number };

  const data = createDataClient({ url: perfEnv.apiUrl, anonKey: perfEnv.anonKey });
  await data.auth.signIn(perfEnv.email, perfEnv.password);
  const started = Date.now();
  const published = await data.publications.publish(venueId as Venue['id']);
  record('republish', { version: published.version, publishMs: Date.now() - started });

  const after = (await (await fetch(latestUrl, { cache: 'no-store' })).json()) as {
    version: number;
  };
  expect(after.version).toBe(before.version + 1);
});
