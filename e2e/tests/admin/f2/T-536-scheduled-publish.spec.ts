import type { DataClient } from '@indoor/data';
import { FeatureIdSchema, type FloorId, type VenueId } from '@indoor/domain';
import type { Page } from '@playwright/test';
import { ACCOUNTS } from '../../../accounts';
import { env } from '../../../env';
import { expect, test } from '../../../fixtures';
import { AdminShell } from '../../../pages/admin-shell';
import { DataTablePage } from '../../../pages/data-table';
import { LoginPage } from '../../../pages/login-page';
import { sql } from '../../../support/license';
import { waitForMail } from '../../../support/mailpit';

const shot = (name: string) => `evidence/T-536/${name}.png`;

/** Isian `datetime-local` untuk `minutes` menit lagi di zona waktu venue. */
function venueLocal(minutes: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(new Date(Date.now() + minutes * 60_000));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';
  return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}`;
}

async function openPublish(page: Page, venueName: string) {
  await new AdminShell(page).selectVenue(venueName);
  await page.goto('/publish');
  await expect(page.getByRole('heading', { name: 'Versi published' })).toBeVisible();
}

async function scheduleViaUi(page: Page, minutes: number, notes: string) {
  await page.getByRole('button', { name: 'Jadwalkan' }).click();
  const dialog = page.getByRole('dialog', { name: 'Jadwalkan publish' });
  await dialog.getByLabel(/Tanggal dan jam terbit/).fill(venueLocal(minutes, 'Asia/Jakarta'));
  await dialog.getByLabel(/Catatan rilis/).fill(notes);
  await dialog.getByRole('button', { name: 'Jadwalkan' }).click();
  await expect(page.getByText('Publish dijadwalkan', { exact: true })).toBeVisible();
  await expect(dialog).toBeHidden();
}

async function pendingId(data: DataClient, venueId: VenueId) {
  const pending = (await data.publishSchedules.list(venueId)).find((s) => s.status === 'pending');
  if (!pending) throw new Error('jadwal menunggu tidak ditemukan');
  return pending.id;
}

/**
 * Jadwal dibuat jatuh tempo, lalu fungsi pg_cron dipanggil langsung (app.request_scheduled_publishes
 * → pg_net → Edge Function publish) tanpa menunggu menit berikutnya. Menunggu sampai selesai.
 */
async function runDue(scheduleId: string) {
  sql(`update public.publish_schedules set run_at = now() - interval '1 second'
       where id = '${scheduleId}' and status = 'pending';
       select app.request_scheduled_publishes();`);
  await expect
    .poll(() => sql(`select status from public.publish_schedules where id = '${scheduleId}'`), {
      timeout: 30_000,
    })
    .toMatch(/^(published|failed|cancelled)$/);
}

test.describe('T-536 Publish terjadwal', () => {
  test('TC-ADM-09: draft terbit pada waktunya atas nama penjadwal dan tercatat di audit', async ({
    page,
    browser,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(120_000);
    const { venue } = publishedVenue;
    await loginAs('admin');
    await openPublish(page, venue.name);
    await expect(page.getByRole('region', { name: 'Versi published' })).toContainText('v1');

    await scheduleViaUi(page, 120, 'Rilis malam E2E');
    const panel = page.getByRole('region', { name: 'Publish terjadwal' });
    await expect(panel).toContainText('Draft terbit otomatis');
    await expect(panel).toContainText(ACCOUNTS.admin.name);
    await expect(panel).toContainText('Rilis malam E2E');
    await page.screenshot({ path: shot('01-jadwal-menunggu'), fullPage: true });

    // Satu jadwal menunggu per venue: jadwal kedua ditolak server.
    await page.getByRole('button', { name: 'Jadwalkan' }).click();
    const dialog = page.getByRole('dialog', { name: 'Jadwalkan publish' });
    await dialog.getByRole('button', { name: 'Jadwalkan' }).click();
    await expect(dialog).toContainText('sudah punya jadwal publish');
    await dialog.getByRole('button', { name: 'Batal' }).click();

    await runDue(await pendingId(superAdmin, venue.id));
    await page.reload();
    await expect(page.getByRole('region', { name: 'Versi published' })).toContainText('v2');
    await expect(panel.getByRole('listitem').first()).toContainText('Terbit');
    await expect(panel.getByRole('listitem').first()).toContainText('v2');
    expect(await superAdmin.publications.active(venue.id)).toMatchObject({
      version: 2,
      publisherName: ACCOUNTS.admin.name,
    });
    await page.screenshot({ path: shot('02-terbit-sesuai-jadwal'), fullPage: true });

    // Log audit hanya untuk Super Admin: dibuka di sesi terpisah.
    const context = await browser.newContext({
      baseURL: env.adminUrl,
      viewport: { width: 1440, height: 900 },
    });
    const auditor = await context.newPage();
    const login = new LoginPage(auditor);
    await login.goto();
    await login.signIn(ACCOUNTS.super_admin.email, env.password);
    await expect(auditor).not.toHaveURL(/\/login/);
    await auditor.goto('/settings');
    await auditor.getByRole('tab', { name: 'Catatan' }).click();
    const audit = new DataTablePage(auditor, 'Log audit');
    await audit.ready();
    await audit.searchFor(venue.name);
    const publish = audit.rows.filter({ hasText: 'sesuai jadwal' });
    await expect(publish).toHaveCount(1);
    await expect(publish).toContainText(ACCOUNTS.admin.name);
    await expect(publish).toContainText('Versi 2');
    await expect(audit.rows.filter({ hasText: 'Publish dijadwalkan' })).toHaveCount(1);
    await auditor.screenshot({ path: shot('03-audit-penjadwal'), fullPage: true });
    await context.close();
  });

  test('TC-ADM-11: jadwal yang dibatalkan tidak terbit', async ({
    page,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(90_000);
    const { venue } = publishedVenue;
    await loginAs('admin');
    await openPublish(page, venue.name);
    await scheduleViaUi(page, 60, 'Akan dibatalkan');
    const id = await pendingId(superAdmin, venue.id);

    const panel = page.getByRole('region', { name: 'Publish terjadwal' });
    await panel.getByRole('button', { name: 'Batalkan jadwal' }).click();
    const confirm = page.getByRole('dialog', { name: 'Batalkan jadwal publish?' });
    await confirm.getByRole('button', { name: 'Batalkan jadwal' }).click();
    await expect(page.getByText('Jadwal publish dibatalkan', { exact: true })).toBeVisible();
    await expect(panel.getByRole('listitem').first()).toContainText('Dibatalkan');
    await expect(panel).not.toContainText('Draft terbit otomatis');

    await runDue(id);
    expect(sql(`select status from public.publish_schedules where id = '${id}'`)).toBe('cancelled');
    expect((await superAdmin.publications.active(venue.id))?.version).toBe(1);
    await page.screenshot({ path: shot('04-jadwal-dibatalkan'), fullPage: true });
  });

  test('TC-ADM-10: draft dengan Error validasi batal, ada email, dan tercatat', async ({
    page,
    loginAs,
    superAdmin,
    publishedVenue,
  }) => {
    test.setTimeout(90_000);
    const { venue, floor } = publishedVenue;
    // Unit baru tanpa titik masuk: Error validasi `missing_entrance`.
    const featureId = FeatureIdSchema.parse(crypto.randomUUID());
    await superAdmin.features.save(venue.id, {
      type: 'Feature',
      id: featureId,
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [106.8279, -6.1753],
            [106.82798, -6.1753],
            [106.82798, -6.17538],
            [106.8279, -6.1753],
          ],
        ],
      },
      properties: {
        id: featureId,
        kind: 'unit',
        floorId: floor.id as FloorId,
        unitCode: 'UJI-GF-099',
      },
    });

    await loginAs('admin');
    await openPublish(page, venue.name);
    await scheduleViaUi(page, 30, 'Draft belum lengkap');
    await runDue(await pendingId(superAdmin, venue.id));
    await page.reload();

    const panel = page.getByRole('region', { name: 'Publish terjadwal' });
    const failed = panel.getByRole('listitem').first();
    await expect(failed).toContainText('Gagal');
    await expect(failed).toContainText('Publish dibatalkan');
    expect((await superAdmin.publications.active(venue.id))?.version).toBe(1);
    await page.screenshot({ path: shot('05-jadwal-gagal'), fullPage: true });

    const mail = await waitForMail(
      ACCOUNTS.admin.email,
      1,
      `Publish terjadwal ${venue.name} gagal`,
    );
    expect(mail.text).toContain('Error validasi');
    expect(mail.text).toContain('Versi yang sedang dibaca pengunjung tidak berubah');
  });
});
