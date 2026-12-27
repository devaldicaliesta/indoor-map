import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { test as base } from '@playwright/test';
import type { Scenario } from '../src/scenario';
import { startDriver, TARGETS, type Target } from '../src/targets';
import { Browser } from '../src/webdriver';

export const VISITOR = process.env.PERF_VISITOR_URL ?? 'http://localhost:4173';
export const ADMIN = process.env.PERF_ADMIN_URL ?? 'http://localhost:4174';
const OUTPUT = 'results/perangkat';

export const scenario = (): Scenario =>
  JSON.parse(readFileSync(process.env.PERF_SCENARIO ?? 'results/skenario.json', 'utf8'));

export interface DeviceOptions {
  target: string;
  driver: Target;
}

export const save = (name: string, content: Buffer | string) => {
  mkdirSync(OUTPUT, { recursive: true });
  writeFileSync(`${OUTPUT}/${process.env.DEVICE_LABEL ?? 'perangkat'}-${name}`, content);
};

/** Layar sebenarnya di Android: foto chromedriver ikut memuat area di balik bilah alamat. */
export async function photo(browser: Browser, name: string) {
  const android = /android/i.test(browser.info.platformName);
  const image = android
    ? execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 64 * 1024 * 1024 })
    : await browser.screenshot();
  save(`${name}.png`, image);
}

/** Sesi baru per test: profil kosong, seperti pengunjung yang baru pertama kali datang. */
export const test = base.extend<{ browserUnderTest: Browser }, DeviceOptions>({
  target: ['', { option: true, scope: 'worker' }],
  driver: [
    async ({ target }, use) => {
      const found = TARGETS[target];
      if (!found) throw new Error(`Target ${target} tidak dikenal`);
      const child = await startDriver(found);
      await use(found);
      child.kill();
    },
    { scope: 'worker', timeout: 60_000 },
  ],
  browserUnderTest: async ({ driver, target }, use, info) => {
    const browser = await openBrowser(driver);
    info.annotations.push({
      type: 'browser',
      description: `${target}: ${browser.info.browserName} ${browser.info.browserVersion} (${browser.info.platformName})`,
    });
    await use(browser);
    if (info.status !== info.expectedStatus) {
      const name = `gagal-${info.title.replace(/\W+/g, '-').slice(0, 60)}`;
      await photo(browser, name).catch(() => undefined);
    }
    await browser.close().catch(() => undefined);
  },
});

export async function openBrowser(target: Target): Promise<Browser> {
  const browser = await Browser.open(`http://127.0.0.1:${target.port}`, target.capabilities);
  await browser.timeouts(180_000);
  if (!target.phone) await browser.resize(1440, 900).catch(() => undefined);
  return browser;
}
