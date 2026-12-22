import { describe, expect, it } from 'vitest';
import {
  checkImageFile,
  featuredLocationKinds,
  idleSlideOrder,
  isPlacementLive,
  livePlacements,
  PLACEMENT_IMAGE_MAX_BYTES,
  type Placement,
  type PlacementInput,
  pickPlacements,
  placementCounts,
  validatePlacementInput,
  validateRejectReason,
} from '../src';

const input = (patch: Partial<PlacementInput> = {}): PlacementInput => ({
  kind: 'ad',
  slot: 'visitor_banner',
  title: { id: 'Diskon Kopi', en: '' },
  summary: { id: '', en: '' },
  imagePath: null,
  linkUrl: null,
  locationId: null,
  advertiserName: 'Kafe Contoh',
  startsAt: '2027-01-01T00:00:00Z',
  endsAt: '2027-01-31T00:00:00Z',
  priority: 0,
  featuredLocationIds: [],
  ...patch,
});

const placement = (id: string, patch: Partial<Placement> = {}): Placement => ({
  id,
  venueId: 'v',
  status: 'approved',
  rejectReason: null,
  moderatedBy: null,
  moderatedAt: null,
  ...input(),
  ...patch,
});

describe('validatePlacementInput', () => {
  it('isian lengkap valid; tautan kosong dianggap tidak ada', () => {
    expect(validatePlacementInput(input())).toEqual({});
    expect(validatePlacementInput(input({ linkUrl: '' }))).toEqual({});
    expect(validatePlacementInput(input({ linkUrl: 'https://contoh.test/a' }))).toEqual({});
  });

  it('TC-ADS-02: selesai ≤ mulai, durasi > 1 tahun, judul kosong, tautan bukan https://', () => {
    expect(validatePlacementInput(input({ endsAt: '2027-01-01T00:00:00Z' })).endsAt).toBe(
      'Waktu selesai harus setelah waktu mulai.',
    );
    expect(validatePlacementInput(input({ endsAt: '2028-01-01T00:00:01Z' })).endsAt).toBe(
      'Durasi tayang paling lama 1 tahun.',
    );
    expect(validatePlacementInput(input({ endsAt: '2028-01-01T00:00:00Z' }))).toEqual({});
    expect(validatePlacementInput(input({ title: { id: '  ', en: '' } })).title).toBe(
      'Judul (Indonesia) wajib diisi.',
    );
    for (const linkUrl of ['http://contoh.test', 'javascript:alert(1)', 'https://a b']) {
      expect(validatePlacementInput(input({ linkUrl })).linkUrl).toBe(
        'Tautan harus diawali https://.',
      );
    }
  });

  it('nama pengiklan wajib, prioritas 0–100, waktu harus terbaca', () => {
    expect(validatePlacementInput(input({ advertiserName: ' ' })).advertiserName).toBe(
      'Nama pengiklan wajib diisi.',
    );
    expect(validatePlacementInput(input({ priority: 101 })).priority).toBeDefined();
    expect(validatePlacementInput(input({ priority: 1.5 })).priority).toBeDefined();
    expect(validatePlacementInput(input({ startsAt: 'kemarin' })).startsAt).toBe(
      'Waktu tidak valid.',
    );
  });

  it('slot lencana lokasi unggulan wajib memilih minimal satu lokasi', () => {
    expect(validatePlacementInput(input({ slot: 'location_featured' })).featuredLocationIds).toBe(
      'Pilih minimal satu lokasi unggulan.',
    );
    expect(
      validatePlacementInput(input({ slot: 'location_featured', featuredLocationIds: ['l1'] })),
    ).toEqual({});
  });

  it('TC-ADS-02: gambar maks. 2 MB, PNG/JPG/WebP', () => {
    const file = (name: string, size: number, type = '') => ({ name, size, type });
    expect(
      checkImageFile(file('a.png', PLACEMENT_IMAGE_MAX_BYTES), PLACEMENT_IMAGE_MAX_BYTES).ok,
    ).toBe(true);
    expect(
      checkImageFile(file('a.png', PLACEMENT_IMAGE_MAX_BYTES + 1), PLACEMENT_IMAGE_MAX_BYTES),
    ).toEqual({ ok: false, problem: 'too_large' });
    expect(checkImageFile(file('a.gif', 10), PLACEMENT_IMAGE_MAX_BYTES)).toEqual({
      ok: false,
      problem: 'unsupported_type',
    });
  });
});

describe('validateRejectReason', () => {
  it('alasan wajib dan dibatasi 500 karakter', () => {
    expect(validateRejectReason('  ')).toBe('Alasan penolakan wajib diisi.');
    expect(validateRejectReason('x'.repeat(501))).toMatch(/500/);
    expect(validateRejectReason('Gambar buram')).toBeNull();
  });
});

describe('isPlacementLive', () => {
  const now = new Date('2027-01-10T00:00:00Z');
  it('hanya yang disetujui dan sedang berlaku, selesai eksklusif', () => {
    expect(isPlacementLive(placement('a'), now)).toBe(true);
    expect(isPlacementLive(placement('a', { status: 'pending_review' }), now)).toBe(false);
    expect(isPlacementLive(placement('a', { startsAt: '2027-01-11T00:00:00Z' }), now)).toBe(false);
    expect(isPlacementLive(placement('a', { endsAt: '2027-01-10T00:00:00Z' }), now)).toBe(false);
    expect(isPlacementLive(placement('a', { startsAt: '2027-01-10T00:00:00Z' }), now)).toBe(true);
  });
});

describe('pickPlacements', () => {
  const now = new Date('2027-01-10T00:00:00Z');
  const list = [
    placement('c', { priority: 1 }),
    placement('a', { priority: 1 }),
    placement('b', { priority: 1 }),
    placement('top', { priority: 5 }),
    placement('low', { priority: 0 }),
    placement('slot-lain', { slot: 'infopoint_idle', priority: 9 }),
    placement('draft', { status: 'draft', priority: 9 }),
  ];
  const ids = (turn: number) => pickPlacements(list, 'visitor_banner', now, turn).map((p) => p.id);

  it('prioritas tertinggi dulu, hanya slot itu dan yang tayang', () => {
    expect(ids(0)).toEqual(['top', 'a', 'b', 'c', 'low']);
  });

  it('rotasi adil di antara prioritas yang sama', () => {
    expect(ids(1)).toEqual(['top', 'b', 'c', 'a', 'low']);
    expect(ids(2)).toEqual(['top', 'c', 'a', 'b', 'low']);
    expect(ids(3)).toEqual(ids(0));
    const firsts = [0, 1, 2, 3, 4, 5].map((turn) => ids(turn)[1]);
    expect(firsts.filter((id) => id === 'a')).toHaveLength(2);
    expect(firsts.filter((id) => id === 'b')).toHaveLength(2);
    expect(firsts.filter((id) => id === 'c')).toHaveLength(2);
  });

  it('giliran negatif atau pecahan tetap aman; tanpa yang tayang hasilnya kosong', () => {
    expect(ids(-1)).toEqual(ids(2));
    expect(ids(1.7)).toEqual(ids(1));
    expect(pickPlacements(list, 'search_featured', now)).toEqual([]);
  });
});

describe('featuredLocationKinds', () => {
  const now = new Date('2027-01-10T00:00:00Z');
  const featured = (id: string, ids: string[], patch: Partial<Placement> = {}) =>
    placement(id, { slot: 'location_featured', featuredLocationIds: ids, ...patch });

  it('lokasi unggulan yang tayang dengan label jenisnya', () => {
    const kinds = featuredLocationKinds(
      [featured('a', ['loc-1', 'loc-2'], { kind: 'sponsor' }), featured('b', ['loc-3'])],
      now,
    );
    expect([...kinds]).toEqual([
      ['loc-1', 'sponsor'],
      ['loc-2', 'sponsor'],
      ['loc-3', 'ad'],
    ]);
  });

  it('satu lokasi di dua penempatan memakai yang prioritasnya tertinggi', () => {
    const kinds = featuredLocationKinds(
      [
        featured('a', ['loc-1'], { kind: 'ad', priority: 1 }),
        featured('b', ['loc-1'], { kind: 'sponsor', priority: 7 }),
      ],
      now,
    );
    expect(kinds.get('loc-1')).toBe('sponsor');
  });

  it('mengabaikan slot lain, yang belum mulai, berakhir, atau belum disetujui', () => {
    const kinds = featuredLocationKinds(
      [
        placement('banner', { featuredLocationIds: ['loc-1'] }),
        featured('soon', ['loc-2'], { startsAt: '2027-01-11T00:00:00Z' }),
        featured('over', ['loc-3'], { endsAt: now.toISOString() }),
        featured('pending', ['loc-4'], { status: 'pending_review' }),
      ],
      now,
    );
    expect(kinds.size).toBe(0);
  });
});

describe('livePlacements', () => {
  const now = new Date('2027-01-10T00:00:00Z');

  it('satu banner dan satu sponsor pencarian menurut giliran, plus lokasi unggulan', () => {
    const list = [
      placement('a'),
      placement('b'),
      placement('cari', { slot: 'search_featured', kind: 'sponsor' }),
      placement('unggul', { slot: 'location_featured', featuredLocationIds: ['loc-1'] }),
      placement('idle', { slot: 'infopoint_idle', priority: 9 }),
    ];
    const live = livePlacements(list, now, 1);
    expect(live.banner?.id).toBe('b');
    expect(livePlacements(list, now, 0).banner?.id).toBe('a');
    expect(live.searchFeatured?.id).toBe('cari');
    expect([...live.featuredLocations]).toEqual([['loc-1', 'ad']]);
    expect([...live.featuredPlacementIds]).toEqual([['loc-1', 'unggul']]);
  });

  it('kosong bila tidak ada yang tayang', () => {
    const live = livePlacements([placement('lewat', { endsAt: now.toISOString() })], now);
    expect(live).toEqual({
      banner: null,
      searchFeatured: null,
      featuredLocations: new Map(),
      featuredPlacementIds: new Map(),
    });
  });
});

describe('idleSlideOrder', () => {
  it('event dan iklan bergantian, event lebih dulu', () => {
    expect(idleSlideOrder(['e1', 'e2', 'e3'], ['a1', 'a2'])).toEqual([
      'e1',
      'a1',
      'e2',
      'a2',
      'e3',
    ]);
  });

  it('sisa salah satunya menyusul di belakang', () => {
    expect(idleSlideOrder(['e1'], ['a1', 'a2', 'a3'])).toEqual(['e1', 'a1', 'a2', 'a3']);
    expect(idleSlideOrder([], ['a1'])).toEqual(['a1']);
    expect(idleSlideOrder(['e1', 'e2'], [])).toEqual(['e1', 'e2']);
  });
});

describe('placementCounts', () => {
  it('angka per iklan; yang disaring ambang menjadi null, bukan nol', () => {
    const counts = placementCounts([
      { metric: 'placement_view', placementId: 'a', count: 12 },
      { metric: 'placement_click', placementId: 'a', count: 5 },
      { metric: 'placement_view', placementId: 'b', count: 7 },
    ]);
    expect(counts('a')).toEqual({ views: 12, clicks: 5 });
    expect(counts('b')).toEqual({ views: 7, clicks: null });
    expect(counts('c')).toEqual({ views: null, clicks: null });
  });
});
