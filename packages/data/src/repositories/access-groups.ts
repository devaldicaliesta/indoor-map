import {
  type AccessGroup,
  type AccessGroupId,
  AccessGroupIdSchema,
  accessGroupName,
  parseRestrictedGraph,
  type RestrictedGraph,
  restrictedGraphPath,
  type VenueId,
  VenueIdSchema,
} from '@indoor/domain';
import type { Tables } from '../database.types';
import { DataError, toDataError } from '../errors';
import { zeroRowsError } from '../mutations';
import type { Db } from '../supabase';

const RESTRICTED_BUCKET = 'restricted-graphs';
const COLUMNS = 'id, venue_id, name';

type AccessGroupRow = Pick<Tables<'access_groups'>, 'id' | 'venue_id' | 'name'>;

const mapRow = (row: AccessGroupRow): AccessGroup => ({
  id: AccessGroupIdSchema.parse(row.id),
  venueId: VenueIdSchema.parse(row.venue_id),
  name: row.name,
});

/** Storage membalas 400/404 untuk objek yang tidak ada atau tidak boleh dibaca. */
function isMissingObject(error: unknown): boolean {
  const status =
    typeof error === 'object' && error !== null && 'status' in error ? error.status : 0;
  const code =
    typeof error === 'object' && error !== null && 'statusCode' in error ? error.statusCode : '';
  return status === 400 || status === 404 || code === '404';
}

function checkedName(input: string): string {
  const result = accessGroupName(input);
  if ('error' in result) throw new DataError('invalid', { message: result.error });
  return result.name;
}

/** Kelompok beserta jumlah anggotanya (halaman Kelompok akses). */
export interface AccessGroupWithMembers extends AccessGroup {
  memberCount: number;
}

/** Akun aktif yang boleh menjadi anggota kelompok di venue ini (punya akses ke venue). */
export interface AccessGroupCandidate {
  userId: string;
  fullName: string;
  email: string;
}

/** Kelompok akses jalur terbatas dan anggotanya; graf terbatas untuk pengguna yang login. */
export interface AccessGroupsRepository {
  /** Kelompok venue beserta jumlah anggota, urut nama. */
  list(venueId: VenueId): Promise<AccessGroupWithMembers[]>;
  /** Calon anggota: akun aktif dengan akses ke venue, urut nama. */
  candidates(venueId: VenueId): Promise<AccessGroupCandidate[]>;
  create(venueId: VenueId, name: string): Promise<AccessGroup>;
  rename(id: AccessGroupId, name: string): Promise<AccessGroup>;
  /** Ditolak server bila kelompok masih menandai jalur, konektor, atau area. */
  remove(id: AccessGroupId): Promise<void>;
  /** Id pengguna anggota kelompok. */
  members(id: AccessGroupId): Promise<string[]>;
  addMember(id: AccessGroupId, userId: string): Promise<void>;
  removeMember(id: AccessGroupId, userId: string): Promise<void>;
  /** Kelompok venue yang beranggotakan pengguna yang sedang login; kosong tanpa login. */
  mine(venueId: VenueId): Promise<AccessGroup[]>;
  /**
   * Graf terbatas versi `version` untuk setiap kelompok pengguna. Kelompok yang belum punya jalur
   * di versi itu (berkasnya tidak ada) dilewati.
   */
  restrictedGraphs(venueId: VenueId, version: number): Promise<RestrictedGraph[]>;
}

export function createAccessGroupsRepository(db: Db): AccessGroupsRepository {
  async function isVisible(id: AccessGroupId): Promise<boolean> {
    const { data } = await db.from('access_groups').select('id').eq('id', id).maybeSingle();
    return data !== null;
  }

  async function mine(venueId: VenueId): Promise<AccessGroup[]> {
    const { data: session } = await db.auth.getSession();
    const userId = session.session?.user.id;
    if (!userId) return [];
    const { data, error } = await db
      .from('access_group_members')
      .select('group:access_groups!inner(id, venue_id, name)')
      .eq('user_id', userId)
      .eq('group.venue_id', venueId);
    if (error) throw toDataError(error);
    return data.map((row) => mapRow(row.group)).sort((a, b) => a.name.localeCompare(b.name, 'id'));
  }

  return {
    async list(venueId) {
      const { data, error } = await db
        .from('access_groups')
        .select(`${COLUMNS}, access_group_members(count)`)
        .eq('venue_id', venueId)
        .order('name');
      if (error) throw toDataError(error);
      return data.map((row) => ({
        ...mapRow(row),
        memberCount: row.access_group_members[0]?.count ?? 0,
      }));
    },

    async candidates(venueId) {
      const [profiles, members] = await Promise.all([
        db.from('profiles').select('user_id, full_name, email, all_venues').eq('is_active', true),
        db.from('venue_members').select('user_id').eq('venue_id', venueId),
      ]);
      if (profiles.error) throw toDataError(profiles.error);
      if (members.error) throw toDataError(members.error);
      const inVenue = new Set(members.data.map((m) => m.user_id));
      return profiles.data
        .filter((p) => p.all_venues || inVenue.has(p.user_id))
        .map((p) => ({ userId: p.user_id, fullName: p.full_name, email: p.email }))
        .sort((a, b) => a.fullName.localeCompare(b.fullName, 'id'));
    },

    async create(venueId, name) {
      const { data, error } = await db
        .from('access_groups')
        .insert({ venue_id: venueId, name: checkedName(name) })
        .select(COLUMNS)
        .single();
      if (error) throw toDataError(error);
      return mapRow(data);
    },

    async rename(id, name) {
      const { data, error } = await db
        .from('access_groups')
        .update({ name: checkedName(name) })
        .eq('id', id)
        .select(COLUMNS);
      if (error) throw toDataError(error);
      const [row] = data;
      if (!row) throw await zeroRowsError(() => isVisible(id));
      return mapRow(row);
    },

    async remove(id) {
      const { data, error } = await db.from('access_groups').delete().eq('id', id).select('id');
      if (error) throw toDataError(error);
      if (data.length === 0) throw await zeroRowsError(() => isVisible(id));
    },

    async members(id) {
      const { data, error } = await db
        .from('access_group_members')
        .select('user_id')
        .eq('group_id', id)
        .order('user_id');
      if (error) throw toDataError(error);
      return data.map((row) => row.user_id);
    },

    async addMember(id, userId) {
      const { error } = await db
        .from('access_group_members')
        .insert({ group_id: id, user_id: userId });
      if (error) throw toDataError(error);
    },

    async removeMember(id, userId) {
      const { data, error } = await db
        .from('access_group_members')
        .delete()
        .eq('group_id', id)
        .eq('user_id', userId)
        .select('user_id');
      if (error) throw toDataError(error);
      if (data.length === 0) throw await zeroRowsError(() => isVisible(id));
    },

    mine,

    async restrictedGraphs(venueId, version) {
      const groups = await mine(venueId);
      const graphs = await Promise.all(
        groups.map(async (group) => {
          const { data, error } = await db.storage
            .from(RESTRICTED_BUCKET)
            .download(restrictedGraphPath(venueId, version, group.id));
          // Kelompok tanpa jalur di versi ini tidak punya berkas; bukan galat.
          if (error && isMissingObject(error)) return null;
          if (error) throw toDataError(error);
          return parseRestrictedGraph(JSON.parse(await data.text()) as unknown);
        }),
      );
      return graphs.filter((graph): graph is RestrictedGraph => graph !== null);
    },
  };
}
