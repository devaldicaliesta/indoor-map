export const PUBLISH_SCHEDULE_STATUSES = [
  'pending',
  'running',
  'published',
  'failed',
  'cancelled',
] as const;
export type PublishScheduleStatus = (typeof PUBLISH_SCHEDULE_STATUSES)[number];

export interface PublishSchedule {
  id: string;
  runAt: string;
  notes: string | null;
  status: PublishScheduleStatus;
  createdByName: string | null;
  createdAt: string;
  /** Versi yang terbit (`published`) atau sempat dipesan sebelum gagal. */
  publicationVersion: number | null;
  error: string | null;
}

// Sama dengan batas di fungsi SQL `schedule_publish`.
export const SCHEDULE_MAX_AHEAD_DAYS = 365;
export const SCHEDULE_NOTES_MAX = 500;

/**
 * Alasan waktu terbit ditolak, atau `null` bila boleh. Batas bawah satu menit ke depan: pg_cron
 * memeriksa setiap menit, jadi waktu yang lebih dekat sudah lewat saat jadwal tersimpan.
 */
export function scheduleRunProblem(runAt: string | null, now: Date): string | null {
  const at = runAt === null ? Number.NaN : Date.parse(runAt);
  if (Number.isNaN(at)) return 'Isi tanggal dan jam terbit.';
  if (at < now.getTime() + 60_000) return 'Waktu terbit paling cepat satu menit dari sekarang.';
  if (at > now.getTime() + SCHEDULE_MAX_AHEAD_DAYS * 86_400_000) {
    return 'Waktu terbit paling lambat satu tahun dari sekarang.';
  }
  return null;
}

/** Jadwal yang masih menunggu dan bisa dibatalkan. */
export const pendingSchedule = (schedules: readonly PublishSchedule[]) =>
  schedules.find((s) => s.status === 'pending') ?? null;
