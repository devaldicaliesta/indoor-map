import { randomUUID } from 'node:crypto';
import { DEFAULT_INFO_POINT_PLAYLIST, type VenueId } from '@indoor/domain';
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

describe.runIf(url && anonKey && serviceKey)('perangkat Info Point (T-561a)', () => {
  const service = newDb(serviceKey);
  const suffix = randomUUID().slice(0, 8);
  const userIds: string[] = [];
  // Perangkat Info Point tidak login.
  const device = createRepositories(newDb(anonKey));
  let venueId = '' as VenueId;
  let infoPointId = '';
  const code = `IP-${suffix}`.toUpperCase();
  let admin: DataClient;
  let editor: DataClient;

  async function signIn(role: 'admin' | 'editor', name: string) {
    const email = `${name}-${suffix}@perangkat.test`;
    const created = await service.auth.admin.createUser({
      email,
      password: PASSWORD,
      email_confirm: true,
    });
    const id = created.data.user?.id ?? '';
    userIds.push(id);
    await service
      .from('profiles')
      .insert({ user_id: id, full_name: name, email, role, all_venues: true });
    const db = newDb(anonKey);
    await db.auth.signInWithPassword({ email, password: PASSWORD });
    return createRepositories(db);
  }

  beforeAll(async () => {
    admin = await signIn('admin', 'admin');
    editor = await signIn('editor', 'editor');
    const venue = await admin.venues.create({
      name: `Perangkat ${suffix}`,
      address: null,
      center: { type: 'Point', coordinates: [106.8272, -6.1754] },
      timezone: 'Asia/Jakarta',
    });
    venueId = venue.id;
    // Venue baru mewajibkan pairing; test pertama memakai venue tanpa kewajiban (instalasi lama).
    expect(venue.infoPointPairingRequired).toBe(true);
    await expect(editor.venues.setInfoPointPairingRequired(venueId, false)).rejects.toMatchObject({
      kind: 'forbidden',
    });
    await admin.venues.setInfoPointPairingRequired(venueId, false);
    const building = await admin.buildings.create(venueId, {
      name: 'Gedung',
      code: 'GP',
      footprint: null,
    });
    const floor = await admin.floors.create(building.id, { name: 'GF', level: 0, heightM: 4 });
    const point = await admin.infoPoints.create(venueId, {
      code,
      name: 'Info Point Lobi',
      floorId: floor.id,
      coordinates: [106.8272, -6.1754],
      headingDeg: 0,
      nodeId: null,
      defaultMode: '2d',
      force2d: false,
      defaultLanguage: 'id',
      idleSeconds: 60,
      playlist: DEFAULT_INFO_POINT_PLAYLIST,
    });
    infoPointId = point.id;
  });

  afterAll(async () => {
    if (venueId) await service.from('venues').delete().eq('id', venueId);
    for (const id of userIds) await service.auth.admin.deleteUser(id);
  });

  const status = async (token: string | null) =>
    (await device.infoPoints.heartbeat(venueId, code, token, 3)).status;

  it('kode sekali pakai ditukar dengan token; kode ulang ditolak; Editor tidak bisa membuat kode', async () => {
    await expect(editor.infoPoints.createPairingCode(infoPointId)).rejects.toMatchObject({
      kind: 'forbidden',
    });
    const pairing = await admin.infoPoints.createPairingCode(infoPointId);
    expect(pairing.code).toMatch(/^[A-HJKMNP-Z2-9]{8}$/);
    expect(Date.parse(pairing.expiresAt) - Date.now()).toBeGreaterThan(9 * 60_000);

    const paired = await device.infoPoints.pair(pairing.code);
    expect(paired).toMatchObject({ venueId, infoPointCode: code });
    await expect(device.infoPoints.pair(pairing.code)).rejects.toMatchObject({
      kind: 'conflict',
      message: 'Kode pairing salah atau sudah kedaluwarsa. Minta kode baru di Admin.',
    });

    expect(await status(paired.token)).toBe('paired');
    const [listed] = await admin.infoPoints.listDevices(venueId);
    expect(listed).toMatchObject({ infoPointId, loadedVersion: 3 });
    expect(listed?.pairedAt).not.toBeNull();
    expect(listed?.lastHeartbeatAt).not.toBeNull();
    expect(await status(null)).toBe('open');
  });

  it('reload diminta Admin sampai ke heartbeat; cabut dan wajib pairing menutup perangkat', async () => {
    const { token } = await device.infoPoints.pair(
      (await admin.infoPoints.createPairingCode(infoPointId)).code,
    );
    expect(
      (await device.infoPoints.heartbeat(venueId, code, token, 3)).reloadRequestedAt,
    ).toBeNull();
    await expect(editor.infoPoints.requestReload(venueId)).rejects.toMatchObject({
      kind: 'forbidden',
    });
    expect(await admin.infoPoints.requestReload(venueId, infoPointId)).toBe(1);
    expect(
      (await device.infoPoints.heartbeat(venueId, code, token, 3)).reloadRequestedAt,
    ).not.toBeNull();

    await admin.infoPoints.revokeDevice(infoPointId);
    expect(await status(token)).toBe('open');
    await admin.venues.setInfoPointPairingRequired(venueId, true);
    expect(await status(token)).toBe('pairing_required');
    expect((await device.infoPoints.heartbeat(venueId, 'TIDAK-ADA', null, 3)).status).toBe(
      'unknown',
    );
  });
});
