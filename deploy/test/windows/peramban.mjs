// Pemeriksaan lewat browser (Edge) untuk uji Windows Server dan Hyper-V: aktivasi lisensi dengan
// kunci sekali pakai, Super Admin pertama, Visitor, Kesehatan sistem, dan ubah satu lokasi.
//   node deploy/test/windows/peramban.mjs <aktivasi|visitor|kesehatan|lokasi|ubah-lokasi> [argumen]
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const require = createRequire(join(root, 'e2e/package.json'));
const { chromium, expect } = require('@playwright/test');

const {
  UJI_OUT: out,
  UJI_LICENSE_KEY: licenseKey,
  UJI_ADMIN_EMAIL: email,
  UJI_ADMIN_PASSWORD: password,
  UJI_ANON_KEY: anonKey,
} = process.env;
const ADMIN = 'https://admin.panduarah.test';
const VISITOR = 'https://peta.panduarah.test';
const API = 'https://api.panduarah.test';

const screens = join(out, 'gambar');
mkdirSync(screens, { recursive: true });

function say(text) {
  process.stdout.write(`${text}\n`);
}

async function withPage(run) {
  const browser = await chromium.launch({
    channel: 'msedge',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    locale: 'id-ID',
    timezoneId: 'Asia/Jakarta',
  });
  const page = await context.newPage();
  page.setDefaultTimeout(60_000);
  try {
    await run(page);
  } catch (error) {
    await page.screenshot({ path: join(screens, `galat-${process.argv[2]}.png`) });
    throw error;
  } finally {
    await browser.close();
  }
}

async function skipTour(page) {
  const skip = page.locator('.driver-popover .indoor-tour-skip');
  await skip.waitFor({ timeout: 8_000 }).then(
    () => skip.click(),
    () => undefined,
  );
}

async function shot(page, name) {
  await expect(page.locator('[data-slot="skeleton"]')).toHaveCount(0, { timeout: 30_000 });
  await page.screenshot({ path: join(screens, `${name}.png`), animations: 'disabled' });
  say(`gambar/${name}.png`);
}

async function signIn(page) {
  await page.goto(`${ADMIN}/login`);
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Masuk', exact: true }).click();
  await expect(page).not.toHaveURL(/\/login/, { timeout: 60_000 });
  await skipTour(page);
}

async function activate(page) {
  await page.goto(`${ADMIN}/login`);
  await expect(page).toHaveURL(/\/aktivasi$/, { timeout: 60_000 });
  const instance = await page
    .getByText(/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/)
    .textContent();
  await shot(page, 'aktivasi');
  const license = join(out, 'lisensi-uji.json');
  const until = `${new Date().getUTCFullYear() + 1}-12-31`;
  const issue = ['--key', licenseKey, '--client', 'Uji Windows Server', '--plan', 'demo'];
  const quota = ['--venues', '20', '--buildings', '40', '--floors', '120', '--info-points', '40'];
  const rest = ['--features', '3d,info_point,cad_import,events', '--until', until];
  execFileSync(
    process.execPath,
    [
      join(root, 'tools/license-cli/src/cli.ts'),
      'issue',
      ...issue,
      ...quota,
      ...rest,
      '--instance',
      instance,
      '--out',
      license,
    ],
    { stdio: 'inherit' },
  );
  await page.getByRole('tab', { name: 'Unggah berkas' }).click();
  await page.getByLabel('Berkas lisensi (.json)').setInputFiles(license);
  await page.getByLabel(/Saya telah membaca dan menyetujui EULA ini/).check();
  await page.getByRole('button', { name: 'Pasang lisensi' }).click();
  await expect(page.getByRole('heading', { name: 'Buat Super Admin pertama' })).toBeVisible();
  await page.getByLabel('Nama lengkap').fill('Teknisi Uji');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByLabel('Ulangi password').fill(password);
  await page.getByRole('button', { name: 'Buat Super Admin' }).click();
  await expect(page).not.toHaveURL(/\/aktivasi/);
  await skipTour(page);
  await shot(page, 'admin-setelah-aktivasi');
}

async function visitor(page, name) {
  await page.goto(`${VISITOR}/v/demo`);
  await expect(page.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
    timeout: 60_000,
  });
  const worker = await page.evaluate(async () =>
    Promise.race([
      navigator.serviceWorker.ready.then((ready) => ready.active?.state ?? 'tanpa worker'),
      new Promise((resolve) => setTimeout(() => resolve('tidak aktif'), 30_000)),
    ]),
  );
  say(`service worker: ${worker}`);
  await skipTour(page);
  await shot(page, name);
}

async function health(page, name, backup) {
  await signIn(page);
  await page.goto(`${ADMIN}/system-health`);
  const checks = page.locator('dl[data-tour="health-checks"]');
  await expect(checks).toBeVisible();
  await skipTour(page);
  if (backup) await expect(page.getByRole('table', { name: 'Riwayat backup' })).toBeVisible();
  const summary = await checks.textContent();
  say(summary);
  await shot(page, name);
}

async function locationPage(page, name, search) {
  await signIn(page);
  await page.goto(`${ADMIN}/locations`);
  await skipTour(page);
  await page.getByRole('combobox', { name: 'Venue aktif' }).click();
  await page.getByRole('option', { name: 'RS Demo Harapan', exact: true }).click();
  await page.getByRole('searchbox', { name: 'Cari lokasi' }).fill(search);
  await expect(page.getByText(`Kata kunci: “${search}”`)).toBeVisible();
  await expect(page.getByRole('table', { name: 'Lokasi' }).getByText(search)).toBeVisible();
  await shot(page, name);
}

async function request(path, { token = anonKey, ...init } = {}) {
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      apikey: anonKey,
      authorization: `Bearer ${token}`,
      'content-type': 'application/json',
      prefer: 'return=representation',
    },
  });
  if (!response.ok) throw new Error(`${path}: ${response.status} ${await response.text()}`);
  return response.json();
}

async function renameLocation(from, to) {
  const { access_token: token } = await request('/auth/v1/token?grant_type=password', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  const rows = await request(`/rest/v1/locations?name=eq.${encodeURIComponent(from)}`, {
    token,
    method: 'PATCH',
    body: JSON.stringify({ name: to }),
  });
  if (rows.length === 0) throw new Error(`Lokasi "${from}" tidak ditemukan.`);
  say(`${rows.length} lokasi: "${from}" menjadi "${to}"`);
}

const [command, ...args] = process.argv.slice(2);
if (command === 'aktivasi') await withPage(activate);
else if (command === 'visitor') await withPage((page) => visitor(page, args[0]));
else if (command === 'kesehatan')
  await withPage((page) => health(page, args[0], args[1] === 'dengan-backup'));
else if (command === 'lokasi') await withPage((page) => locationPage(page, args[0], args[1]));
else if (command === 'ubah-lokasi') await renameLocation(args[0], args[1]);
else throw new Error(`Perintah tidak dikenal: ${command}`);
