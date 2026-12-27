import { createFullVenue, signedInDb } from '@indoor/data/testing/full-venue';
import { expect } from '@playwright/test';
import { byButton, byLabel } from '../src/webdriver';
import { ADMIN, save, scenario, test } from './device-fixtures';

const RECORDED = !process.env.PERF_API_URL;

const required = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} wajib diisi (lihat tests/perf/README.md).`);
  return value;
};

const credentials = () =>
  RECORDED
    ? { email: 'admin@local.test', password: 'jawaban-dari-rekaman' }
    : { email: required('PERF_EMAIL'), password: required('PERF_PASSWORD') };

let venueName = '';

test.beforeAll(async () => {
  if (RECORDED) {
    venueName = scenario().device.venueName;
    return;
  }
  const db = await signedInDb(required('PERF_API_URL'), required('PERF_ANON_KEY'), credentials());
  venueName = (await createFullVenue(db, `Uji perangkat ${Date.now().toString(36)}`)).name;
});

test('Admin: masuk dan editor peta', async ({ browserUnderTest: browser }) => {
  const { email, password } = credentials();
  await browser.goto(`${ADMIN}/login`);
  await browser.type(byLabel('Email'), email);
  await browser.type(byLabel('Password'), password);
  await browser.click(byButton('Masuk'));
  await browser.waitUntil(`return !location.pathname.startsWith('/login')`, 60_000);
  await browser.click("//*[@role='combobox' and @aria-label='Venue aktif']", 60_000);
  await browser.click(`//*[@role='option' and normalize-space(.)='${venueName}']`);
  await browser.goto(`${ADMIN}/map-editor`);
  await browser.waitUntil(
    `return document.querySelector('[data-testid="editor-map"]')?.dataset.ready === 'true'`,
    120_000,
  );
  await new Promise((resolve) => setTimeout(resolve, 3_000));
  save('07-admin-editor.png', await browser.screenshot());
  const canvas = await browser.run<number>(
    `return document.querySelector('.maplibregl-canvas').getBoundingClientRect().height`,
  );
  expect(canvas).toBeGreaterThan(300);
});
