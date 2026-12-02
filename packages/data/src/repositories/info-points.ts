import type { InfoPoint, InfoPointHeartbeatStatus, InfoPointInput, VenueId } from '@indoor/domain';
import type { Tables } from '../database.types';
import { toDataError } from '../errors';
import { geometryToColumn, positionFromColumn } from '../geometry';
import { fetchAllPages } from '../pagination';
import type { Db } from '../supabase';

type InfoPointRow = Pick<
  Tables<'info_points'>,
  | 'id'
  | 'code'
  | 'name'
  | 'floor_id'
  | 'geom'
  | 'heading_deg'
  | 'node_id'
  | 'default_mode'
  | 'force_2d'
  | 'default_language'
  | 'idle_seconds'
  | 'playlist_enabled'
  | 'playlist_slide_seconds'
  | 'playlist_event_ids'
>;

export interface InfoPointsRepository {
  /** Info Point venue, urut nama. */
  list(venueId: VenueId): Promise<InfoPoint[]>;
  /** Server menolak bila kuota atau fitur Info Point paket tidak mengizinkan. */
  create(venueId: VenueId, input: InfoPointInput): Promise<InfoPoint>;
  update(id: string, input: InfoPointInput): Promise<InfoPoint>;
  remove(id: string): Promise<void>;
  /** Kode pairing sekali pakai (10 menit) untuk satu Info Point; kode lama dibatalkan. */
  createPairingCode(infoPointId: string): Promise<{ code: string; expiresAt: string }>;
  /** Perangkat menukar kode pairing dengan token perangkat (tanpa login). */
  pair(code: string): Promise<{ venueId: VenueId; infoPointCode: string; token: string }>;
  /** Laporan berkala perangkat (tanpa login); hanya perangkat bertoken yang tercatat. */
  heartbeat(
    venueId: VenueId,
    code: string,
    token: string | null,
    loadedVersion: number | null,
  ): Promise<{ status: InfoPointHeartbeatStatus; reloadRequestedAt: string | null }>;
  /** Token perangkat Info Point ini tidak berlaku lagi. */
  revokeDevice(infoPointId: string): Promise<void>;
  /** Satu Info Point, atau semua di venue bila `infoPointId` kosong, memuat ulang. */
  requestReload(venueId: VenueId, infoPointId?: string): Promise<number>;
  /** Keadaan perangkat setiap Info Point venue, untuk status online/offline di Admin. */
  listDevices(venueId: VenueId): Promise<InfoPointDevice[]>;
}

export interface InfoPointDevice {
  infoPointId: string;
  pairedAt: string | null;
  lastHeartbeatAt: string | null;
  loadedVersion: number | null;
}

const HEARTBEAT_STATUSES: readonly InfoPointHeartbeatStatus[] = [
  'paired',
  'pairing_required',
  'open',
  'unknown',
];

const COLUMNS =
  'id, code, name, floor_id, geom, heading_deg, node_id, default_mode, force_2d, default_language, idle_seconds, playlist_enabled, playlist_slide_seconds, playlist_event_ids';

export function mapInfoPointRow(row: InfoPointRow): InfoPoint {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    floorId: row.floor_id,
    coordinates: positionFromColumn(row.geom),
    headingDeg: Number(row.heading_deg),
    nodeId: row.node_id,
    defaultMode: row.default_mode,
    force2d: row.force_2d,
    defaultLanguage: row.default_language,
    idleSeconds: row.idle_seconds,
    playlist: {
      enabled: row.playlist_enabled,
      slideSeconds: row.playlist_slide_seconds,
      eventIds: row.playlist_event_ids,
    },
  };
}

function toRow(input: InfoPointInput) {
  return {
    code: input.code.trim(),
    name: input.name.trim(),
    floor_id: input.floorId,
    geom: geometryToColumn({ type: 'Point', coordinates: input.coordinates }),
    heading_deg: input.headingDeg,
    node_id: input.nodeId,
    default_mode: input.defaultMode,
    force_2d: input.force2d,
    default_language: input.defaultLanguage,
    idle_seconds: input.idleSeconds,
    playlist_enabled: input.playlist.enabled,
    playlist_slide_seconds: input.playlist.slideSeconds,
    playlist_event_ids: input.playlist.eventIds,
  };
}

export function createInfoPointsRepository(db: Db): InfoPointsRepository {
  return {
    async createPairingCode(infoPointId) {
      const { data, error } = await db
        .rpc('create_info_point_pairing_code', { p_info_point_id: infoPointId })
        .single();
      if (error) throw toDataError(error);
      return { code: data.code, expiresAt: data.expires_at };
    },
    async pair(code) {
      const { data, error } = await db.rpc('pair_info_point', { p_code: code }).single();
      if (error) throw toDataError(error);
      return {
        venueId: data.venue_id as VenueId,
        infoPointCode: data.info_point_code,
        token: data.token,
      };
    },
    async heartbeat(venueId, code, token, loadedVersion) {
      const { data, error } = await db
        .rpc('info_point_heartbeat', {
          p_venue_id: venueId,
          p_code: code,
          // Tanpa token: nilai kosong agar fungsi dengan empat parameter tetap terpilih.
          p_token: token ?? '',
          p_loaded_version: loadedVersion ?? 0,
        })
        .single();
      if (error) throw toDataError(error);
      const status = HEARTBEAT_STATUSES.find((s) => s === data.status) ?? 'unknown';
      return { status, reloadRequestedAt: data.reload_requested_at };
    },
    async listDevices(venueId) {
      const { data, error } = await db
        .from('info_points')
        .select('id, paired_at, last_heartbeat_at, loaded_version')
        .eq('venue_id', venueId)
        .order('id');
      if (error) throw toDataError(error);
      return data.map((row) => ({
        infoPointId: row.id,
        pairedAt: row.paired_at,
        lastHeartbeatAt: row.last_heartbeat_at,
        loadedVersion: row.loaded_version,
      }));
    },
    async revokeDevice(infoPointId) {
      const { error } = await db.rpc('revoke_info_point_device', { p_info_point_id: infoPointId });
      if (error) throw toDataError(error);
    },
    async requestReload(venueId, infoPointId) {
      const { data, error } = await db.rpc('request_info_point_reload', {
        p_venue_id: venueId,
        ...(infoPointId ? { p_info_point_id: infoPointId } : {}),
      });
      if (error) throw toDataError(error);
      return data;
    },
    async list(venueId) {
      const rows = await fetchAllPages((from, to) =>
        db
          .from('info_points')
          .select(COLUMNS)
          .eq('venue_id', venueId)
          .order('name')
          .order('id')
          .range(from, to),
      );
      return rows.map(mapInfoPointRow);
    },
    async create(venueId, input) {
      const { data, error } = await db
        .from('info_points')
        .insert({ venue_id: venueId, ...toRow(input) })
        .select(COLUMNS)
        .single();
      if (error) throw toDataError(error);
      return mapInfoPointRow(data);
    },
    async update(id, input) {
      const { data, error } = await db
        .from('info_points')
        .update(toRow(input))
        .eq('id', id)
        .select(COLUMNS)
        .single();
      if (error) throw toDataError(error);
      return mapInfoPointRow(data);
    },
    async remove(id) {
      const { error } = await db.from('info_points').delete().eq('id', id);
      if (error) throw toDataError(error);
    },
  };
}
