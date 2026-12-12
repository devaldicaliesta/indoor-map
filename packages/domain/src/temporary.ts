// Dipakai juga builder snapshot di Edge Function (Deno): tanpa impor.

/**
 * Jadwal tampil fitur temporer (booth, pop-up, panggung acara): waktu ISO dengan zona.
 * Tampil sejak `activeFrom` sampai sebelum `activeUntil`; batas yang kosong = tanpa batas.
 */
export interface TemporarySchedule {
  activeFrom?: string;
  activeUntil?: string;
}

const ISO_WITH_ZONE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

const instant = (value: unknown): number | null =>
  typeof value === 'string' && ISO_WITH_ZONE.test(value) && !Number.isNaN(Date.parse(value))
    ? Date.parse(value)
    : null;

export type TemporaryScheduleProblem = 'invalid' | 'until_before_from';

/** Masalah isian jadwal; `null` bila boleh disimpan (termasuk kosong = selalu tampil). */
export function temporaryScheduleProblem(
  schedule: TemporarySchedule,
): TemporaryScheduleProblem | null {
  const { activeFrom, activeUntil } = schedule;
  const from = activeFrom === undefined ? undefined : instant(activeFrom);
  const until = activeUntil === undefined ? undefined : instant(activeUntil);
  if (from === null || until === null) return 'invalid';
  if (from !== undefined && until !== undefined && until <= from) return 'until_before_from';
  return null;
}

/**
 * Jadwal yang sah dari nilai tersimpan, dinormalkan ke ISO UTC; jadwal rusak dibuang seluruhnya
 * agar fitur tetap tampil seperti fitur biasa, bukan hilang tanpa sebab.
 */
export function temporarySchedule(value: unknown): TemporarySchedule | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const raw = value as Record<string, unknown>;
  const schedule: TemporarySchedule = {};
  if (raw.activeFrom !== undefined && raw.activeFrom !== null) {
    schedule.activeFrom = raw.activeFrom as string;
  }
  if (raw.activeUntil !== undefined && raw.activeUntil !== null) {
    schedule.activeUntil = raw.activeUntil as string;
  }
  if (temporaryScheduleProblem(schedule)) return undefined;
  const result: TemporarySchedule = {};
  if (schedule.activeFrom) result.activeFrom = new Date(schedule.activeFrom).toISOString();
  if (schedule.activeUntil) result.activeUntil = new Date(schedule.activeUntil).toISOString();
  return result.activeFrom || result.activeUntil ? result : undefined;
}

/** Fitur tampil pada `now` (ms). Fitur tanpa jadwal selalu tampil. */
export function isActiveAt(schedule: TemporarySchedule, now: number): boolean {
  if (schedule.activeFrom && Date.parse(schedule.activeFrom) > now) return false;
  if (schedule.activeUntil && Date.parse(schedule.activeUntil) <= now) return false;
  return true;
}

/** Id fitur yang tersembunyi pada `now`, terurut; kunci memo yang hanya berubah saat jadwal lewat. */
export function hiddenFeatureKey(
  features: readonly { id: string | number; properties: TemporarySchedule }[],
  now: number,
): string {
  return features
    .filter((f) => !isActiveAt(f.properties, now))
    .map((f) => String(f.id))
    .sort()
    .join(' ');
}
