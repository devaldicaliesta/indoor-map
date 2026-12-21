import {
  checkImageFile,
  PLACEMENT_IMAGE_MAX_BYTES,
  type Placement,
  type PlacementInput,
  type PlacementKind,
  type PlacementSlot,
  type PlacementStatus,
  type VenueId,
} from '@indoor/domain';
import type { Database, Tables } from '../database.types';
import { DataError, toDataError } from '../errors';
import { zeroRowsError } from '../mutations';
import { fetchAllPages, listPage, type Page, type PageQuery } from '../pagination';
import type { Db } from '../supabase';
import { dayStart, nextDay } from '../venue-day';

const ASSETS_BUCKET = 'public-assets';

const FIELDS = `id, venue_id, kind, slot, status, title_id, title_en, summary_id, summary_en,
  image_path, link_url, location_id, advertiser_name, starts_at, ends_at, priority, reject_reason,
  moderated_by, moderated_at`;
const COLUMNS = `${FIELDS}, placement_locations(location_id)`;

type PlacementRow = Pick<
  Tables<'placements'>,
  | 'id'
  | 'venue_id'
  | 'kind'
  | 'slot'
  | 'status'
  | 'title_id'
  | 'title_en'
  | 'summary_id'
  | 'summary_en'
  | 'image_path'
  | 'link_url'
  | 'location_id'
  | 'advertiser_name'
  | 'starts_at'
  | 'ends_at'
  | 'priority'
  | 'reject_reason'
  | 'moderated_by'
  | 'moderated_at'
> & { placement_locations: { location_id: string }[] | null };

export interface PlacementPageFilters {
  statuses: readonly PlacementStatus[];
  slots: readonly PlacementSlot[];
  kinds?: readonly PlacementKind[];
  /** Tanggal YYYY-MM-DD di zona waktu venue; iklan yang jadwalnya bersinggungan ikut tampil. */
  from?: string | null;
  to?: string | null;
  timeZone?: string;
}

export type PlacementDecision = { approve: true } | { approve: false; reason: string };

export interface PlacementsRepository {
  listPage(venueId: VenueId, query: PageQuery<PlacementPageFilters>): Promise<Page<Placement>>;
  /**
   * Iklan yang disetujui dan belum berakhir, hanya kolom isi (tanpa data moderasi); kosong bila
   * lisensi tanpa fitur `placements`. Untuk anon hanya yang sedang tayang.
   */
  listLive(venueId: VenueId): Promise<Placement[]>;
  get(id: string): Promise<Placement>;
  create(venueId: VenueId, input: PlacementInput): Promise<Placement>;
  /** Mengubah isi iklan yang disetujui mengembalikannya ke antrean persetujuan (server). */
  update(id: string, input: PlacementInput): Promise<Placement>;
  submit(id: string): Promise<Placement>;
  /** Hanya Admin ke atas; server menolak peran lain. */
  moderate(id: string, decision: PlacementDecision): Promise<Placement>;
  end(id: string): Promise<Placement>;
  remove(id: string): Promise<void>;
  uploadImage(venueId: VenueId, file: File): Promise<string>;
  /**
   * Menyalin gambar pustaka media ke folder iklan. Iklan tidak merujuk berkas pustaka langsung:
   * berkas itu bisa diganti atau dihapus tanpa persetujuan ulang.
   */
  copyImage(
    venueId: VenueId,
    source: { path: string; mimeType: string; sizeBytes: number },
  ): Promise<string>;
  imageUrl(path: string): string;
}

const blank = (value: string) => (value.trim() ? value.trim() : null);

function checkPlacementImage(file: { name: string; type: string; size: number }) {
  const check = checkImageFile(file, PLACEMENT_IMAGE_MAX_BYTES);
  if (check.ok) return check;
  throw new DataError('invalid', {
    message:
      check.problem === 'too_large'
        ? 'Gambar iklan terlalu besar. Maksimal 2 MB.'
        : check.problem === 'empty'
          ? 'Berkas gambar kosong.'
          : 'Gambar harus berupa PNG, JPG, atau WebP.',
  });
}

const placementImagePath = (venueId: VenueId, extension: string) =>
  `placements/${venueId}/${globalThis.crypto.randomUUID()}.${extension}`;

export function toPlacementRow(input: PlacementInput) {
  return {
    kind: input.kind,
    slot: input.slot,
    title_id: input.title.id.trim(),
    title_en: blank(input.title.en),
    summary_id: blank(input.summary.id),
    summary_en: blank(input.summary.en),
    image_path: input.imagePath,
    link_url: input.linkUrl ? blank(input.linkUrl) : null,
    location_id: input.locationId,
    advertiser_name: input.advertiserName.trim(),
    starts_at: input.startsAt,
    ends_at: input.endsAt,
    priority: input.priority,
  };
}

export function mapPlacementRow(row: PlacementRow): Placement {
  return {
    id: row.id,
    venueId: row.venue_id,
    kind: row.kind,
    slot: row.slot,
    status: row.status,
    title: { id: row.title_id, en: row.title_en ?? '' },
    summary: { id: row.summary_id ?? '', en: row.summary_en ?? '' },
    imagePath: row.image_path,
    linkUrl: row.link_url,
    locationId: row.location_id,
    advertiserName: row.advertiser_name,
    startsAt: row.starts_at,
    endsAt: row.ends_at,
    priority: row.priority,
    rejectReason: row.reject_reason,
    moderatedBy: row.moderated_by,
    moderatedAt: row.moderated_at,
    featuredLocationIds: (row.placement_locations ?? []).map((l) => l.location_id).sort(),
  };
}

// Kolom teks opsional bisa null meski tipe hasil generate fungsi `returns table` tidak memuatnya.
type LivePlacementRow = Nullable<
  Database['public']['Functions']['live_placements']['Returns'][number],
  'title_en' | 'summary_id' | 'summary_en' | 'image_path' | 'link_url' | 'location_id'
>;
type Nullable<T, K extends keyof T> = Omit<T, K> & { [P in K]: T[P] | null };

function mapLivePlacementRow(row: LivePlacementRow): Placement {
  return mapPlacementRow({
    ...row,
    status: 'approved',
    reject_reason: null,
    moderated_by: null,
    moderated_at: null,
    placement_locations: row.featured_location_ids.map((location_id) => ({ location_id })),
  });
}

export function createPlacementsRepository(db: Db): PlacementsRepository {
  const storage = () => db.storage.from(ASSETS_BUCKET);

  async function isVisible(id: string) {
    const { data } = await db.from('placements').select('id').eq('id', id).maybeSingle();
    return data !== null;
  }

  async function get(id: string): Promise<Placement> {
    const { data, error } = await db.from('placements').select(COLUMNS).eq('id', id).single();
    if (error) throw toDataError(error);
    return mapPlacementRow(data as PlacementRow);
  }

  async function setStatus(
    id: string,
    patch: { status: PlacementStatus; reject_reason?: string | null },
  ) {
    const { data, error } = await db.from('placements').update(patch).eq('id', id).select('id');
    if (error) throw toDataError(error);
    if (!data?.length) throw await zeroRowsError(() => isVisible(id));
    return get(id);
  }

  // Hanya selisihnya yang ditulis: menulis ulang lokasi yang sama akan mengembalikan iklan yang
  // disetujui ke antrean tanpa ada perubahan isi.
  async function setFeaturedLocations(
    placementId: string,
    before: readonly string[],
    after: readonly string[],
  ) {
    const wanted = new Set(after);
    const removed = before.filter((id) => !wanted.has(id));
    const added = [...wanted].filter((id) => !before.includes(id));
    if (removed.length) {
      const { error } = await db
        .from('placement_locations')
        .delete()
        .eq('placement_id', placementId)
        .in('location_id', removed);
      if (error) throw toDataError(error);
    }
    if (added.length) {
      const { error } = await db
        .from('placement_locations')
        .insert(added.map((location_id) => ({ placement_id: placementId, location_id })));
      if (error) throw toDataError(error);
    }
  }

  return {
    listPage(venueId, { q, filters, page, size }) {
      return listPage(
        (from, to) => {
          let request = db
            .from('placements')
            .select(COLUMNS, { count: 'exact' })
            .eq('venue_id', venueId);
          const needle = q
            .trim()
            .replace(/[%_,()"\\]/g, ' ')
            .trim();
          if (needle) {
            const like = `"%${needle}%"`;
            request = request.or(`title_id.ilike.${like},advertiser_name.ilike.${like}`);
          }
          if (filters.statuses.length) request = request.in('status', [...filters.statuses]);
          if (filters.slots.length) request = request.in('slot', [...filters.slots]);
          if (filters.kinds?.length) request = request.in('kind', [...filters.kinds]);
          const timeZone = filters.timeZone ?? 'UTC';
          if (filters.from) request = request.gt('ends_at', dayStart(filters.from, timeZone));
          if (filters.to) {
            request = request.lt('starts_at', dayStart(nextDay(filters.to), timeZone));
          }
          return request.order('starts_at', { ascending: false }).order('id').range(from, to);
        },
        { page, size },
        (rows) => (rows as unknown as PlacementRow[]).map(mapPlacementRow),
      );
    },

    async listLive(venueId) {
      const rows = await fetchAllPages((from, to) =>
        db
          .rpc('live_placements', { p_venue: venueId })
          .order('priority', { ascending: false })
          .order('id')
          .range(from, to),
      );
      return (rows as LivePlacementRow[]).map(mapLivePlacementRow);
    },

    get,

    async create(venueId, input) {
      const { data, error } = await db
        .from('placements')
        .insert({ venue_id: venueId, ...toPlacementRow(input) })
        .select('id')
        .single();
      if (error) throw toDataError(error);
      await setFeaturedLocations(data.id, [], input.featuredLocationIds);
      return get(data.id);
    },

    async update(id, input) {
      const before = await get(id);
      const { data, error } = await db
        .from('placements')
        .update(toPlacementRow(input))
        .eq('id', id)
        .select('id');
      if (error) throw toDataError(error);
      if (!data?.length) throw await zeroRowsError(() => isVisible(id));
      await setFeaturedLocations(id, before.featuredLocationIds, input.featuredLocationIds);
      if (before.imagePath && before.imagePath !== input.imagePath) {
        await storage()
          .remove([before.imagePath])
          .then(undefined, () => undefined);
      }
      return get(id);
    },

    submit: (id) => setStatus(id, { status: 'pending_review' }),

    moderate(id, decision) {
      return decision.approve
        ? setStatus(id, { status: 'approved', reject_reason: null })
        : setStatus(id, { status: 'rejected', reject_reason: decision.reason.trim() });
    },

    end: (id) => setStatus(id, { status: 'ended' }),

    async remove(id) {
      const { data, error } = await db
        .from('placements')
        .delete()
        .eq('id', id)
        .select('image_path');
      if (error) throw toDataError(error);
      if (!data?.length) throw await zeroRowsError(() => isVisible(id));
      const path = data[0]?.image_path;
      if (path)
        await storage()
          .remove([path])
          .then(undefined, () => undefined);
    },

    async uploadImage(venueId, file) {
      const check = checkPlacementImage(file);
      const path = placementImagePath(venueId, check.extension);
      const { error } = await storage().upload(path, file, { contentType: check.mime });
      if (error) throw toDataError(error);
      return path;
    },

    async copyImage(venueId, source) {
      const check = checkPlacementImage({
        name: source.path,
        type: source.mimeType,
        size: source.sizeBytes,
      });
      const path = placementImagePath(venueId, check.extension);
      const { error } = await storage().copy(source.path, path);
      if (error) throw toDataError(error);
      return path;
    },

    imageUrl(path) {
      return storage().getPublicUrl(path).data.publicUrl;
    },
  };
}
