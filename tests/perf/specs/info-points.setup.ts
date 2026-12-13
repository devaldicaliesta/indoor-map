// TC-LOAD-10: banyak Info Point berpasangan sekaligus. `seed` membuat Info Point di venue contoh
// dan memasangkan satu perangkat per Info Point lewat alur pairing sebenarnya (kode → token);
// `check` dijalankan setelah k6 dan memastikan status setiap perangkat di Admin tetap online.
import { readFileSync, writeFileSync } from 'node:fs';
import { createDataClient } from '@indoor/data';
import { infoPointDeviceStatus, type VenueId } from '@indoor/domain';
import { expect, test } from '@playwright/test';
import { perfEnv } from '../env';

const PREFIX = 'PERF-IP-';
const COUNT = Number(process.env.LOAD_INFO_POINTS || 50);
const DEVICES = 'results/info-points.json';

interface Devices {
  venueId: VenueId;
  devices: { code: string; token: string }[];
}

async function signedIn() {
  const data = createDataClient({ url: perfEnv.apiUrl, anonKey: perfEnv.anonKey });
  await data.auth.signIn(perfEnv.email, perfEnv.password);
  return data;
}

test('seed: Info Point uji dibuat dan dipasangkan', async () => {
  const venue = JSON.parse(readFileSync('results/venue.json', 'utf8')) as {
    sample: { venueId: VenueId };
  };
  const venueId = venue.sample.venueId;
  const data = await signedIn();
  const existing = await data.infoPoints.list(venueId);
  // Info Point dari seed sebelumnya dihapus agar kuota lisensi tidak habis.
  for (const point of existing.filter((p) => p.code.startsWith(PREFIX))) {
    await data.infoPoints.remove(point.id);
  }
  const template = existing.find((p) => !p.code.startsWith(PREFIX));
  if (!template) throw new Error('Venue contoh tidak punya Info Point untuk disalin.');
  const { id: _id, ...input } = template;

  // Perangkat menukar kode tanpa login, seperti kiosk sungguhan.
  const device = createDataClient({ url: perfEnv.apiUrl, anonKey: perfEnv.anonKey });
  const devices: Devices['devices'] = [];
  for (let i = 1; i <= COUNT; i++) {
    const code = `${PREFIX}${String(i).padStart(2, '0')}`;
    const point = await data.infoPoints.create(venueId, { ...input, code, name: `Uji ${code}` });
    const pairing = await data.infoPoints.createPairingCode(point.id);
    const paired = await device.infoPoints.pair(pairing.code);
    devices.push({ code, token: paired.token });
  }
  writeFileSync(DEVICES, `${JSON.stringify({ venueId, devices } satisfies Devices, null, 2)}\n`);
});

test('check: semua perangkat Info Point uji tetap online', async () => {
  const { venueId, devices } = JSON.parse(readFileSync(DEVICES, 'utf8')) as Devices;
  const data = await signedIn();
  const points = await data.infoPoints.list(venueId);
  const states = await data.infoPoints.listDevices(venueId);
  const now = Date.now();
  const notOnline = devices.flatMap(({ code }) => {
    const id = points.find((p) => p.code === code)?.id;
    const state = states.find((s) => s.infoPointId === id);
    const status = state ? infoPointDeviceStatus(state, now) : 'unpaired';
    return status === 'online' ? [] : [`${code}: ${status}`];
  });
  expect(notOnline).toEqual([]);
});
