import { expect } from '@playwright/test';
import { blueShare, drawnShare, encodePng } from '../src/png';
import { type Browser, byButton } from '../src/webdriver';
import type { GpuReport } from '../src/webgl-page';
import { openBrowser, photo, save, scenario, test, VISITOR } from './device-fixtures';

const MAP_READY = `return document.querySelector('[data-testid="venue-map"]')?.dataset.ready === 'true'`;
const STEPS = `return [...document.querySelectorAll('[aria-label="Langkah rute"] li')].map((li) => li.innerText.trim())`;
const TOUR = "//*[contains(@class,'driver-popover')]";
const SEARCH = "//input[@type='search']";
const RUNS = Number(process.env.DEVICE_RUNS ?? 5);
const GPU_PAGE = `${VISITOR.replace('localhost', '127.0.0.1')}/__uji/gpu`;

const median = (values: number[]) =>
  [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)] ?? Number.NaN;

async function openMap(browser: Browser, path: string) {
  await browser.goto(`${VISITOR}${path}`);
  await browser.waitUntil(
    `return location.href.includes(arguments[0])`,
    30_000,
    path.split('?')[0],
  );
  await browser.waitUntil(MAP_READY, 120_000);
}

async function skipTour(browser: Browser) {
  await browser.waitFor(TOUR, 30_000);
  await browser.click(byButton('Lewati'));
  await browser.waitUntil(`return !document.querySelector('.driver-popover')`, 10_000);
}

const KEEP_DRAWING = `
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, options) {
    return original.call(this, type, type === 'webgl2' ? { ...options, preserveDrawingBuffer: true } : options);
  };
  [...document.querySelectorAll('button')].find((b) => b.textContent.startsWith('Buka mode teks')).click();`;

const CANVAS_PIXELS = `
  const map = document.querySelector('.maplibregl-canvas');
  const gl = map.getContext('webgl2');
  const pixels = new Uint8Array(map.width * map.height * 4);
  const bound = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
  gl.readPixels(0, 0, map.width, map.height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, bound);
  const width = map.width >> 1;
  const height = map.height >> 1;
  const rows = [];
  for (let y = 0; y < height; y++) {
    const row = new Uint8Array(width * 3);
    const from = (map.height - 1 - y * 2) * map.width * 4;
    for (let x = 0; x < width; x++) row.set(pixels.subarray(from + x * 8, from + x * 8 + 3), x * 3);
    rows.push(btoa(String.fromCharCode(...row)));
  }
  return { width, height, rows, lost: gl.isContextLost() };`;

interface CanvasPixels {
  width: number;
  height: number;
  rows: string[];
  lost: boolean;
}

async function reopenReadableMap(browser: Browser) {
  await browser.run(KEEP_DRAWING);
  await browser.click(byButton('Tampilkan peta'));
  await browser.waitUntil(MAP_READY, 120_000);
}

async function expectMapInCanvas(browser: Browser, name: string) {
  await new Promise((resolve) => setTimeout(resolve, 2_000));
  const { width, height, rows, lost } = await browser.run<CanvasPixels>(CANVAS_PIXELS);
  expect(lost, 'konteks WebGL peta masih hidup').toBe(false);
  const rgb = Buffer.concat(rows.map((row) => Buffer.from(row, 'base64')));
  const canvas = encodePng(width, height, rgb);
  save(`${name}-kanvas.png`, canvas);
  const share = drawnShare(canvas, { left: 0, top: 0, right: 1, bottom: 1 });
  note(name, `bagian kanvas yang tergambar ${share.toFixed(2)}`);
  expect(share, 'peta tergambar di kanvas').toBeGreaterThan(0.05);
}

const note = (type: string, description: string) =>
  test.info().annotations.push({ type, description });

async function screenShowsWebGl(browser: Browser) {
  await browser.goto(`${GPU_PAGE}?blok`);
  await browser.waitUntil('return Boolean(window.hasilGpu)', 90_000).catch(async (error) => {
    const state = await browser.run('return [document.visibilityState, window.bingkaiGpu]');
    throw new Error(`${error} · ${JSON.stringify(state)}`);
  });
  const gpu = await browser.run<GpuReport>('return window.hasilGpu');
  const share = blueShare(await photo(browser, '00-segitiga'));
  note('segitiga pembanding', `${JSON.stringify(gpu)}, bagian biru di foto ${share.toFixed(2)}`);
  expect(gpu.pixel, 'GPU menggambar uniform buffer').toEqual([0, 0, 255, 255]);
  return share > 0.02;
}

async function expectMapInPhoto(browser: Browser, name: string, phone: boolean, visible: boolean) {
  const area = phone
    ? { left: 0.03, top: 0.3, right: 0.8, bottom: 0.75 }
    : { left: 0.3, top: 0.1, right: 0.92, bottom: 0.95 };
  const share = drawnShare(await photo(browser, name), area);
  note(name, `bagian foto yang tergambar ${share.toFixed(2)}`);
  expect(share > 0.05, 'peta tampil di foto bila segitiga WebGL tampil di foto').toBe(visible);
}

const devicePath = () => {
  const { venueId, originCode } = scenario().device;
  return `/v/${venueId}?o=${originCode}&lang=id`;
};

test.afterAll(async () => {
  const missing = (await (await fetch(`${VISITOR}/__uji/tak-terekam`)).json()) as string[];
  expect(missing, 'semua permintaan API dijawab dari rekaman').toEqual([]);
});

test('Visitor: peta siap dan tur kunjungan pertama bisa dilewati', async ({
  browserUnderTest: browser,
  driver,
}) => {
  const visible = await screenShowsWebGl(browser);
  await openMap(browser, devicePath());
  await browser.waitFor(TOUR, 30_000);
  await photo(browser, '01-peta-dan-tur');
  await skipTour(browser);
  const canvas = await browser.run<{ width: number; height: number; page: number; view: number }>(
    `const box = document.querySelector('.maplibregl-canvas').getBoundingClientRect();
     return { width: box.width, height: box.height, page: document.documentElement.scrollWidth, view: innerWidth }`,
  );
  expect(canvas.width).toBeGreaterThan(200);
  expect(canvas.height).toBeGreaterThan(200);
  expect(canvas.page, 'tanpa geser horizontal').toBeLessThanOrEqual(canvas.view);
  await new Promise((resolve) => setTimeout(resolve, 2_000));
  await expectMapInPhoto(browser, '02-peta', driver.phone, visible);
  await reopenReadableMap(browser);
  await expectMapInCanvas(browser, '02-peta');
});

test('Visitor: cari lokasi lalu rute dari titik asal', async ({ browserUnderTest: browser }) => {
  const { query, route } = scenario().device;
  await openMap(browser, devicePath());
  await skipTour(browser);
  await browser.type(SEARCH, query);
  await browser.waitFor(`//*[@id='search-results']//li`);
  await photo(browser, '03-hasil-cari');
  await browser.click(
    `//*[@id='search-results']//button[starts-with(normalize-space(.),'${query}')]`,
  );
  await browser.click(byButton('Rute ke sini'));
  await browser.waitFor("//*[@aria-label='Langkah rute']//li");
  expect(await browser.run<string[]>(STEPS), 'langkah sama dengan rekaman Chromium').toEqual(
    route.steps,
  );
  await photo(browser, '04-rute');
});

test('Visitor: ganti lantai', async ({ browserUnderTest: browser, driver }) => {
  const { floors } = scenario().device;
  const visible = await screenShowsWebGl(browser);
  await openMap(browser, devicePath());
  await skipTour(browser);
  await reopenReadableMap(browser);
  const shown = `return document.querySelector('[data-testid="venue-map"]').dataset.floorId`;
  const first = await browser.run<string>(shown);
  const active = await browser.run<string>(
    `return document.querySelector('fieldset[aria-label="Lantai"] [aria-pressed="true"]').innerText.trim()`,
  );
  const next = floors.find((floor) => floor.trim() !== active);
  expect(next).toBeTruthy();
  await browser.click(
    `//fieldset[@aria-label='Lantai']//button[starts-with(normalize-space(.),'${next}')]`,
  );
  await browser.waitUntil(
    `return document.querySelector('[data-testid="venue-map"]').dataset.floorId !== arguments[0]`,
    15_000,
    first,
  );
  await expectMapInCanvas(browser, '05-lantai-lain');
  await expectMapInPhoto(browser, '05-lantai-lain', driver.phone, visible);
});

const UNTIL_READY = `
  const [path, done] = arguments;
  if (!location.href.includes(path)) { done(null); return; }
  const check = () => {
    if (document.querySelector('[data-testid="venue-map"]')?.dataset.ready === 'true') done(Math.round(performance.now()));
    else requestAnimationFrame(check);
  };
  check();`;

async function timeToMap(browser: Browser, path: string): Promise<number> {
  await browser.goto(`${VISITOR}${path}`);
  for (let i = 0; i < 100; i++) {
    const time = await browser
      .runAsync<number | null>(UNTIL_READY, path.split('?')[0])
      .catch(() => null);
    if (time !== null) return time;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('Peta tidak siap');
}

const WATCH_TAP = `
  window.__rute = null;
  document.addEventListener('click', (event) => {
    if (!event.target.closest('button')) return;
    const now = performance.now();
    const started = event.timeStamp > 0 && event.timeStamp <= now ? event.timeStamp : now;
    const check = () => {
      if (!document.querySelector('[aria-label="Langkah rute"] li')) { requestAnimationFrame(check); return; }
      requestAnimationFrame(() => { window.__rute = Math.round(performance.now() - started); });
    };
    check();
  }, { capture: true, once: true });`;

test('Visitor: waktu muat awal, kunjungan ulang, dan rute terjauh', async ({ driver }, info) => {
  test.setTimeout(20 * 60_000);
  const { venueId, originCode, targetLocationId, steps } = scenario().load;
  const plainPath = `/v/${venueId}?lang=id`;
  const first: number[] = [];
  const repeat: number[] = [];
  const route: number[] = [];
  let version = '';
  for (let run = 0; run < RUNS; run++) {
    const browser = await openBrowser(driver);
    version = `${browser.info.browserName} ${browser.info.browserVersion}`;
    try {
      first.push(await timeToMap(browser, plainPath));
      await skipTour(browser);
      await browser.waitUntil(`return Boolean(navigator.serviceWorker?.controller)`, 60_000);
      await new Promise((resolve) => setTimeout(resolve, 2_000));
      await browser.goto('about:blank');
      repeat.push(await timeToMap(browser, plainPath));
      await openMap(browser, `/v/${venueId}?o=${originCode}&loc=${targetLocationId}&lang=id`);
      await browser.waitFor(byButton('Rute ke sini'));
      await new Promise((resolve) => setTimeout(resolve, 3_000));
      await browser.run(WATCH_TAP);
      await browser.click(byButton('Rute ke sini'));
      await browser.waitUntil(`return window.__rute !== null`, 60_000);
      route.push(await browser.run<number>('return window.__rute'));
      expect((await browser.run<string[]>(STEPS)).length).toBe(steps);
      if (run === 0) await photo(browser, '06-rute-venue-besar');
    } finally {
      await browser.close().catch(() => undefined);
    }
  }
  const result = {
    perangkat: process.env.DEVICE_LABEL ?? info.project.name,
    browser: version,
    jaringan: 'server di mesin yang sama, tanpa pembatasan',
    muatAwalMs: { runs: first, median: median(first) },
    kunjunganUlangMs: { runs: repeat, median: median(repeat) },
    ruteMs: { runs: route, median: median(route) },
  };
  save('waktu.json', `${JSON.stringify(result, null, 2)}\n`);
  expect(result.ruteMs.runs).toHaveLength(RUNS);
  for (const time of route) {
    expect(time).toBeGreaterThan(0);
    expect(time).toBeLessThan(60_000);
  }
});
