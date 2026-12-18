import { describe, expect, it } from 'vitest';
import {
  checkImageFile,
  isPlacementLive,
  PLACEMENT_IMAGE_MAX_BYTES,
  type Placement,
  type PlacementInput,
  pickPlacements,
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
