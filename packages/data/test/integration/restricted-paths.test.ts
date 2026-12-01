import { randomUUID } from 'node:crypto';
import {
  type AccessGroup,
  type BuildingId,
  restrictedGraphPath,
  type VenueId,
} from '@indoor/domain';
import { createClient } from '@supabase/supabase-js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createRepositories, type DataClient } from '../../src/client';
import type { Database } from '../../src/database.types';

const url = process.env.SUPABASE_API_URL ?? '';
const anonKey = process.env.SUPABASE_ANON_KEY ?? '';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
const PASSWORD = 'Integrasi-2026!';

const newDb = (key: string) =>
  createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

type Role = 'admin' | 'editor' | 'viewer';

describe.runIf(url && anonKey && serviceKey)('jalur terbatas (T-557a)', () => {
  const service = newDb(serviceKey);
  const suffix = randomUUID().slice(0, 8);
  const userIds: string[] = [];
  const anonDb = newDb(anonKey);
  const visitor = createRepositories(anonDb);
  let venueId = '' as VenueId;
  let otherVenueId = '' as VenueId;
  let staffEdgeId = '';
  let buildingId = '' as BuildingId;
  let groundFloorId = '';
  let staff: AccessGroup;
  let admin: DataClient;
  let editor: DataClient;
  let member: DataClient;
  let colleague: DataClient;
  let stranger: DataClient;

  async function signIn(role: Role, name: string, venues: 'all' | VenueId[]) {
    const email = `${name}-${suffix}@terbatas.test`;
    const created = await service.auth.admin.createUser({
      email,
      password: PASSWORD,
      email_confirm: true,
    });
    const id = created.data.user?.id ?? '';
    userIds.push(id);
    await service.from('profiles').insert({
      user_id: id,
      full_name: `${name} ${suffix}`,
      email,
      role,
      all_venues: venues === 'all',
    });
    if (venues !== 'all') {
      await service.from('venue_members').insert(venues.map((v) => ({ venue_id: v, user_id: id })));
    }
    const db = newDb(anonKey);
    await db.auth.signInWithPassword({ email, password: PASSWORD });
    return { id, repos: createRepositories(db) };
  }

  /** Unit dengan titik masuk di jalur publik, dan lorong staf dari jalur itu ke node lain. */
  async function venueWithStaffPath() {
    const venue = await admin.venues.create({
      name: `Terbatas ${suffix}`,
      address: null,
      center: { type: 'Point', coordinates: [106.8272, -6.1754] },
      timezone: 'Asia/Jakarta',
    });
    venueId = venue.id;
    const building = await admin.buildings.create(venueId, {
      name: 'Gedung',
      code: 'GT',
      footprint: null,
    });
    const floor = await admin.floors.create(building.id, { name: 'GF', level: 0, heightM: 4 });
    buildingId = building.id;
    groundFloorId = floor.id;
    const unitId = randomUUID();
    await admin.features.save(venueId, {
      type: 'Feature',
      id: unitId,
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [106.8271, -6.1754],
            [106.8272, -6.1754],
            [106.8272, -6.1755],
            [106.8271, -6.1754],
          ],
        ],
      },
      properties: { id: unitId, kind: 'unit', floorId: floor.id, unitCode: 'GT-GF-001' },
    });
    const path = randomUUID();
    const entrance = randomUUID();
    const back = randomUUID();
    staffEdgeId = randomUUID();
    const node = (
      id: string,
      lng: number,
      role: 'path' | 'entrance',
      featureId: string | null,
    ) => ({
      id,
      floorId: floor.id,
      coordinates: [lng, -6.17542] as [number, number],
      role,
      featureId,
    });
    await admin.navGraph.apply(venueId, {
      saveNodes: [
        node(path, 106.82718, 'path', null),
        node(entrance, 106.82716, 'entrance', unitId),
        node(back, 106.8273, 'path', null),
      ],
      removeNodeIds: [],
      saveEdges: [
        {
          id: randomUUID(),
          floorId: floor.id,
          from: path,
          to: entrance,
          lengthM: 2.2,
          accessible: true,
        },
        {
          id: staffEdgeId,
          floorId: floor.id,
          from: path,
          to: back,
          lengthM: 13.2,
          accessible: true,
        },
      ],
      removeEdgeIds: [],
    });
  }

  beforeAll(async () => {
    admin = (await signIn('admin', 'admin', 'all')).repos;
    await venueWithStaffPath();
    const other = await admin.venues.create({
      name: `Lain ${suffix}`,
      address: null,
      center: { type: 'Point', coordinates: [106.8272, -6.1754] },
      timezone: 'Asia/Jakarta',
    });
    otherVenueId = other.id;
    editor = (await signIn('editor', 'editor', [venueId])).repos;
    const memberUser = await signIn('viewer', 'staf', [venueId]);
    member = memberUser.repos;
    colleague = (await signIn('viewer', 'rekan', [venueId])).repos;
    stranger = (await signIn('viewer', 'asing', [otherVenueId])).repos;

    staff = await admin.accessGroups.create(venueId, '  Staf  ');
    await admin.accessGroups.addMember(staff.id, memberUser.id);
    // Penanda di Editor dibuat di T-557b; di sini lewat kunci layanan.
    await service.from('nav_edges').update({ access_group_id: staff.id }).eq('id', staffEdgeId);
  });

  afterAll(async () => {
    for (const id of [venueId, otherVenueId].filter(Boolean)) {
      for (const bucket of ['snapshots', 'restricted-graphs'] as const) {
        const prefixes = bucket === 'snapshots' ? [id] : [`${id}/v1`, `${id}/v2`, `${id}/v3`];
        for (const prefix of prefixes) {
          const files = (await service.storage.from(bucket).list(prefix)).data ?? [];
          if (files.length)
            await service.storage.from(bucket).remove(files.map((f) => `${prefix}/${f.name}`));
        }
      }
      await service.from('nav_edges').update({ access_group_id: null }).eq('venue_id', id);
      await service.from('venues').delete().eq('id', id);
    }
    for (const id of userIds) await service.auth.admin.deleteUser(id);
  });

  it('kelompok: nama dirapikan dan unik per venue; Editor tidak bisa mengelola', async () => {
    expect(staff.name).toBe('Staf');
    await expect(admin.accessGroups.create(venueId, 'staf')).rejects.toMatchObject({
      kind: 'conflict',
    });
    await expect(admin.accessGroups.create(venueId, ' ')).rejects.toMatchObject({
      kind: 'invalid',
    });
    await expect(editor.accessGroups.create(venueId, 'Teknisi')).rejects.toMatchObject({
      kind: 'forbidden',
    });
    expect((await editor.accessGroups.list(venueId)).map((g) => [g.name, g.memberCount])).toEqual([
      ['Staf', 1],
    ]);
    // Calon anggota: akun dengan akses venue ini; akun venue lain tidak ikut.
    const candidates = (await admin.accessGroups.candidates(venueId)).map((c) => c.email);
    expect(candidates.some((email) => email.startsWith('staf-'))).toBe(true);
    expect(candidates.some((email) => email.startsWith('asing-'))).toBe(false);
    expect(await stranger.accessGroups.list(venueId)).toEqual([]);
  });

  it('snapshot publik tanpa jalur terbatas; hanya anggota yang mengunduh graf kelompoknya', async () => {
    const { version } = await admin.publications.publish(venueId);
    const published = await visitor.snapshots.latestWithGraph(venueId);
    expect(published.graph.edges.map((e) => e.id)).not.toContain(staffEdgeId);
    expect(JSON.stringify(published)).not.toContain(staff.id);
    const full = await service.storage.from('snapshots').download(`${venueId}/v${version}.json`);
    expect(await full.data?.text()).not.toContain(staffEdgeId);

    const [graph] = await member.accessGroups.restrictedGraphs(venueId, version);
    expect(graph?.graph.edges.map((e) => e.id)).toEqual([staffEdgeId]);
    expect((await member.accessGroups.mine(venueId)).map((g) => g.name)).toEqual(['Staf']);

    expect(await colleague.accessGroups.restrictedGraphs(venueId, version)).toEqual([]);
    const path = restrictedGraphPath(venueId, version, staff.id);
    for (const db of [anonDb]) {
      expect((await db.storage.from('restricted-graphs').download(path)).error).not.toBeNull();
    }
    expect(
      (await fetch(`${url}/storage/v1/object/public/restricted-graphs/${path}`)).status,
    ).toBeGreaterThanOrEqual(400);
    expect(await stranger.accessGroups.restrictedGraphs(venueId, version)).toEqual([]);
    expect(await visitor.accessGroups.restrictedGraphs(venueId, version)).toEqual([]);
  });

  it('rollback ikut menerbitkan ulang graf terbatas versi lama', async () => {
    // v2 tanpa lorong staf; kembali ke v1 menerbitkan lorong itu lagi sebagai v3.
    await service.from('nav_edges').update({ access_group_id: null }).eq('id', staffEdgeId);
    const second = await admin.publications.publish(venueId);
    expect(second.version).toBe(2);
    expect(await member.accessGroups.restrictedGraphs(venueId, 2)).toEqual([]);
    expect(
      (await visitor.snapshots.latestWithGraph(venueId)).graph.edges.map((e) => e.id),
    ).toContain(staffEdgeId);
    await service.from('nav_edges').update({ access_group_id: staff.id }).eq('id', staffEdgeId);

    const { version } = await admin.publications.rollback(venueId, 1);
    expect(version).toBe(3);
    const [graph] = await member.accessGroups.restrictedGraphs(venueId, version);
    expect(graph?.graph.edges.map((e) => e.id)).toEqual([staffEdgeId]);
    const published = await visitor.snapshots.latestWithGraph(venueId);
    expect(published.graph.edges.map((e) => e.id)).not.toContain(staffEdgeId);
  });

  it('konektor disimpan dengan kelompok akses; tanpa isian kelompoknya tetap', async () => {
    const upper = await admin.floors.create(buildingId, {
      name: 'L1',
      level: 1,
      heightM: 4,
    });
    const id = randomUUID();
    const base = {
      id,
      kind: 'stairs' as const,
      name: 'Tangga servis',
      direction: null,
      accessible: false,
      floorIds: [groundFloorId, upper.id],
      position: [106.8273, -6.17542] as [number, number],
    };
    await editor.connectors.save(venueId, { ...base, accessGroupId: staff.id });
    const saved = async () =>
      (await editor.connectors.listByVenue(venueId)).find((c) => c.id === id)?.accessGroupId;
    expect(await saved()).toBe(staff.id);
    await editor.connectors.save(venueId, { ...base, name: 'Tangga servis timur' });
    expect(await saved()).toBe(staff.id);
    await editor.connectors.save(venueId, { ...base, accessGroupId: null });
    expect(await saved()).toBeUndefined();
    await editor.connectors.remove(id);
  });

  it('kelompok yang masih menandai jalur tidak bisa dihapus', async () => {
    await expect(admin.accessGroups.remove(staff.id)).rejects.toMatchObject({ kind: 'conflict' });
  });
});
