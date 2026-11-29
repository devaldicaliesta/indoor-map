import { randomUUID } from 'node:crypto';
import {
  type AppRole,
  auditChanges,
  type FloorId,
  type LocationTypeId,
  LocationTypeIdSchema,
  type UserId,
  UserIdSchema,
  type VenueId,
  VenueIdSchema,
} from '@indoor/domain';
import { createClient } from '@supabase/supabase-js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createRepositories, type DataClient } from '../../src/client';
import type { Database } from '../../src/database.types';
import type { AuditFilters } from '../../src/repositories/audit';

const url = process.env.SUPABASE_API_URL ?? '';
const anonKey = process.env.SUPABASE_ANON_KEY ?? '';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
const PASSWORD = 'Integrasi-2026!';

const newDb = (key: string) =>
  createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

describe.runIf(url && anonKey && serviceKey)('audit perubahan data (Supabase lokal)', () => {
  const service = newDb(serviceKey);
  const suffix = randomUUID().slice(0, 8);
  const users: { id: UserId; data: DataClient }[] = [];
  let venueId: VenueId;
  let floorId: FloorId;
  let typeId: LocationTypeId;

  async function signIn(role: AppRole) {
    const email = `${role}-${suffix}-${users.length}@audit.test`;
    const created = await service.auth.admin.createUser({
      email,
      password: PASSWORD,
      email_confirm: true,
    });
    if (created.error) throw created.error;
    const id = UserIdSchema.parse(created.data.user.id);
    const insert = await service
      .from('profiles')
      .insert({ user_id: id, full_name: `Audit ${role}`, email, role });
    if (insert.error) throw insert.error;
    const db = newDb(anonKey);
    const session = await db.auth.signInWithPassword({ email, password: PASSWORD });
    if (session.error) throw session.error;
    const user = { id, data: createRepositories(db) };
    users.push(user);
    return user;
  }

  const filters = (overrides: Partial<AuditFilters> = {}): AuditFilters => ({
    actions: [],
    modules: [],
    userId: null,
    from: null,
    to: null,
    timeZone: 'Asia/Jakarta',
    ...overrides,
  });

  beforeAll(async () => {
    const venue = await service
      .from('venues')
      .insert({ name: `Venue Audit ${suffix}` })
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

  it('TC-ADM-03: perubahan lewat API tercatat dengan pelaku dan nilai sebelum/sesudah', async () => {
    const editor = await signIn('editor');
    const superAdmin = await signIn('super_admin');
    const id = randomUUID();
    const unit = (code: string) => ({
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
    });
    await editor.data.features.save(venueId, unit(`A-${suffix}`));
    await editor.data.features.save(venueId, unit(`B-${suffix}`));
    await editor.data.categories.create(venueId, typeId, {
      name: `Kategori ${suffix}`,
      icon: null,
      sortOrder: 1,
    });

    const map = await superAdmin.data.audit.listPage({
      q: suffix,
      page: 1,
      size: 25,
      filters: filters({ modules: ['map'], userId: editor.id }),
    });
    expect(map.rows.map((e) => e.action)).toEqual(['data_updated', 'data_created']);
    const [updated, created] = map.rows;
    expect(updated?.actor?.userId).toBe(editor.id);
    expect(updated?.module).toBe('map');
    expect(updated?.entityId).toBe(id);
    expect(updated && auditChanges(updated)).toEqual([
      { field: 'unit_code', from: `A-${suffix}`, to: `B-${suffix}` },
    ]);
    expect(created && auditChanges(created).map((c) => c.field)).toContain('geom');

    const locations = await superAdmin.data.audit.listPage({
      q: suffix,
      page: 1,
      size: 25,
      filters: filters({ modules: ['locations'] }),
    });
    expect(locations.rows.map((e) => [e.action, e.details.table, e.details.label])).toEqual([
      ['data_created', 'categories', `Kategori ${suffix}`],
    ]);
  });

  it('TC-ADM-04: export mengambil semua baris yang cocok, hanya untuk Super Admin', async () => {
    const editor = await signIn('editor');
    const superAdmin = await signIn('super_admin');
    for (const n of [1, 2, 3]) {
      await editor.data.categories.create(venueId, typeId, {
        name: `Ekspor ${n} ${suffix}`,
        icon: null,
        sortOrder: n,
      });
    }
    const exported = await superAdmin.data.audit.listForExport({
      q: `Ekspor`,
      filters: filters({ userId: editor.id }),
    });
    expect(exported.total).toBe(3);
    expect(exported.rows).toHaveLength(3);
    expect(exported.rows.every((e) => e.action === 'data_created')).toBe(true);

    const byEditor = await editor.data.audit.listForExport({ q: '', filters: filters() });
    expect(byEditor).toEqual({ rows: [], total: 0 });
  });
});
