import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { createAppServer } from '../src/app-server';
import { type PageReport, pageFlow } from '../src/page-flow';
import { save, scenario } from './device-fixtures';

const PORT = 4173;
const RUNS = Number(process.env.DEVICE_RUNS ?? 3);

const required = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} wajib diisi (lihat tests/perf/README.md).`);
  return value;
};

const simctl = (...args: string[]) => execFileSync('xcrun', ['simctl', ...args]);
const median = (values: number[]) =>
  [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)] ?? Number.NaN;

function photoOf(udid: string, name: string) {
  simctl('io', udid, 'screenshot', '/tmp/simulator.png');
  save(`${name}.png`, readFileSync('/tmp/simulator.png'));
}

let silent = 0;

async function serveVisitor(udid: string) {
  const reports: PageReport[] = [];
  const { server, listen } = createAppServer({
    mode: 'putar',
    dist: required('PERF_VISITOR_DIST'),
    port: PORT,
    recordings: required('PERF_RECORDINGS'),
    page: {
      script: `(${pageFlow.toString()})(${JSON.stringify(scenario())});`,
      onReport: async (body) => {
        const report = JSON.parse(body) as PageReport;
        if (/^\d\d-|gagal/.test(report.name)) {
          await new Promise((resolve) => setTimeout(resolve, 2_000));
          photoOf(udid, report.name);
        }
        reports.push(report);
      },
    },
  });
  const requests: string[] = [];
  let opened = 0;
  server.on('request', ({ method, url = '' }) => {
    requests.push(`${method} ${url}`);
    if (/^\/__uji\/(alur\.js|gpu)/.test(url)) opened++;
  });
  await listen();
  const open = async (url: string) => {
    for (let attempt = 0; attempt < 2; attempt++) {
      const before = opened;
      simctl('openurl', udid, url);
      for (let i = 0; i < 120 && opened === before; i++) {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
      if (opened > before) return;
      photoOf(udid, `tidak-terbuka-${++silent}`);
      test.info().annotations.push({ type: 'Safari tidak membuka alamat', description: url });
    }
  };
  const visit = async (path: string, host = 'localhost') => {
    reports.length = 0;
    requests.length = 0;
    await open(`http://${host}:${PORT}${path}`);
    const last = () => reports.find((r) => r.name === 'selesai' || r.name === 'gagal');
    await expect
      .poll(last, { timeout: 180_000, intervals: [500] })
      .toBeTruthy()
      .catch((error) => {
        photoOf(udid, `tanpa-laporan-${++silent}`);
        throw new Error(`${path}: ${error}\n${requests.slice(-60).join('\n')}`);
      });
    const answer = JSON.stringify(last());
    const trail = last()?.name === 'gagal' ? requests.slice(-60).join('\n') : '';
    expect(last(), `${answer}\n${trail}`).toMatchObject({ name: 'selesai', errors: [] });
    return [...reports];
  };
  const close = () => {
    server.close();
    server.closeAllConnections();
  };
  return { visit, close };
}

async function measure(visit: (path: string) => Promise<PageReport[]>, mode: '' | '&teks=1') {
  const { load } = scenario();
  const repeat: number[] = [];
  const route: number[] = [];
  for (let run = 0; run < RUNS; run++) {
    const base = `/v/${load.venueId}?lang=id${mode}&run=${run}`;
    await visit(base);
    repeat.push((await visit(`${base}b`)).at(-1)?.time ?? Number.NaN);
    const opened = await visit(`${base}c&o=${load.originCode}&loc=${load.targetLocationId}`);
    expect(opened.at(-1)?.steps).toHaveLength(load.steps);
    route.push(opened.at(-1)?.time ?? Number.NaN);
  }
  return {
    perangkat: process.env.DEVICE_LABEL ?? 'simulator',
    jaringan: 'server di mesin yang sama, tanpa pembatasan',
    kunjunganUlangMs: { runs: repeat, median: median(repeat) },
    ruteMs: { runs: route, median: median(route) },
  };
}

test('Visitor mode teks di Safari simulator: cari, rute, dan waktu', async () => {
  test.setTimeout(20 * 60_000);
  const { device } = scenario();
  const { visit, close } = await serveVisitor(required('DEVICE_UDID'));
  try {
    const flow = await visit(`/v/${device.venueId}?o=${device.originCode}&lang=id&teks=1`);
    const layout = flow.find((r) => r.name === '11-teks-hasil-cari')?.layout;
    expect(layout?.page, 'tanpa geser horizontal').toBeLessThanOrEqual(layout?.view ?? 0);
    expect(layout?.searchHeight, 'target sentuh kolom cari').toBeGreaterThanOrEqual(44);
    expect(flow.find((r) => r.name === '12-teks-rute')?.steps).toEqual(device.route.steps);
    const result = await measure(visit, '&teks=1');
    save('waktu-mode-teks.json', `${JSON.stringify(result, null, 2)}\n`);
  } finally {
    close();
  }
});

let drawsMap = false;

test('Pembanding: WebGL2 tanpa dan dengan uniform buffer di Safari simulator', async () => {
  test.setTimeout(10 * 60_000);
  const udid = required('DEVICE_UDID');
  const { visit, close } = await serveVisitor(udid);
  const draw = async (path: string) => {
    const gpu = await visit(path, '127.0.0.1')
      .then((reports) => reports.at(-1)?.gpu)
      .catch(() => undefined);
    test
      .info()
      .annotations.push({ type: path, description: JSON.stringify(gpu ?? 'halaman mati') });
    return gpu?.pixel.join() === '0,0,255,255';
  };
  try {
    await draw('/__uji/gpu');
    drawsMap = await draw('/__uji/gpu?blok');
    photoOf(udid, '00-uniform-buffer');
  } finally {
    close();
  }
});

test('Visitor di Safari simulator: peta, cari, rute, ganti lantai, dan waktu', async () => {
  test.skip(!drawsMap, 'GPU virtual runner tidak menggambar uniform buffer yang dipakai MapLibre');
  test.setTimeout(20 * 60_000);
  const { device } = scenario();
  const { visit, close } = await serveVisitor(required('DEVICE_UDID'));
  try {
    const flow = await visit(`/v/${device.venueId}?o=${device.originCode}&lang=id`);
    expect(flow.find((r) => r.name === '04-rute')?.steps).toEqual(device.route.steps);
    const muatAwalVenueKecilMs = flow.find((r) => r.name === '01-peta-dan-tur')?.time;
    const result = { muatAwalVenueKecilMs, ...(await measure(visit, '')) };
    save('waktu.json', `${JSON.stringify(result, null, 2)}\n`);
  } finally {
    close();
  }
});
