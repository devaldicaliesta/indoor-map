import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const { chromium } = createRequire(new URL('../../../e2e/package.json', import.meta.url))(
  '@playwright/test',
);

const ADMIN = 'https://admin.panduarah.test';
const VISITOR = 'https://peta.panduarah.test';
const OUT = process.env.OUT ?? new URL('./out', import.meta.url).pathname;
const TIMEOUT = 60_000;

const required = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} belum diisi.`);
  return value;
};

const shoot = (page, name) => page.screenshot({ path: join(OUT, `${name}.png`), fullPage: true });

async function signIn(page) {
  await page.goto(`${ADMIN}/login`);
  await page.getByLabel('Email').fill(required('ADMIN_EMAIL'));
  await page.getByLabel('Password').fill(required('ADMIN_PASSWORD'));
  await page.getByRole('button', { name: 'Masuk', exact: true }).click();
  await page.waitForURL((url) => !url.pathname.startsWith('/login'));
}

async function activate(page, [licenseFile]) {
  await page.goto(`${ADMIN}/aktivasi`);
  await page.getByRole('tab', { name: 'Unggah berkas' }).click();
  await page.getByLabel('Berkas lisensi (.json)').setInputFiles(licenseFile);
  await page.getByLabel(/Saya telah membaca dan menyetujui EULA ini/).check();
  await page.getByRole('button', { name: 'Pasang lisensi' }).click();
  await page.getByRole('heading', { name: 'Buat Super Admin pertama' }).waitFor();
  await page.getByLabel('Nama lengkap').fill('Pengelola RS Uji');
  await page.getByLabel('Email').fill(required('ADMIN_EMAIL'));
  await page.getByLabel('Password', { exact: true }).fill(required('ADMIN_PASSWORD'));
  await page.getByLabel('Ulangi password').fill(required('ADMIN_PASSWORD'));
  await page.getByRole('button', { name: 'Buat Super Admin' }).click();
  await page.waitForURL((url) => !url.pathname.startsWith('/aktivasi'));
  await page.getByText('Pengelola RS Uji').first().waitFor();
}

async function configureSmtp(page, [host, port, username, from, name]) {
  await signIn(page);
  await page.goto(`${ADMIN}/settings?tab=system`);
  await page.getByLabel('URL publik Visitor').fill(VISITOR);
  await page.getByLabel('Host', { exact: true }).fill(host);
  await page.getByLabel('Port', { exact: true }).fill(port);
  await page.getByLabel('Username', { exact: true }).fill(username);
  await page.getByLabel('Password', { exact: true }).fill(required('SMTP_PASSWORD'));
  await page.getByLabel('Pengirim', { exact: true }).fill(from);
  await page.getByRole('button', { name: 'Simpan pengaturan' }).click();
  await page.getByText('Pengaturan sistem tersimpan').waitFor();
  await page.getByRole('button', { name: 'Kirim email uji' }).click();
  await page.getByText('Email uji terkirim').waitFor();
  await shoot(page, name);
}

async function systemHealth(page, [name, ...expected]) {
  await signIn(page);
  await page.goto(`${ADMIN}/system-health`);
  await page.getByText('Backup terakhir', { exact: true }).waitFor();
  await page.locator('[data-slot="skeleton"]').first().waitFor({ state: 'detached' });
  await shoot(page, name);
  const text = await page.locator('main').textContent();
  const wrong = expected.filter((item) =>
    item.startsWith('!') ? text.includes(item.slice(1)) : !text.includes(item),
  );
  if (wrong.length > 0) {
    throw new Error(`Halaman Kesehatan sistem tidak sesuai: ${wrong.join(' | ')}\n---\n${text}`);
  }
}

async function visitor(page, [slug, venueName, name]) {
  await page.goto(`${VISITOR}/v/${slug}`);
  await page.getByText(venueName).first().waitFor();
  await page.locator('canvas').first().waitFor();
  await page.waitForTimeout(8_000);
  await shoot(page, name);
}

async function requireWebgl(page) {
  await page.goto('about:blank');
  const renderer = await page.evaluate(() => {
    const gl = document.createElement('canvas').getContext('webgl2');
    return gl ? gl.getParameter(gl.VERSION) : null;
  });
  if (!renderer) throw new Error('Browser tidak menyediakan WebGL2.');
  process.stdout.write(`WebGL2: ${renderer}\n`);
}

async function mail(page, [url, name]) {
  await page.goto(url);
  await page.waitForTimeout(2_000);
  await shoot(page, name);
}

const COMMANDS = {
  aktivasi: { run: activate },
  smtp: { run: configureSmtp },
  kesehatan: { run: systemHealth, viewport: { width: 1440, height: 1500 } },
  visitor: { run: visitor, viewport: { width: 390, height: 844 } },
  email: { run: mail },
  webgl: { run: requireWebgl },
};

const [command, ...args] = process.argv.slice(2);
const selected = COMMANDS[command];
if (!selected) {
  process.stderr.write(`Pemakaian: admin.mjs ${Object.keys(COMMANDS).join('|')} …\n`);
  process.exit(2);
}

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
try {
  const context = await browser.newContext({
    ignoreHTTPSErrors: true,
    locale: 'id-ID',
    timezoneId: 'Asia/Jakarta',
    viewport: selected.viewport ?? { width: 1440, height: 900 },
  });
  await context.addInitScript(() => localStorage.setItem('indoor.tour.auto', 'off'));
  const page = await context.newPage();
  page.setDefaultTimeout(TIMEOUT);
  try {
    await selected.run(page, args);
  } catch (error) {
    await shoot(page, `gagal-${command}`).catch(() => undefined);
    throw error;
  }
} finally {
  await browser.close();
}
