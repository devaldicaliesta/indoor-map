import type { Scenario } from './scenario.ts';
import type { GpuReport } from './webgl-page.ts';

export interface PageReport {
  name: string;
  errors: string[];
  message?: string;
  steps?: string[];
  time?: number;
  layout?: { page: number; view: number; searchHeight: number };
  gpu?: GpuReport;
}

export async function pageFlow({ device, load }: Scenario) {
  const errors: string[] = [];
  addEventListener(
    'error',
    (event) => {
      const source = event.target;
      if (source instanceof HTMLScriptElement) {
        import(source.src).catch((reason) => errors.push(`${source.src}: ${String(reason)}`));
      } else if (event instanceof ErrorEvent) {
        errors.push(event.message);
      }
    },
    true,
  );
  addEventListener('unhandledrejection', (event) => errors.push(String(event.reason)));

  const report = (name: string, data: Omit<PageReport, 'name' | 'errors'> = {}) =>
    fetch('/__uji/lapor', { method: 'POST', body: JSON.stringify({ name, errors, ...data }) });
  const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
  const until = async <T>(
    what: string,
    check: () => T | null | undefined | false,
    ms = 120_000,
  ) => {
    const deadline = performance.now() + ms;
    for (;;) {
      const found = check();
      if (found) return found;
      if (performance.now() > deadline) throw new Error(`Tidak tampil: ${what}`);
      await frame();
    }
  };
  const map = () => document.querySelector<HTMLElement>('[data-testid="venue-map"]');
  const button = (name: string) =>
    [...document.querySelectorAll('button')].find(
      (b) => b.getAttribute('aria-label') === name || b.innerText.trim() === name,
    );
  const steps = () =>
    [...document.querySelectorAll<HTMLElement>('[aria-label="Langkah rute"] li')].map((li) =>
      li.innerText.trim(),
    );
  const field = () => document.querySelector<HTMLInputElement>('input[type="search"]');
  const params = new URLSearchParams(location.search);
  const textMode = params.has('teks');
  if (textMode) localStorage.setItem('panduarah.textMode', '1');
  else localStorage.removeItem('panduarah.textMode');
  const ready = () =>
    textMode ? until('kolom cari', field) : until('peta', () => map()?.dataset.ready === 'true');
  const skipTour = async () => {
    const skip = await until('tur kunjungan pertama', () => button('Lewati'), 30_000);
    skip.click();
    await until('tur tertutup', () => !document.querySelector('.driver-popover'), 10_000);
  };

  try {
    if (location.pathname.includes(load.venueId)) {
      await ready();
      const time = Math.round(performance.now());
      if (!params.has('loc')) {
        await until('service worker', () => navigator.serviceWorker?.controller, 60_000);
        await report('selesai', { time });
        return;
      }
      const open = await until('tombol rute', () => button('Rute ke sini'));
      await new Promise((resolve) => setTimeout(resolve, 3_000));
      const started = performance.now();
      open.click();
      await until('langkah rute', () => steps().length);
      await frame();
      await report('selesai', { time: Math.round(performance.now() - started), steps: steps() });
      return;
    }
    if (!location.pathname.includes(device.venueId)) return;
    await ready();
    const time = Math.round(performance.now());
    if (textMode) {
      await new Promise((resolve) => setTimeout(resolve, 3_000));
      if (button('Lewati')) await skipTour();
    } else {
      await until('tur kunjungan pertama', () => button('Lewati'), 30_000);
      await report('01-peta-dan-tur', { time });
      await skipTour();
      await report('02-peta');
    }
    const search = await until('kolom cari', field);
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(
      search,
      device.query,
    );
    search.dispatchEvent(new Event('input', { bubbles: true }));
    const result = await until('hasil cari', () =>
      document.querySelector<HTMLElement>('#search-results li button'),
    );
    await report(textMode ? '11-teks-hasil-cari' : '03-hasil-cari', {
      layout: {
        page: document.documentElement.scrollWidth,
        view: innerWidth,
        searchHeight: Math.round(search.getBoundingClientRect().height),
      },
    });
    result.click();
    (await until('tombol rute', () => button('Rute ke sini'))).click();
    await until('langkah rute', () => steps().length);
    await report(textMode ? '12-teks-rute' : '04-rute', { steps: steps() });
    if (textMode) {
      await report('selesai', { time });
      return;
    }
    (await until('tutup rute', () => button('Tutup rute'))).click();
    const floors = await until('pemilih lantai', () =>
      document.querySelector('fieldset[aria-label="Lantai"]'),
    );
    const before = map()?.dataset.floorId;
    const other = await until('lantai lain', () =>
      floors.querySelector<HTMLElement>('button[aria-pressed="false"]'),
    );
    other.click();
    await until('lantai berganti', () => map()?.dataset.floorId !== before, 15_000);
    await report('05-lantai-lain');
    await report('selesai');
  } catch (error) {
    const states: string[] = [];
    const worker = await navigator.serviceWorker?.register('/sw.js').catch((reason) => {
      states.push(String(reason));
    });
    for (let i = 0; worker && i < 40; i++) {
      const { installing, waiting, active } = worker;
      const state = `${installing?.state} ${waiting?.state} ${active?.state}`;
      if (states.at(-1) !== state) states.push(state);
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
    await report('gagal', {
      message: [
        String(error),
        `service worker: ${states.join(' > ')}`,
        `isi halaman: ${document.body.innerText.slice(0, 200)}`,
      ].join(' · '),
    });
  }
}
