import { describe, expect, it } from 'vitest';
import type { AnalyticsFact } from '../src/analytics';
import {
  compareKindTotals,
  formatChange,
  locationPerformance,
  locationPerformanceCsv,
  percentChange,
  previousPeriod,
} from '../src/analytics-locations';
import type { SnapshotCategory, SnapshotLocation } from '../src/snapshot';

const A = '0a9b3f6e-1c2d-4e5f-8a9b-0c1d2e3f4a0a';
const B = '0a9b3f6e-1c2d-4e5f-8a9b-0c1d2e3f4a0b';
const C = '0a9b3f6e-1c2d-4e5f-8a9b-0c1d2e3f4a0c';
const GONE = '0a9b3f6e-1c2d-4e5f-8a9b-0c1d2e3f4a0d';

const location = (id: string, name: string, categoryIds: string[] = []): SnapshotLocation => ({
  id,
  code: null,
  name,
  description: null,
  locationTypeId: 't',
  status: 'active',
  openingDate: null,
  categoryIds,
  unitIds: [],
  primaryUnitId: null,
  logoPath: null,
  photoPaths: [],
  fields: {},
  hours: null,
});

const categories: SnapshotCategory[] = [
  { id: 'k1', locationTypeId: 't', name: 'Kuliner', icon: null },
  { id: 'k2', locationTypeId: 't', name: 'Kopi', icon: null },
];

const fact = (day: string, metric: string, key: string, count: number): AnalyticsFact => ({
  day,
  metric,
  key,
  count,
});

const current = { from: '2026-12-08', to: '2026-12-14' };

describe('previousPeriod', () => {
  it('mengembalikan rentang sama panjang tepat sebelum periode', () => {
    expect(previousPeriod('2026-12-08', '2026-12-14')).toEqual({
      from: '2026-12-01',
      to: '2026-12-07',
    });
    expect(previousPeriod('2026-03-01', '2026-03-01')).toEqual({
      from: '2026-02-28',
      to: '2026-02-28',
    });
  });
});

describe('percentChange dan formatChange', () => {
  it('menghitung perubahan relatif dan menandai periode sebelumnya nol', () => {
    expect(percentChange(15, 10)).toBe(0.5);
    expect(percentChange(5, 10)).toBe(-0.5);
    expect(percentChange(5, 0)).toBeNull();
    expect(formatChange(0.5)).toBe('+50%');
    expect(formatChange(-0.254)).toBe('-25%');
    expect(formatChange(0)).toBe('0%');
    expect(formatChange(null)).toBe('baru');
  });
});

describe('compareKindTotals', () => {
  it('menjumlahkan per jenis untuk periode ini dan periode sebelumnya', () => {
    const totals = compareKindTotals(
      [
        fact('2026-12-14', 'kind', 'visit', 30),
        fact('2026-12-08', 'kind', 'visit', 10),
        fact('2026-12-07', 'kind', 'visit', 20),
        fact('2026-12-01', 'kind', 'search', 4),
        fact('2026-11-30', 'kind', 'visit', 999),
        fact('2026-12-10', 'source', 'direct', 50),
      ],
      current,
    );
    expect(totals.visit).toEqual({ current: 40, previous: 20, change: 1 });
    expect(totals.search).toEqual({ current: 0, previous: 4, change: -1 });
    expect(totals.route).toEqual({ current: 0, previous: 0, change: null });
  });
});

describe('locationPerformance', () => {
  const snapshot = {
    locations: [
      location(A, 'Kafe Utara', ['k1', 'k2']),
      location(B, 'Apotek'),
      location(C, 'Bank'),
    ],
    categories,
  };
  const facts = [
    fact('2026-12-10', 'location', A, 6),
    fact('2026-12-11', 'route_to', `location:${A}`, 4),
    fact('2026-12-03', 'location', A, 5),
    fact('2026-12-09', 'route_to', `location:${B}`, 3),
    fact('2026-12-09', 'route_to', `unit:${B}`, 50),
    fact('2026-12-09', 'location', GONE, 70),
    fact('2026-11-01', 'location', C, 9),
  ];

  it('memuat semua lokasi terbit, diurutkan dari minat tertinggi', () => {
    expect(locationPerformance(facts, current, snapshot)).toEqual([
      {
        id: A,
        name: 'Kafe Utara',
        categories: 'Kuliner, Kopi',
        opened: 6,
        routed: 4,
        total: 10,
        previousTotal: 5,
        change: 1,
      },
      {
        id: B,
        name: 'Apotek',
        categories: '',
        opened: 0,
        routed: 3,
        total: 3,
        previousTotal: 0,
        change: null,
      },
      {
        id: C,
        name: 'Bank',
        categories: '',
        opened: 0,
        routed: 0,
        total: 0,
        previousTotal: 0,
        change: null,
      },
    ]);
  });

  it('CSV menetralkan formula dan menulis perubahan sebagai angka persen', () => {
    const rows = locationPerformance(facts, current, {
      locations: [location(A, '=HYPERLINK("x")'), location(B, 'Apotek')],
      categories,
    });
    const csv = locationPerformanceCsv(rows, current);
    expect(csv.split('\r\n')).toEqual([
      'Periode,2026-12-08,2026-12-14',
      'Periode pembanding,2026-12-01,2026-12-07',
      '',
      'Lokasi,Kategori,Dibuka,Rute ke sini,Total,Total sebelumnya,Perubahan (%)',
      `"'=HYPERLINK(""x"")",,6,4,10,5,100`,
      'Apotek,,0,3,3,0,',
      '',
    ]);
  });
});
