import type { DataClient } from '@indoor/data';
import type { VenueId } from '@indoor/domain';
import { expect, type Page } from '@playwright/test';
import { sql } from './license';

/** Isian `datetime-local` untuk `minutes` menit lagi di zona waktu venue. */
export function venueLocal(minutes: number, timeZone: string) {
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

/** Menjadwalkan publish `minutes` menit lagi lewat dialog di halaman Publish. */
export async function scheduleViaUi(page: Page, minutes: number, notes: string) {
  await page.getByRole('button', { name: 'Jadwalkan' }).click();
  const dialog = page.getByRole('dialog', { name: 'Jadwalkan publish' });
  await dialog.getByLabel(/Tanggal dan jam terbit/).fill(venueLocal(minutes, 'Asia/Jakarta'));
  await dialog.getByLabel(/Catatan rilis/).fill(notes);
  await dialog.getByRole('button', { name: 'Jadwalkan' }).click();
  await expect(page.getByText('Publish dijadwalkan', { exact: true })).toBeVisible();
  await expect(dialog).toBeHidden();
}

export async function pendingId(data: DataClient, venueId: VenueId) {
  const pending = (await data.publishSchedules.list(venueId)).find((s) => s.status === 'pending');
  if (!pending) throw new Error('jadwal menunggu tidak ditemukan');
  return pending.id;
}

/**
 * Jadwal dibuat jatuh tempo, lalu fungsi pg_cron dipanggil langsung (app.request_scheduled_publishes
 * → pg_net → Edge Function publish) tanpa menunggu menit berikutnya. Menunggu sampai selesai.
 */
export async function runDue(scheduleId: string) {
  sql(`update public.publish_schedules set run_at = now() - interval '1 second'
       where id = '${scheduleId}' and status = 'pending';
       select app.request_scheduled_publishes();`);
  await expect
    .poll(() => sql(`select status from public.publish_schedules where id = '${scheduleId}'`), {
      timeout: 30_000,
    })
    .toMatch(/^(published|failed|cancelled)$/);
}
