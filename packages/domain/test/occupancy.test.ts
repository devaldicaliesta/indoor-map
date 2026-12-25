import { describe, expect, it } from 'vitest';
import {
  areaM2,
  type OccupancySnapshot,
  occupancyCsv,
  occupancyReport,
  parseCsv,
  type SnapshotFeature,
  type SnapshotLocation,
} from '../src';

/** Persegi di khatulistiwa; luasnya dihitung `areaM2` agar test tidak bergantung pada angka bulat. */
function square(x: number, size = 0.0001): SnapshotFeature['geometry'] {
  return {
    type: 'Polygon',
    coordinates: [
      [
        [x, 0],
        [x + size, 0],
        [x + size, size],
        [x, size],
        [x, 0],
      ],
    ],
  };
}

function unit(
  id: string,
  floorId: string,
  geometry: SnapshotFeature['geometry'],
  extra: Partial<SnapshotFeature['properties']> = {},
): SnapshotFeature {
  return {
    type: 'Feature',
    id,
    geometry,
    properties: { id, kind: 'unit', floorId, unitCode: id.toUpperCase(), ...extra },
  };
}

function location(
  id: string,
  unitIds: string[],
  status: SnapshotLocation['status'] = 'active',
): SnapshotLocation {
  return {
    id,
    code: null,
    name: id,
    description: null,
    locationTypeId: 't',
    status,
    openingDate: null,
    categoryIds: [],
    unitIds,
    primaryUnitId: unitIds[0] ?? null,
    logoPath: null,
    photoPaths: [],
    fields: {},
    hours: null,
  };
}

const A = areaM2(square(0));
const round2 = (n: number) => Math.round(n * 100) / 100;

function snapshot(features: SnapshotFeature[], locations: SnapshotLocation[]): OccupancySnapshot {
  return {
    version: 7,
    publishedAt: '2026-12-01T00:00:00Z',
    buildings: [{ id: 'b1', name: 'Gedung A', code: 'A', footprint: null, defaultFloorId: null }],
    floors: [
      { id: 'out', buildingId: null, name: 'Area Luar', level: 0, heightM: 0, isOutdoor: true },
      { id: 'f1', buildingId: 'b1', name: 'Lantai 1', level: 1, heightM: 4, isOutdoor: false },
      { id: 'f2', buildingId: 'b1', name: 'Lantai 2', level: 2, heightM: 4, isOutdoor: false },
    ],
    features: { type: 'FeatureCollection', features },
    locations,
  };
}

describe('occupancyReport', () => {
  it('menghitung unit dan luas terisi, kosong, dan renovasi per lantai dan gedung', () => {
    const report = occupancyReport(
      snapshot(
        [
          unit('u1', 'f1', square(0)),
          unit('u2', 'f1', square(1)),
          unit('u3', 'f1', square(2), { unitStatus: 'renovation' }),
          unit('u4', 'f1', square(3), { unitStatus: 'occupied' }),
          {
            ...unit('c1', 'f1', square(4)),
            properties: { id: 'c1', kind: 'corridor', floorId: 'f1' },
          },
        ],
        [location('l1', ['u1'])],
      ),
    );
    const [building] = report.buildings;
    const floor = building?.floors[0];
    expect(floor).toMatchObject({
      units: 4,
      occupiedUnits: 1,
      vacantUnits: 2,
      renovationUnits: 1,
      areaM2: round2(A * 4),
      occupiedAreaM2: round2(A),
      occupancyPct: 25,
    });
    expect(building).toMatchObject({ units: 4, occupancyPct: 25, name: 'Gedung A' });
    expect(report.total.units).toBe(4);
    // Status unit `occupied` manual tanpa lokasi tetap kosong: tautan lokasi yang dipakai.
    expect(report.freeUnits.map((u) => [u.code, u.state])).toEqual([
      ['U2', 'vacant'],
      ['U3', 'renovation'],
      ['U4', 'vacant'],
    ]);
  });

  it('lantai tanpa unit tampil dengan persentase null; Area Luar tanpa unit tidak tampil', () => {
    const report = occupancyReport(snapshot([unit('u1', 'f1', square(0))], []));
    expect(report.buildings).toHaveLength(1);
    expect(report.buildings[0]?.floors[1]).toMatchObject({
      name: 'Lantai 2',
      units: 0,
      areaM2: 0,
      occupancyPct: null,
    });
    expect(report.buildings[0]?.occupancyPct).toBe(0);
  });

  it('unit tanpa luas dihitung jumlahnya tetapi tidak menambah luas', () => {
    const point: SnapshotFeature['geometry'] = { type: 'Point', coordinates: [0, 0] };
    const report = occupancyReport(
      snapshot([unit('u1', 'f1', point), unit('u2', 'f1', point)], [location('l1', ['u1'])]),
    );
    expect(report.total).toMatchObject({
      units: 2,
      occupiedUnits: 1,
      areaM2: 0,
      occupancyPct: null,
    });
    expect(report.unitsWithoutArea).toBe(2);
  });

  it('lokasi di beberapa unit mengisi semuanya; unit bersama tidak dihitung dua kali', () => {
    const report = occupancyReport(
      snapshot(
        [unit('u1', 'f1', square(0)), unit('u2', 'f2', square(1)), unit('u3', 'f2', square(2))],
        [location('l1', ['u1', 'u2', 'u2']), location('l2', ['u2'])],
      ),
    );
    expect(report.total).toMatchObject({ units: 3, occupiedUnits: 2, vacantUnits: 1 });
    expect(report.buildings[0]?.floors[1]).toMatchObject({ occupiedUnits: 1, occupancyPct: 50 });
  });

  it('segera buka dihitung terisi dan dicatat terpisah bila semua lokasinya segera buka', () => {
    const report = occupancyReport(
      snapshot(
        [unit('u1', 'f1', square(0)), unit('u2', 'f1', square(1))],
        [
          location('l1', ['u1'], 'coming_soon'),
          location('l2', ['u2'], 'coming_soon'),
          location('l3', ['u2'], 'inactive_temporary'),
        ],
      ),
    );
    expect(report.total).toMatchObject({ occupiedUnits: 2, comingSoonUnits: 1, occupancyPct: 100 });
  });

  it('unit di Area Luar membentuk kelompok sendiri; unit di lantai tak dikenal diabaikan', () => {
    const report = occupancyReport(
      snapshot([unit('u1', 'out', square(0)), unit('u2', 'ghost', square(1))], []),
    );
    expect(report.buildings.map((b) => [b.buildingId, b.units])).toEqual([
      ['b1', 0],
      [null, 1],
    ]);
    expect(report.total.units).toBe(1);
    expect(report.freeUnits.map((u) => u.unitId)).toEqual(['u1']);
  });
});

describe('occupancyCsv', () => {
  it('memuat baris per lantai, total, dan unit kosong; rumus dinetralkan', () => {
    const report = occupancyReport(
      snapshot(
        [unit('u1', 'f1', square(0)), unit('u2', 'f1', square(1), { name: '=SUM(A1)' })],
        [location('l1', ['u1'])],
      ),
    );
    const rows = parseCsv(occupancyCsv(report, 'Venue Uji'));
    expect(rows[0]).toEqual(['Laporan okupansi ruang', 'Venue Uji']);
    expect(rows).toContainEqual([
      'Gedung A',
      'Lantai 1',
      '2',
      '1',
      '0',
      '1',
      '0',
      ...[round2(A * 2).toFixed(2), round2(A).toFixed(2), round2(A).toFixed(2), '0.00', '50.0'],
    ]);
    expect(rows).toContainEqual([
      'Gedung A',
      'Lantai 2',
      '0',
      '0',
      '0',
      '0',
      '0',
      '0.00',
      '0.00',
      '0.00',
      '0.00',
      '',
    ]);
    expect(rows.find((r) => r[1] === 'Total')?.[0]).toBe('Semua gedung');
    expect(rows.at(-1)).toEqual([
      'Gedung A',
      'Lantai 1',
      'U2',
      "'=SUM(A1)",
      'Kosong',
      round2(A).toFixed(2),
    ]);
  });
});
