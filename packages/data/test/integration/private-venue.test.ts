import { randomUUID } from 'node:crypto';
import type { VenueId } from '@indoor/domain';
import { createClient } from '@supabase/supabase-js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createRepositories, type DataClient } from '../../src/client';
import type { Database } from '../../src/database.types';
import { PRIVATE_NO_ACCESS, PRIVATE_VENUE } from '../../src/repositories/snapshots';

const url = process.env.SUPABASE_API_URL ?? '';
const anonKey = process.env.SUPABASE_ANON_KEY ?? '';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
const PASSWORD = 'Integrasi-2026!';

const newDb = (key: string) =>
  createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

type Role = 'admin' | 'editor' | 'viewer';

describe.runIf(url && anonKey && serviceKey)('peta privat (T-556b)', () => {
  const service = newDb(serviceKey);
  const suffix = randomUUID().slice(0, 8);
  const userIds: string[] = [];
  const anonDb = newDb(anonKey);
  const visitor = createRepositories(anonDb);
  let venueId = '' as VenueId;
  let unitId = '';
  let admin: DataClient;
  let editor: DataClient;
  let member: DataClient;
  let outsider: DataClient;

  async function signIn(role: Role, name: string, venues: 'all' | VenueId[]) {
    const email = `${name}-${suffix}@privat.test`;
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
    return createRepositories(db);
  }

  async function publishableVenue() {
    const venue = await admin.venues.create({
      name: `Privat ${suffix}`,
      address: null,
      center: { type: 'Point', coordinates: [106.8272, -6.1754] },
      timezone: 'Asia/Jakarta',
    });
    venueId = venue.id;
    const building = await admin.buildings.create(venueId, {
      name: 'Gedung',
      code: 'GP',
      footprint: null,
    });
    const floor = await admin.floors.create(building.id, { name: 'GF', level: 0, heightM: 4 });
    unitId = randomUUID();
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
      properties: { id: unitId, kind: 'unit', floorId: floor.id, unitCode: 'GP-GF-001' },
    });
    const path = randomUUID();
    const entrance = randomUUID();
    await admin.navGraph.apply(venueId, {
      saveNodes: [
        {
          id: path,
          floorId: floor.id,
          coordinates: [106.82718, -6.17542],
          role: 'path',
          featureId: null,
        },
        {
          id: entrance,
          floorId: floor.id,
          coordinates: [106.82716, -6.17542],
          role: 'entrance',
          featureId: unitId,
        },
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
      ],
      removeEdgeIds: [],
    });
  }

  const publicStatus = async (path: string) =>
    (await fetch(anonDb.storage.from('snapshots').getPublicUrl(path).data.publicUrl)).status;

  const privateFiles = async () =>
    ((await service.storage.from('private-snapshots').list(venueId)).data ?? []).map((f) => f.name);

  beforeAll(async () => {
    admin = await signIn('admin', 'admin', 'all');
    editor = await signIn('editor', 'editor', 'all');
    await publishableVenue();
    member = await signIn('viewer', 'anggota', [venueId]);
    outsider = await signIn('viewer', 'luar', []);
  });

  afterAll(async () => {
    if (venueId) {
      for (const bucket of ['snapshots', 'private-snapshots'] as const) {
        const files = (await service.storage.from(bucket).list(venueId)).data ?? [];
        if (files.length)
          await service.storage.from(bucket).remove(files.map((f) => `${venueId}/${f.name}`));
      }
      await service.from('venues').delete().eq('id', venueId);
    }
    for (const id of userIds) await service.auth.admin.deleteUser(id);
  });

  it('venue privat menolak anon untuk snapshot, graf, versi, dan data langsung; anggota bisa membuka', async () => {
    await admin.publications.publish(venueId);
    const published = await visitor.snapshots.latest(venueId);
    const graphPath = published.graphPath ?? '';
    expect(graphPath).not.toBe('');
    await service
      .from('closures')
      .insert({ venue_id: venueId, feature_id: unitId, reason: 'Uji privat' });

    await expect(editor.venues.setPrivacy(venueId, true)).rejects.toMatchObject({
      kind: 'forbidden',
    });
    await admin.venues.setPrivacy(venueId, true);
    expect((await admin.venues.get(venueId)).isPrivate).toBe(true);

    await expect(visitor.snapshots.latest(venueId)).rejects.toMatchObject({
      kind: 'forbidden',
      code: PRIVATE_VENUE,
    });
    expect(await publicStatus(`${venueId}/v1.json`)).toBeGreaterThanOrEqual(400);
    expect(await publicStatus(`${venueId}/${graphPath}`)).toBeGreaterThanOrEqual(400);
    expect(await publicStatus(`${venueId}/${graphPath}.gz`)).toBeGreaterThanOrEqual(400);
    const marker = await fetch(
      anonDb.storage.from('snapshots').getPublicUrl(`${venueId}/latest.json`).data.publicUrl,
    );
    expect(await marker.json()).toEqual({ private: true });
    expect(
      (await anonDb.storage.from('private-snapshots').download(`${venueId}/latest.json`)).error,
    ).not.toBeNull();
    expect(
      (await fetch(`${url}/storage/v1/object/public/private-snapshots/${venueId}/latest.json`))
        .status,
    ).toBeGreaterThanOrEqual(400);
    expect((await anonDb.from('publications').select('id').eq('venue_id', venueId)).data).toEqual(
      [],
    );
    expect((await anonDb.from('closures').select('id').eq('venue_id', venueId)).data).toEqual([]);

    const forMember = await member.snapshots.latest(venueId);
    expect(forMember.version).toBe(1);
    const graph = await member.snapshots.graph(venueId, graphPath);
    expect(graph.nodes.length).toBeGreaterThan(0);
    expect((await member.closures.listCurrent(venueId, new Date())).length).toBe(1);

    await expect(outsider.snapshots.latest(venueId)).rejects.toMatchObject({
      kind: 'forbidden',
      code: PRIVATE_NO_ACCESS,
    });
    expect((await outsider.closures.listCurrent(venueId, new Date())).length).toBe(0);
  });

  it('publish dan ekspor saat privat memakai bucket privat; kembali publik memindahkan semuanya', async () => {
    const { version } = await admin.publications.publish(venueId);
    expect(version).toBe(2);
    expect(await privateFiles()).toEqual(
      expect.arrayContaining(['v1.json', 'v2.json', 'latest.json']),
    );
    expect(await publicStatus(`${venueId}/v2.json`)).toBeGreaterThanOrEqual(400);
    expect((await privateFiles()).filter((name) => name.endsWith('.gz'))).toEqual([]);
    expect((await admin.publications.activeSnapshot(venueId))?.version).toBe(2);
    expect((await member.snapshots.latest(venueId)).version).toBe(2);

    await admin.venues.setPrivacy(venueId, false);
    expect((await visitor.snapshots.latest(venueId)).version).toBe(2);
    expect(await publicStatus(`${venueId}/v1.json`)).toBe(200);
    expect(await privateFiles()).toEqual([]);
    expect((await anonDb.from('closures').select('id').eq('venue_id', venueId)).data).toHaveLength(
      1,
    );
  });
});
