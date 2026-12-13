import { randomUUID } from 'node:crypto';
import type { VenueId } from '@indoor/domain';
import { createClient } from '@supabase/supabase-js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createRepositories, type DataClient } from '../../src/client';
import type { Database } from '../../src/database.types';
import { sql } from './psql';

const url = process.env.SUPABASE_API_URL ?? '';
const anonKey = process.env.SUPABASE_ANON_KEY ?? '';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
const PASSWORD = 'Integrasi-2026!';

const newDb = (key: string) =>
  createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

const scheduleSecret = () =>
  sql(
    `select decrypted_secret from vault.decrypted_secrets where name = 'publish_schedule_secret'`,
  );

/** Panggilan pg_cron ke Edge Function `publish`, dijalankan langsung dari test. */
const runSchedules = (secret: string | null) =>
  fetch(`${url}/functions/v1/publish`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(secret === null ? {} : { 'x-publish-schedule-secret': secret }),
    },
    body: JSON.stringify({ mode: 'scheduled' }),
  });

const makeDue = (scheduleId: string) =>
  sql(
    `update public.publish_schedules set run_at = now() - interval '1 second' where id = '${scheduleId}'`,
  );

const inOneHour = () => new Date(Date.now() + 3_600_000).toISOString();

// Butuh Edge Function lokal (`supabase start` menjalankan edge runtime).
describe.runIf(url && anonKey && serviceKey)('publish terjadwal', () => {
  const service = newDb(serviceKey);
  const suffix = randomUUID().slice(0, 8);
  const userIds: string[] = [];
  const visitor = createRepositories(newDb(anonKey));
  let venueId = '' as VenueId;
  let admin: DataClient;
  let editor: DataClient;
  let adminId = '';

  afterAll(async () => {
    if (venueId) {
      await service.storage
        .from('snapshots')
        .remove([`${venueId}/v1.json`, `${venueId}/v1.graph.json.gz`, `${venueId}/latest.json`]);
      await service.from('venues').delete().eq('id', venueId);
    }
    for (const id of userIds) await service.auth.admin.deleteUser(id);
  });

  async function signIn(role: 'admin' | 'editor') {
    const email = `${role}-${suffix}@schedule.test`;
    const created = await service.auth.admin.createUser({
      email,
      password: PASSWORD,
      email_confirm: true,
    });
    const id = created.data.user?.id ?? '';
    userIds.push(id);
    await service
      .from('profiles')
      .insert({ user_id: id, full_name: `${role} ${suffix}`, email, role });
    const db = newDb(anonKey);
    await db.auth.signInWithPassword({ email, password: PASSWORD });
    return { id, data: createRepositories(db) };
  }

  beforeAll(async () => {
    const a = await signIn('admin');
    admin = a.data;
    adminId = a.id;
    editor = (await signIn('editor')).data;
  });

  it('draft bermasalah batal dengan notifikasi; draft valid terbit atas nama penjadwal', async () => {
    const venue = await admin.venues.create({
      name: `Jadwal ${suffix}`,
      address: null,
      center: { type: 'Point', coordinates: [106.8272, -6.1754] },
      timezone: 'Asia/Jakarta',
    });
    venueId = venue.id;
    const building = await admin.buildings.create(venueId, {
      name: 'Gedung Utama',
      code: 'GU',
      footprint: null,
    });
    const floor = await admin.floors.create(building.id, { name: 'GF', level: 0, heightM: 4 });
    const unitId = randomUUID();
    await admin.features.save(venueId, {
      type: 'Feature',
      id: unitId,
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [106.82712, -6.1754],
            [106.8272, -6.1754],
            [106.8272, -6.1755],
            [106.82712, -6.1754],
          ],
        ],
      },
      properties: { id: unitId, kind: 'unit', floorId: floor.id, unitCode: 'GU-GF-001' },
    });

    await expect(admin.publishSchedules.schedule(venueId, inOneHour())).resolves.toBeTruthy();
    await expect(editor.publishSchedules.schedule(venueId, inOneHour())).rejects.toMatchObject({
      kind: 'forbidden',
    });
    await expect(admin.publishSchedules.schedule(venueId, inOneHour())).rejects.toMatchObject({
      kind: 'conflict',
    });

    // Unit tanpa titik masuk: Error validasi saat jadwal jatuh tempo.
    const [first] = await editor.publishSchedules.list(venueId);
    expect(first).toMatchObject({ status: 'pending', createdByName: `admin ${suffix}` });
    makeDue(first?.id ?? '');
    expect((await runSchedules(null)).status).toBe(401);
    expect((await runSchedules('tebakan')).status).toBe(401);
    const failed = (await (await runSchedules(scheduleSecret())).json()) as {
      results: { scheduleId: string; error?: string }[];
    };
    expect(failed.results).toEqual([
      { scheduleId: first?.id, error: expect.stringContaining('Publish dibatalkan') },
    ]);
    expect((await admin.publishSchedules.list(venueId))[0]).toMatchObject({
      status: 'failed',
      error: expect.stringContaining('Error validasi'),
    });
    expect(await admin.publications.active(venueId)).toBeNull();
    expect(
      sql(
        `select count(*) from public.account_notices where user_id = '${adminId}' and details ->> 'origin' = 'scheduled_failed'`,
      ),
    ).toBe('1');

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

    const second = await admin.publishSchedules.schedule(venueId, inOneHour(), 'Rilis terjadwal');
    makeDue(second.id);
    const published = (await (await runSchedules(scheduleSecret())).json()) as {
      results: { scheduleId: string; version?: number }[];
    };
    expect(published.results).toEqual([{ scheduleId: second.id, version: 1 }]);
    expect(await admin.publications.active(venueId)).toMatchObject({
      version: 1,
      publisherName: `admin ${suffix}`,
    });
    expect((await visitor.snapshots.latest(venueId)).version).toBe(1);
    expect((await admin.publishSchedules.list(venueId))[0]).toMatchObject({
      status: 'published',
      publicationVersion: 1,
    });
  });

  it('jadwal yang dibatalkan tidak terbit', async () => {
    const schedule = await admin.publishSchedules.schedule(venueId, inOneHour());
    await expect(editor.publishSchedules.cancel(schedule.id)).rejects.toMatchObject({
      kind: 'forbidden',
    });
    expect((await admin.publishSchedules.cancel(schedule.id)).status).toBe('cancelled');
    makeDue(schedule.id);
    const run = (await (await runSchedules(scheduleSecret())).json()) as { results: unknown[] };
    expect(run.results).toEqual([]);
    expect((await admin.publications.active(venueId))?.version).toBe(1);
  });
});
