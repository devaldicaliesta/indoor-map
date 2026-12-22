import type { Server } from 'node:http';
import { signedInDb } from '@indoor/data/testing/full-venue';
import { TRIAL_QUOTA } from '@indoor/domain/license';
import type { Page } from '@playwright/test';
import { createVendorStub } from '../../../../tools/vendor-stub/src/server';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { freshInstallation } from '../../../support/fresh-installation';
import {
  borrowTrialTemplate,
  fillTrialForm,
  removeTrialRequest,
} from '../../../support/hosted-trial';
import { devLicenseFile, sql } from '../../../support/license';
import { waitForMail } from '../../../support/mailpit';
import { enableAutoTours, TourPopover } from '../../../support/tour';

const shot = (name: string) => `evidence/F2.1/${name}.png`;
const FLOORS = 'select count(*) from public.floors where not is_outdoor';

async function capture(page: Page, name: string) {
  await expect(page.locator('[data-slot="skeleton"]')).toHaveCount(0);
  await page.screenshot({ path: shot(name), animations: 'disabled' });
}

async function addFloor(page: Page, level: number) {
  const sheet = page.getByRole('dialog', { name: 'Lantai Gedung Uji' });
  await sheet.getByLabel('Nama tampilan').fill(`L${level}`);
  await sheet.getByLabel('Level').fill(String(level));
  await sheet.getByRole('button', { name: 'Tambah lantai' }).click();
  return sheet;
}

async function openFloors(page: Page) {
  await page.goto('/venues');
  await page
    .getByRole('row')
    .filter({ hasText: 'UJI' })
    .getByRole('button', { name: 'Lantai' })
    .click();
}

// Lisensi dan akun dilepas untuk meniru instalasi baru, jadi spec ini ikut proyek serial `license`.
test.describe('F2.1 alur gabungan', () => {
  let stub: Server;
  test.beforeAll(async () => {
    stub = await createVendorStub();
    await new Promise<void>((resolve) => stub.listen(8091, '0.0.0.0', resolve));
  });
  test.afterAll(() => {
    stub?.close();
  });

  test('landing → aktivasi trial → batas lantai → lisensi berbayar → Visitor', async ({
    page,
    browser,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(240_000);
    const { venue, building } = publishedVenue;
    const tag = Date.now().toString(36);
    const applicant = `pemohon-${tag}@kantor-${tag}.co.id`;
    const firstAdmin = `pertama-${tag}@e2e.test`;

    await test.step('Form trial di landing: email konfirmasi, lalu email trial siap', async () => {
      const returnTemplate = borrowTrialTemplate(venue.id);
      try {
        await page.goto(`${env.landingUrl}/?lang=id#trial`);
        const trial = page.locator('#trial');
        await fillTrialForm(trial, { email: applicant, institution: `Menara ${tag}` });
        await trial.getByRole('button', { name: 'Minta trial' }).click();
        await expect(trial.getByRole('heading', { name: 'Cek email Anda' })).toBeVisible();
        const confirm = await waitForMail(applicant, 1, 'Konfirmasi trial PanduArah Anda');
        const link = /(http\S+\/trial\/verifikasi\/\?token=[A-Za-z0-9_-]+)/.exec(confirm.text)?.[1];
        await page.goto(link ?? '');
        await expect(page.getByRole('heading', { name: 'Ruang kerja Anda siap' })).toBeVisible({
          timeout: 60_000,
        });
        await capture(page, '01-landing-trial-siap');
        const ready = await waitForMail(applicant, 1, 'Trial PanduArah Anda siap');
        expect(ready.fromName).toBe('PanduArah');
      } finally {
        removeTrialRequest(applicant);
        returnTemplate();
      }
    });

    const paid = await devLicenseFile({
      client: `Menara ${tag}`,
      quota: { venues: 100, buildings: 100, floors: 100, infoPoints: 100 },
    });
    const restore = freshInstallation(firstAdmin);
    const context = await browser.newContext({
      baseURL: env.adminUrl,
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    try {
      await enableAutoTours(context);
      const admin = await context.newPage();
      const tour = new TourPopover(admin);

      await test.step('Instalasi baru: EULA disetujui, lalu Mulai trial', async () => {
        await admin.goto('/login');
        await expect(admin).toHaveURL(/\/aktivasi$/);
        await admin.getByRole('tab', { name: 'Mulai trial' }).click();
        await admin.getByRole('textbox', { name: 'Nama' }).fill('Rina Wijaya');
        await admin.getByRole('textbox', { name: 'Instansi' }).fill(`Menara ${tag}`);
        await admin.getByRole('textbox', { name: 'Email' }).fill(applicant);
        const start = admin.getByRole('button', { name: 'Mulai trial 14 hari' });
        await expect(start).toBeDisabled();
        await admin.getByLabel(/Saya telah membaca dan menyetujui EULA ini/).check();
        await capture(admin, '02-aktivasi-trial');
        await start.click();
      });

      await test.step('Super Admin pertama: banner trial dan tur', async () => {
        await expect(admin.getByRole('heading', { name: 'Buat Super Admin pertama' })).toBeVisible({
          timeout: 60_000,
        });
        await admin.getByLabel('Nama lengkap').fill('Rina Wijaya');
        await admin.getByLabel('Email').fill(firstAdmin);
        await admin.getByLabel('Password', { exact: true }).fill('Rahasia-Trial-1');
        await admin.getByLabel('Ulangi password').fill('Rahasia-Trial-1');
        await admin.getByRole('button', { name: 'Buat Super Admin' }).click();
        await expect(admin).not.toHaveURL(/\/aktivasi/);
        await expect(admin.getByText('Trial — sisa 14 hari')).toBeVisible();
        await expect(tour.root).toContainText('Selamat datang di Admin');
        await capture(admin, '03-banner-trial-dan-tur');
        await tour.skip.click();
        await expect(tour.root).toHaveCount(0);
        // "Coba semua fitur" di halaman aktivasi: tidak ada menu yang terkunci paket.
        for (const menu of ['Event & Promo', 'Iklan & Sponsor']) {
          await expect(admin.getByRole('link', { name: menu })).toBeVisible();
        }
        await expect(admin.locator('[aria-description*="tidak termasuk paket"]')).toHaveCount(0);
        // Tur halaman menyusul setelah tur pengenalan, sekali per akun.
        await admin.goto('/venues');
        await expect(tour.root).toBeVisible();
        await tour.skip.click();
        await expect(tour.root).toHaveCount(0);
      });

      const used = Number(sql(FLOORS));
      await test.step('Lantai ditambah sampai batas trial, berikutnya ditolak', async () => {
        // Data demo (`db:seed-demo`) sudah melebihi batas trial; alur ini memakai data seed biasa.
        expect(used).toBeLessThan(TRIAL_QUOTA.floors);
        await new AdminShell(admin).selectVenue(venue.name);
        await openFloors(admin);
        for (let level = 1; level <= TRIAL_QUOTA.floors - used; level++) {
          await addFloor(admin, level);
          await expect(admin.getByText(`Lantai L${level} ditambahkan`)).toBeVisible();
        }
        const sheet = admin.getByRole('dialog', { name: 'Lantai Gedung Uji' });
        const full = `${TRIAL_QUOTA.floors}/${TRIAL_QUOTA.floors}`;
        await expect(sheet.getByRole('button', { name: 'Tambah lantai' })).toBeDisabled();
        await expect(sheet.getByText(`Batas trial tercapai (Lantai ${full}).`)).toBeVisible();
        const db = await signedInDb(env.supabaseUrl, env.anonKey, {
          email: firstAdmin,
          password: 'Rahasia-Trial-1',
        });
        const refused = await db
          .from('floors')
          .insert({ venue_id: venue.id, building_id: building.id, name: 'L9', level: 9 });
        expect(refused.error?.message).toContain(`Batas trial tercapai: lantai ${full}`);
        expect(Number(sql(FLOORS))).toBe(TRIAL_QUOTA.floors);
        await capture(admin, '04-lantai-ke-7-ditolak');
      });

      await test.step('Lisensi berbayar: batas terangkat, data trial utuh', async () => {
        await admin.goto('/aktivasi');
        await expect(tour.root).toBeVisible();
        await tour.skip.click();
        await admin.getByRole('tab', { name: 'Unggah berkas' }).click();
        await admin.getByLabel('Berkas lisensi (.json)').setInputFiles({
          name: 'lisensi-berbayar.json',
          mimeType: 'application/json',
          buffer: Buffer.from(JSON.stringify(paid)),
        });
        await admin.getByRole('button', { name: 'Pasang lisensi' }).click();
        await expect(admin.getByText('Lisensi aktif')).toBeVisible();
        await openFloors(admin);
        await expect(admin.getByText(/Trial — sisa/)).toHaveCount(0);
        const sheet = await addFloor(admin, 9);
        await expect(admin.getByText('Lantai L9 ditambahkan')).toBeVisible();
        for (const name of ['GF', 'L1', 'L9']) {
          await expect(sheet.getByRole('cell', { name, exact: true })).toBeVisible();
        }
        expect(Number(sql(FLOORS))).toBe(TRIAL_QUOTA.floors + 1);
        await capture(admin, '05-setelah-lisensi-berbayar');
      });
    } finally {
      await context.close();
      restore();
      // Instalasi baru menonaktifkan semua akun, jadi sesi fixture sudah dicabut dan ditolak database.
      await superAdmin.auth.signIn(ACCOUNTS.super_admin.email, env.password);
    }

    await test.step('Visitor memakai ikon PanduArah untuk venue tanpa logo', async () => {
      await page.goto(`${env.visitorUrl}/v/${venue.id}`);
      await expect(page.getByRole('heading', { name: venue.name })).toBeVisible();
      await expect(page.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
        timeout: 30_000,
      });
      await expect(page).toHaveTitle(venue.name);
      await expect(page.locator('header svg[data-brand="symbol"]')).toBeVisible();
      await capture(page, '06-visitor');
    });
  });
});
