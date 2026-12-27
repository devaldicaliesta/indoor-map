import { expect } from '@playwright/test';
import { blueShare, drawnShare } from '../src/png';
import { type Browser, byButton } from '../src/webdriver';
import type { GpuReport } from '../src/webgl-page';
import { openBrowser, photo, save, scenario, test, VISITOR } from './device-fixtures';

const MAP_READY = `return document.querySelector('[data-testid="venue-map"]')?.dataset.ready === 'true'`;
const STEPS = `return [...document.querySelectorAll('[aria-label="Langkah rute"] li')].map((li) => li.innerText.trim())`;
const TOUR = "//*[contains(@class,'driver-popover')]";
const SEARCH = "//input[@type='search']";
const RUNS = Number(process.env.DEVICE_RUNS ?? 5);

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

const CANVAS_IMAGE = `
  const done = arguments[arguments.length - 1];
  const map = document.querySelector('.maplibregl-canvas');
  const box = document.querySelector('.maplibregl-map');
  const width = box.style.width;
  const copy = document.createElement('canvas');
  const marker = document.body.appendChild(document.createElement('div'));
  marker.style.cssText = 'position:fixed;top:0;left:0;height:1px;visibility:hidden';
  let frames = 0;
  const next = () => {
    frames++;
    if (frames % 20 === 1) box.style.width = frames % 40 === 1 ? 'calc(100% - 1px)' : width;
    marker.style.width = 1 + (frames % 2) + 'px';
  };
  const watcher = new ResizeObserver(() => {
    copy.width = map.width;
    copy.height = map.height;
    const context = copy.getContext('2d', { willReadFrequently: true });
    context.drawImage(map, 0, 0);
    const { data } = context.getImageData(0, 0, copy.width, copy.height);
    if (frames < 300 && !data.some((value, i) => value !== data[i % 4])) {
      requestAnimationFrame(next);
      return;
    }
    watcher.disconnect();
    marker.remove();
    box.style.width = width;
    done(copy.toDataURL('image/png').split(',')[1]);
  });
  watcher.observe(marker);`;

const note = (type: string, description: string) =>
  test.info().annotations.push({ type, description });

async function screenShowsWebGl(browser: Browser) {
  await browser.goto(`${VISITOR}/__uji/gpu?blok`);
  await browser.waitUntil('return Boolean(window.hasilGpu)', 30_000);
  const gpu = await browser.run<GpuReport>('return window.hasilGpu');
  const share = blueShare(await photo(browser, '00-segitiga'));
  note('segitiga pembanding', `${JSON.stringify(gpu)}, bagian biru di foto ${share.toFixed(2)}`);
  expect(gpu.pixel, 'GPU menggambar uniform buffer').toEqual([0, 0, 255, 255]);
  return share > 0.02;
}

async function expectMapDrawn(browser: Browser, name: string, phone: boolean, visible: boolean) {
  const canvas = Buffer.from(await browser.runAsync<string>(CANVAS_IMAGE), 'base64');
  save(`${name}-kanvas.png`, canvas);
  await new Promise((resolve) => setTimeout(resolve, 1_000));
  const inCanvas = drawnShare(canvas, { left: 0, top: 0, right: 1, bottom: 1 });
  const area = phone
    ? { left: 0.03, top: 0.3, right: 0.8, bottom: 0.75 }
    : { left: 0.3, top: 0.1, right: 0.92, bottom: 0.95 };
  const inPhoto = drawnShare(await photo(browser, name), area);
  note(name, `bagian tergambar: kanvas ${inCanvas.toFixed(2)}, foto ${inPhoto.toFixed(2)}`);
  expect(inCanvas, 'peta tergambar di kanvas').toBeGreaterThan(0.05);
  expect(inPhoto > 0.05, 'peta tampil di foto bila segitiga WebGL tampil di foto').toBe(visible);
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
  await expectMapDrawn(browser, '02-peta', driver.phone, visible);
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
  await new Promise((resolve) => setTimeout(resolve, 2_000));
  await expectMapDrawn(browser, '05-lantai-lain', driver.phone, visible);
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
