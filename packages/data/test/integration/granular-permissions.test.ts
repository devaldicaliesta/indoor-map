import { randomUUID } from 'node:crypto';
import {
  type AppRole,
  type FloorId,
  type LocationTypeId,
  LocationTypeIdSchema,
  type PermissionModule,
  type UserId,
  UserIdSchema,
  type VenueId,
  VenueIdSchema,
} from '@indoor/domain';
import { createClient } from '@supabase/supabase-js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createRepositories, type DataClient } from '../../src/client';
import type { Database } from '../../src/database.types';
import { DataError } from '../../src/errors';

const url = process.env.SUPABASE_API_URL ?? '';
const anonKey = process.env.SUPABASE_ANON_KEY ?? '';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
const PASSWORD = 'Integrasi-2026!';

const newDb = (key: string) =>
  createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

async function failure(promise: Promise<unknown>): Promise<DataError> {
  const error = await promise.then(
    () => null,
    (reason: unknown) => reason,
  );
  expect(error).toBeInstanceOf(DataError);
  return error as DataError;
}

describe.runIf(url && anonKey && serviceKey)('hak akses granular (Supabase lokal)', () => {
  const service = newDb(serviceKey);
  const suffix = randomUUID().slice(0, 8);
  const users: { id: UserId; data: DataClient }[] = [];
  let venueId: VenueId;
  let floorId: FloorId;
  let typeId: LocationTypeId;

  async function signIn(role: AppRole, modulePermissions: PermissionModule[] | null = null) {
    const email = `${role}-${suffix}-${users.length}@izin.test`;
    const created = await service.auth.admin.createUser({
      email,
      password: PASSWORD,
      email_confirm: true,
    });
    if (created.error) throw created.error;
    const id = UserIdSchema.parse(created.data.user.id);
    const insert = await service.from('profiles').insert({
      user_id: id,
      full_name: `Uji ${role}`,
      email,
      role,
      module_permissions: modulePermissions,
    });
    if (insert.error) throw insert.error;
    const db = newDb(anonKey);
    const session = await db.auth.signInWithPassword({ email, password: PASSWORD });
    if (session.error) throw session.error;
    const user = { id, data: createRepositories(db) };
    users.push(user);
    return user;
  }

  const unit = (code: string) => {
    const id = randomUUID();
    return {
      type: 'Feature' as const,
      geometry: {
        type: 'Polygon' as const,
        coordinates: [
          [
            [106.8271, -6.1753],
            [106.82728, -6.1753],
            [106.82728, -6.17548],
            [106.8271, -6.1753],
          ] as [number, number][],
        ],
      },
      properties: { id, kind: 'unit' as const, floorId, unitCode: code },
    };
  };

  beforeAll(async () => {
    const venue = await service
      .from('venues')
      .insert({ name: `Venue Izin ${suffix}` })
      .select('id')
      .single();
    if (venue.error) throw venue.error;
    venueId = VenueIdSchema.parse(venue.data.id);
    const building = await service
      .from('buildings')
      .insert({ venue_id: venueId, name: 'G', code: 'G' })
      .select('id')
      .single();
    if (building.error) throw building.error;
    const floor = await service
      .from('floors')
      .insert({ venue_id: venueId, building_id: building.data.id, name: 'GF', level: 0 })
      .select('id')
      .single();
    if (floor.error) throw floor.error;
    floorId = floor.data.id as FloorId;
    const type = await service
      .from('location_types')
      .insert({ venue_id: venueId, name: 'Ruang' })
      .select('id')
      .single();
    if (type.error) throw type.error;
    typeId = LocationTypeIdSchema.parse(type.data.id);
  });

  afterAll(async () => {
    if (venueId) await service.from('venues').delete().eq('id', venueId);
    for (const { id } of users) await service.auth.admin.deleteUser(id);
  });

  it('TC-ADM-01: berizin "hanya lokasi" ditolak server saat mengubah peta', async () => {
    const onlyLocations = await signIn('editor', ['locations']);
    await expect(
      onlyLocations.data.categories.create(venueId, typeId, {
        name: 'Ruang Rapat',
        icon: null,
        sortOrder: 1,
      }),
    ).resolves.toBeDefined();
    const denied = await failure(onlyLocations.data.features.save(venueId, unit('G-GF-001')));
    expect(denied.kind).toBe('forbidden');

    const fullEditor = await signIn('editor');
    const saved = unit('G-GF-002');
    await fullEditor.data.features.save(venueId, saved);
    expect((await failure(onlyLocations.data.features.remove(saved.properties.id))).kind).toBe(
      'forbidden',
    );
    const { count } = await service
      .from('features')
      .select('id', { count: 'exact', head: true })
      .eq('id', saved.properties.id);
    expect(count).toBe(1);
  });

  it('TC-SEC-71: hanya Super Admin yang mengatur izin, perubahan langsung berlaku', async () => {
    const superAdmin = await signIn('super_admin');
    const admin = await signIn('admin');
    const editor = await signIn('editor', ['locations']);

    expect(
      (await failure(admin.data.profiles.update(editor.id, { modulePermissions: ['map'] }))).kind,
    ).toBe('forbidden');
    expect((await superAdmin.data.profiles.getById(editor.id)).modulePermissions).toEqual([
      'locations',
    ]);

    const updated = await superAdmin.data.profiles.update(editor.id, {
      modulePermissions: ['routes', 'map'],
    });
    expect(updated.modulePermissions).toEqual(['map', 'routes']);
    await expect(editor.data.features.save(venueId, unit('G-GF-003'))).resolves.toBeUndefined();
  });

  it('TC-ADM-02: izin melebihi role ditolak saat disimpan', async () => {
    const superAdmin = await signIn('super_admin');
    const viewer = await signIn('viewer');
    const error = await failure(
      superAdmin.data.profiles.update(viewer.id, { modulePermissions: ['publish'] }),
    );
    expect(error.message).toBe('Role ini tidak bisa diberi izin modul: Publish.');
    expect((await superAdmin.data.profiles.getById(viewer.id)).modulePermissions).toBeNull();
  });
});
