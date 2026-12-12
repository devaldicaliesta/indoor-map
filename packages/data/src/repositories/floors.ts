import {
  type BuildingId,
  BuildingIdSchema,
  type Floor,
  type FloorDuplicateInput,
  type FloorId,
  FloorIdSchema,
  type FloorInput,
  sortFloorsTopDown,
  VenueIdSchema,
} from '@indoor/domain';
import { DataError, toDataError } from '../errors';
import { zeroRowsError } from '../mutations';
import { fetchAllPages } from '../pagination';
import type { Db } from '../supabase';

const COLUMNS =
  'id, venue_id, building_id, is_outdoor, name, level, height_m, sort_order, features(count)';

interface FloorRow {
  id: string;
  venue_id: string;
  building_id: string | null;
  is_outdoor: boolean;
  name: string;
  level: number;
  height_m: number;
  sort_order: number;
  features: { count: number }[];
}

export function mapFloorRow(row: FloorRow): Floor {
  return {
    id: FloorIdSchema.parse(row.id),
    venueId: VenueIdSchema.parse(row.venue_id),
    buildingId: row.building_id ? BuildingIdSchema.parse(row.building_id) : null,
    isOutdoor: row.is_outdoor,
    name: row.name,
    level: row.level,
    heightM: Number(row.height_m),
    sortOrder: row.sort_order,
    featureCount: row.features[0]?.count ?? 0,
  };
}

const toColumns = (input: FloorInput) => ({
  name: input.name.trim(),
  level: input.level,
  height_m: input.heightM,
});

export interface FloorsRepository {
  /** Lantai gedung, dari atas ke bawah. Area Luar tidak termasuk. */
  list(buildingId: BuildingId): Promise<Floor[]>;
  get(id: FloorId): Promise<Floor>;
  create(buildingId: BuildingId, input: FloorInput): Promise<Floor>;
  update(id: FloorId, input: FloorInput): Promise<Floor>;
  /** Menghapus lantai beserta semua fiturnya (cascade); UI wajib mengonfirmasi jumlah fitur. */
  remove(id: FloorId): Promise<void>;
  /** Lantai yang tampil pertama untuk gedung ini. */
  setDefault(buildingId: BuildingId, floorId: FloorId): Promise<void>;
  /** Kode unit di lantai ini, untuk menyusun penggantian kode saat duplikasi. */
  unitCodes(id: FloorId): Promise<string[]>;
  /**
   * Salinan fitur, node, dan edge lantai ke lantai baru di gedung yang sama, atomik di server.
   * Konektor, titik asal, Info Point, denah, dan tautan lokasi tidak ikut.
   */
  duplicate(id: FloorId, input: FloorDuplicateInput): Promise<Floor>;
}

export function createFloorsRepository(db: Db): FloorsRepository {
  async function isVisible(id: FloorId) {
    const { data } = await db.from('floors').select('id').eq('id', id).maybeSingle();
    return data !== null;
  }

  async function fetchOne(id: FloorId): Promise<Floor> {
    const { data, error } = await db.from('floors').select(COLUMNS).eq('id', id).maybeSingle();
    if (error) throw toDataError(error);
    if (!data) throw new DataError('not_found', { message: 'Lantai tidak ditemukan.' });
    return mapFloorRow(data as unknown as FloorRow);
  }

  return {
    async list(buildingId) {
      const { data, error } = await db.from('floors').select(COLUMNS).eq('building_id', buildingId);
      if (error) throw toDataError(error);
      return sortFloorsTopDown((data as unknown as FloorRow[]).map(mapFloorRow));
    },

    get: fetchOne,

    async create(buildingId, input) {
      const building = await db
        .from('buildings')
        .select('venue_id')
        .eq('id', buildingId)
        .maybeSingle();
      if (building.error) throw toDataError(building.error);
      if (!building.data) throw new DataError('not_found', { message: 'Gedung tidak ditemukan.' });
      const { data, error } = await db
        .from('floors')
        .insert({ ...toColumns(input), building_id: buildingId, venue_id: building.data.venue_id })
        .select('id')
        .single();
      if (error) throw toDataError(error);
      return fetchOne(FloorIdSchema.parse(data.id));
    },

    async update(id, input) {
      const { data, error } = await db
        .from('floors')
        .update(toColumns(input))
        .eq('id', id)
        .select('id');
      if (error) throw toDataError(error);
      if (!data[0]) throw await zeroRowsError(() => isVisible(id));
      return fetchOne(id);
    },

    async remove(id) {
      const { data, error } = await db.from('floors').delete().eq('id', id).select('id');
      if (error) throw toDataError(error);
      if (!data[0]) throw await zeroRowsError(() => isVisible(id));
    },

    async setDefault(buildingId, floorId) {
      const { data, error } = await db
        .from('buildings')
        .update({ default_floor_id: floorId })
        .eq('id', buildingId)
        .select('id');
      if (error) throw toDataError(error);
      if (!data[0]) throw new DataError('forbidden');
    },

    async unitCodes(id) {
      const rows = await fetchAllPages((from, to) =>
        db
          .from('features')
          .select('unit_code')
          .eq('floor_id', id)
          .not('unit_code', 'is', null)
          .order('id')
          .range(from, to),
      );
      return rows.flatMap((row) => (row.unit_code ? [row.unit_code] : []));
    },

    async duplicate(id, input) {
      const { data, error } = await db.rpc('duplicate_floor', {
        p_floor_id: id,
        p_name: input.name.trim(),
        p_level: input.level,
        p_code_find: input.codeFind,
        p_code_replace: input.codeReplace,
      });
      if (error) throw toDataError(error);
      return fetchOne(FloorIdSchema.parse(data));
    },
  };
}
