import type { PublishSchedule, PublishScheduleStatus, VenueId } from '@indoor/domain';
import { toDataError } from '../errors';
import type { Db } from '../supabase';

/** Jadwal terbaru yang ditampilkan di halaman Publish (menunggu dan riwayat singkat). */
export const PUBLISH_SCHEDULE_LIST_LIMIT = 10;

export interface PublishSchedulesRepository {
  /** Jadwal venue, terbaru lebih dulu. */
  list(venueId: VenueId): Promise<PublishSchedule[]>;
  /**
   * Menjadwalkan publish draft pada `runAt` (ISO). Hanya Admin dan Super Admin; satu jadwal
   * menunggu per venue (`conflict` bila sudah ada).
   */
  schedule(venueId: VenueId, runAt: string, notes?: string): Promise<PublishSchedule>;
  /** Membatalkan jadwal yang masih menunggu. */
  cancel(id: string): Promise<PublishSchedule>;
}

const COLUMNS =
  'id, run_at, notes, status, created_at, publication_version, error, creator:profiles!publish_schedules_created_by_fkey(full_name)';

interface ScheduleRow {
  id: string;
  run_at: string;
  notes: string | null;
  status: string;
  created_at: string;
  publication_version: number | null;
  error: string | null;
  creator?: { full_name: string } | null;
}

export function mapScheduleRow(row: ScheduleRow): PublishSchedule {
  return {
    id: row.id,
    runAt: row.run_at,
    notes: row.notes,
    status: row.status as PublishScheduleStatus,
    createdByName: row.creator?.full_name ?? null,
    createdAt: row.created_at,
    publicationVersion: row.publication_version,
    error: row.error,
  };
}

export function createPublishSchedulesRepository(db: Db): PublishSchedulesRepository {
  return {
    async list(venueId) {
      const { data, error } = await db
        .from('publish_schedules')
        .select(COLUMNS)
        .eq('venue_id', venueId)
        .order('created_at', { ascending: false })
        .order('id')
        .limit(PUBLISH_SCHEDULE_LIST_LIMIT);
      if (error) throw toDataError(error);
      return data.map(mapScheduleRow);
    },
    async schedule(venueId, runAt, notes) {
      const { data, error } = await db.rpc('schedule_publish', {
        p_venue_id: venueId,
        p_run_at: runAt,
        ...(notes?.trim() ? { p_notes: notes } : {}),
      });
      if (error) throw toDataError(error);
      return mapScheduleRow(data);
    },
    async cancel(id) {
      const { data, error } = await db.rpc('cancel_publish_schedule', { p_schedule_id: id });
      if (error) throw toDataError(error);
      return mapScheduleRow(data);
    },
  };
}
