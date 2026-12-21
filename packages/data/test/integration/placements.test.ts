import { randomUUID } from 'node:crypto';
import type { PlacementInput, VenueId } from '@indoor/domain';
import { createClient } from '@supabase/supabase-js';
import { afterAll, describe, expect, it } from 'vitest';
import { createRepositories } from '../../src/client';
import type { Database } from '../../src/database.types';

const url = process.env.SUPABASE_API_URL ?? '';
const anonKey = process.env.SUPABASE_ANON_KEY ?? '';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
const PASSWORD = 'Integrasi-2026!';
const HOUR = 3_600_000;

const newDb = (key: string) =>
  createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

const at = (offsetHours: number) => new Date(Date.now() + offsetHours * HOUR).toISOString();

const input = (overrides: Partial<PlacementInput> = {}): PlacementInput => ({
  kind: 'ad',
  slot: 'visitor_banner',
  title: { id: 'Diskon Kopi', en: '' },
  summary: { id: '', en: '' },
  imagePath: null,
  linkUrl: null,
  locationId: null,
  advertiserName: 'Kafe Contoh',
  startsAt: at(-1),
  endsAt: at(24),
  priority: 0,
  featuredLocationIds: [],
  ...overrides,
});

const png = (bytes: number) =>
  new File([new Uint8Array(bytes)], 'iklan.png', { type: 'image/png' });

describe.runIf(url && anonKey && serviceKey)('iklan dan sponsor (Supabase lokal)', () => {
  const service = newDb(serviceKey);
  const suffix = randomUUID().slice(0, 8);
  const userIds: string[] = [];
  let venueId = '';

  afterAll(async () => {
    if (venueId) {
      const { data } = await service.storage.from('public-assets').list(`placements/${venueId}`);
      const paths = (data ?? []).map((o) => `placements/${venueId}/${o.name}`);
      await service.from('venues').delete().eq('id', venueId);
      if (paths.length) await service.storage.from('public-assets').remove(paths);
    }
    for (const id of userIds) await service.auth.admin.deleteUser(id);
  });

  async function signIn(role: 'admin' | 'editor' | 'operator' | 'viewer') {
    const email = `${role}-${suffix}-${userIds.length}@placements.test`;
    const created = await service.auth.admin.createUser({
      email,
      password: PASSWORD,
      email_confirm: true,
    });
    const id = created.data.user?.id ?? '';
    userIds.push(id);
    await service.from('profiles').insert({ user_id: id, full_name: role, email, role });
    const db = newDb(anonKey);
    await db.auth.signInWithPassword({ email, password: PASSWORD });
    return { ...createRepositories(db), db };
  }

  it('Editor mengajukan, Admin memoderasi, anon hanya membaca yang disetujui', async () => {
    const admin = await signIn('admin');
    const venue = await admin.venues.create({
      name: `Iklan ${suffix}`,
      address: null,
      center: null,
      timezone: 'Asia/Jakarta',
    });
    venueId = venue.id;
    const id = venue.id as VenueId;
    const type = await service
      .from('location_types')
      .insert({ venue_id: id, name: 'Ruang' })
      .select('id')
      .single();
    const cafe = await service
      .from('locations')
      .insert({ venue_id: id, location_type_id: type.data?.id ?? '', name: 'Kafe' })
      .select('id')
      .single();
    const cafeId = cafe.data?.id ?? '';

    const editor = await signIn('editor');
    await expect(editor.placements.uploadImage(id, png(2 * 1024 * 1024 + 1))).rejects.toThrow(
      'Maksimal 2 MB',
    );
    const imagePath = await editor.placements.uploadImage(id, png(64));
    expect(imagePath).toMatch(new RegExp(`^placements/${id}/[0-9a-f-]{36}\\.png$`));

    const ad = await editor.placements.create(
      id,
      input({
        title: { id: '  Diskon Kopi  ', en: 'Coffee Deal' },
        imagePath,
        linkUrl: 'https://contoh.id/promo',
        locationId: cafeId,
        featuredLocationIds: [cafeId],
      }),
    );
    expect(ad).toMatchObject({
      status: 'draft',
      title: { id: 'Diskon Kopi', en: 'Coffee Deal' },
      featuredLocationIds: [cafeId],
    });
    const page = await editor.placements.listPage(id, {
      q: 'kopi',
      filters: { statuses: ['draft'], slots: [] },
      page: 0,
      size: 20,
    });
    expect(page.rows.map((p) => p.id)).toEqual([ad.id]);

    expect((await editor.placements.submit(ad.id)).status).toBe('pending_review');
    await expect(editor.placements.moderate(ad.id, { approve: true })).rejects.toMatchObject({
      kind: 'forbidden',
    });

    const operator = await signIn('operator');
    await expect(operator.placements.create(id, input())).rejects.toMatchObject({
      kind: 'forbidden',
    });
    const viewer = await signIn('viewer');
    await expect(viewer.placements.submit(ad.id)).rejects.toMatchObject({ kind: 'forbidden' });

    await expect(admin.placements.moderate(ad.id, { approve: false, reason: ' ' })).rejects.toThrow(
      'Alasan penolakan wajib diisi.',
    );
    const approved = await admin.placements.moderate(ad.id, { approve: true });
    expect(approved.status).toBe('approved');
    expect(approved.moderatedAt).not.toBeNull();

    const anon = createRepositories(newDb(anonKey));
    const live = await anon.placements.listLive(id);
    expect(live.map((p) => p.id)).toEqual([ad.id]);
    // Anon tidak menerima data moderasi (siapa yang menyetujui dan kapan).
    expect(live[0]).toMatchObject({ status: 'approved', moderatedBy: null, moderatedAt: null });

    // Menyimpan isi yang sama tidak mengulang persetujuan; mengubah isi mengulangnya.
    const same = await editor.placements.update(ad.id, {
      ...input(),
      ...approved,
    });
    expect(same.status).toBe('approved');
    const changed = await editor.placements.update(ad.id, {
      ...approved,
      featuredLocationIds: [],
    });
    expect(changed.status).toBe('pending_review');
    expect(await anon.placements.listLive(id)).toEqual([]);

    const rejected = await admin.placements.moderate(ad.id, {
      approve: false,
      reason: 'Gambar buram',
    });
    expect(rejected).toMatchObject({ status: 'rejected', rejectReason: 'Gambar buram' });

    // Gambar yang dirujuk iklan tidak bisa dihapus lewat Storage.
    await editor.placements.update(ad.id, { ...rejected, imagePath: null });
    const reused = await editor.placements.uploadImage(id, png(64));
    await editor.placements.update(ad.id, { ...rejected, imagePath: reused });
    const { data: removed } = await editor.db.storage.from('public-assets').remove([reused]);
    expect(removed).toEqual([]);

    await editor.placements.remove(ad.id);
    await expect(editor.placements.get(ad.id)).rejects.toMatchObject({ kind: 'not_found' });
  });

  it('sponsor pencarian kedua pada waktu yang tumpang tindih ditolak', async () => {
    const editor = await signIn('editor');
    const id = venueId as VenueId;
    const first = await editor.placements.create(
      id,
      input({ kind: 'sponsor', slot: 'search_featured', title: { id: 'Sponsor A', en: '' } }),
    );
    await editor.placements.submit(first.id);
    const second = await editor.placements.create(
      id,
      input({ kind: 'sponsor', slot: 'search_featured', title: { id: 'Sponsor B', en: '' } }),
    );
    await expect(editor.placements.submit(second.id)).rejects.toThrow(
      'Slot sponsor pencarian sudah dipakai sponsor lain pada rentang waktu ini.',
    );
    expect((await editor.placements.end(first.id)).status).toBe('ended');
    expect((await editor.placements.submit(second.id)).status).toBe('pending_review');
  });

  it('gambar pustaka media disalin ke folder iklan; server tetap menolak yang lebih dari 2 MB', async () => {
    const editor = await signIn('editor');
    const id = venueId as VenueId;
    const library = editor.db.storage.from('public-assets');
    const small = `locations/${id}/pustaka-${suffix}.png`;
    const large = `locations/${id}/besar-${suffix}.png`;
    await library.upload(small, png(64), { contentType: 'image/png' });
    await library.upload(large, png(2 * 1024 * 1024 + 1), { contentType: 'image/png' });

    const copied = await editor.placements.copyImage(id, {
      path: small,
      mimeType: 'image/png',
      sizeBytes: 64,
    });
    expect(copied).toMatch(new RegExp(`^placements/${id}/[0-9a-f-]{36}\\.png$`));
    const ad = await editor.placements.create(id, input({ imagePath: copied }));
    expect(ad.imagePath).toBe(copied);

    await expect(
      editor.placements.copyImage(id, { path: large, mimeType: 'image/png', sizeBytes: 64 }),
    ).rejects.toBeTruthy();
    await service.storage.from('public-assets').remove([small, large]);
  });

  it('tabel menyaring per jenis dan tanggal di zona waktu venue', async () => {
    const editor = await signIn('editor');
    const id = venueId as VenueId;
    const sponsor = await editor.placements.create(
      id,
      input({
        kind: 'sponsor',
        title: { id: `Saring ${suffix}`, en: '' },
        startsAt: '2030-03-10T02:00:00Z',
        endsAt: '2030-03-12T02:00:00Z',
      }),
    );
    const page = (filters: { from?: string; to?: string; kinds?: ('ad' | 'sponsor')[] }) =>
      editor.placements
        .listPage(id, {
          q: `Saring ${suffix}`,
          filters: { statuses: [], slots: [], timeZone: 'Asia/Jakarta', ...filters },
          page: 0,
          size: 20,
        })
        .then((p) => p.rows.map((r) => r.id));
    expect(await page({ kinds: ['sponsor'], from: '2030-03-12', to: '2030-03-12' })).toEqual([
      sponsor.id,
    ]);
    expect(await page({ kinds: ['ad'] })).toEqual([]);
    // 12 Maret 09.00 WIB = selesai; 13 Maret tidak bersinggungan.
    expect(await page({ from: '2030-03-13' })).toEqual([]);
    expect(await page({ to: '2030-03-09' })).toEqual([]);
  });
});
