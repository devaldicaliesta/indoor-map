import { describe, expect, it } from 'vitest';
import {
  buildSnapshot,
  CROWD_DISCLAIMER,
  CROWD_EMPTY_CELL_NOTE,
  type CrowdFact,
  type CrowdReport,
  crowdCsv,
  crowdEdgeMarks,
  crowdEdgeNear,
  crowdPlaceMarks,
  indexSnapshot,
  labelPoint,
  parseCsv,
  type SnapshotGraph,
  summarizeCrowd,
} from '../src';
import { IDS, RADIOLOGY_UNITS, sampleSnapshotSource } from './fixtures/snapshot-source';

const snapshot = buildSnapshot(sampleSnapshotSource());
const index = indexSnapshot(snapshot);
const radiologyUnit = index.features.get(RADIOLOGY_UNITS[0] ?? '');
const facility = snapshot.features.features.find((f) => f.properties.kind === 'facility');
const floorId = radiologyUnit?.properties.floorId ?? '';

const id = (n: number) => `0a9b3f6e-1c2d-4e5f-8a9b-${String(n).padStart(12, '0')}`;
const nodeA = id(1);
const nodeB = id(2);
const nodeC = id(3);
const edgeAB = id(11);
const edgeBC = id(12);
const edgeGone = id(13);
const otherFloor = id(21);

const graph: Pick<SnapshotGraph, 'nodes' | 'edges'> = {
  nodes: [
    { id: nodeA, floorId, coordinates: [106.827, -6.175], role: 'path', featureId: null },
    { id: nodeB, floorId, coordinates: [106.8271, -6.175], role: 'path', featureId: null },
    {
      id: nodeC,
      floorId: otherFloor,
      coordinates: [106.8272, -6.175],
      role: 'path',
      featureId: null,
    },
  ],
  edges: [
    { id: edgeAB, floorId, from: nodeA, to: nodeB, lengthM: 11.1, accessible: true },
    { id: edgeBC, floorId: otherFloor, from: nodeB, to: nodeC, lengthM: 11.1, accessible: true },
  ],
};

const fact = (metric: string, key: string, count: number): CrowdFact => ({ metric, key, count });

describe('crowdEdgeMarks', () => {
  it('menggabungkan versi per id ruas dan memisahkan ruas yang tidak ada di graf aktif', () => {
    const summary = summarizeCrowd([
      fact('edge', `2:${edgeAB}`, 6),
      fact('edge', `1:${edgeAB}`, 4),
      fact('edge', `2:${edgeBC}`, 5),
      fact('edge', `1:${edgeGone}`, 7),
    ]);
    const { marks, outside } = crowdEdgeMarks(summary, graph);
    expect(outside).toBe(7);
    expect(marks).toEqual([
      {
        edgeId: edgeAB,
        floorId,
        coordinates: [
          [106.827, -6.175],
          [106.8271, -6.175],
        ],
        lengthM: 11.1,
        count: 10,
        intensity: 1,
      },
      expect.objectContaining({ edgeId: edgeBC, floorId: otherFloor, count: 5, intensity: 0.5 }),
    ]);
  });

  it('tanpa data ruas hasilnya kosong', () => {
    expect(crowdEdgeMarks(summarizeCrowd([]), graph)).toEqual({ marks: [], outside: 0 });
  });
});

describe('crowdPlaceMarks', () => {
  it('lokasi ditaruh di unit utamanya, fasilitas di titiknya, yang terhapus dihitung terpisah', () => {
    const summary = summarizeCrowd([
      fact('location', IDS.radiology, 6),
      fact('route_to', `location:${IDS.radiology}`, 2),
      fact('route_to', `facility:${facility?.id}`, 4),
      fact('location', IDS.lab, 9),
      fact('route_to', `unit:${id(99)}`, 5),
    ]);
    const { marks, outside } = crowdPlaceMarks(index, summary.places);
    // Laboratorium belum menempati unit, unit id(99) tidak ada di peta.
    expect(outside).toBe(14);
    expect(marks.map((m) => [m.kind, m.id, m.total, m.intensity])).toEqual([
      ['location', IDS.radiology, 8, 1],
      ['facility', facility?.id, 4, 0.5],
    ]);
    const [radiology] = marks;
    expect(radiology?.floorId).toBe(floorId);
    if (radiologyUnit?.geometry.type !== 'Polygon') throw new Error('unit fixture bukan poligon');
    expect(radiology?.position).toEqual(labelPoint(radiologyUnit.geometry.coordinates));
    expect(radiology).toMatchObject({ opened: 6, routed: 2 });
  });
});

describe('crowdEdgeNear', () => {
  it('menamai ruas dengan tempat bernama terdekat di lantai yang sama', () => {
    if (radiologyUnit?.geometry.type !== 'Polygon') throw new Error('unit fixture bukan poligon');
    const at = labelPoint(radiologyUnit.geometry.coordinates);
    const near = crowdEdgeNear(index, [
      { edgeId: edgeAB, floorId, coordinates: [at, [at[0] + 1e-6, at[1]]] },
      { edgeId: edgeBC, floorId: otherFloor, coordinates: [at, at] },
    ]);
    expect(near.get(edgeAB)).toBe('Radiologi');
    expect(near.has(edgeBC)).toBe(false);
  });
});

describe('crowdCsv', () => {
  const grid = Array.from({ length: 7 }, (_, day) =>
    Array.from({ length: 24 }, (_, hour) => (day === 0 && hour === 9 ? 12 : 0)),
  );
  const report: CrowdReport = {
    title: 'Keramaian Gedung Uji',
    from: '2026-12-01',
    to: '2026-12-07',
    scope: 'Gedung Utama · GF',
    places: [{ id: 'location:a', label: '=Radiologi', opened: 6, routed: 0, total: 6 }],
    paths: [{ id: edgeAB, label: 'dekat Radiologi', lengthM: 11.4, count: 10 }],
    outside: { places: 9, paths: 7 },
    hours: [{ kind: 'route', grid }],
  };

  it('memuat periode, catatan wajib, tabel, ruas di luar peta, dan grid jam sibuk', () => {
    const rows = parseCsv(crowdCsv(report));
    expect(rows).toContainEqual(['Periode', '2026-12-01', '2026-12-07']);
    expect(rows).toContainEqual(['Catatan', CROWD_DISCLAIMER]);
    expect(rows).toContainEqual(['Catatan', CROWD_EMPTY_CELL_NOTE]);
    // Sel diawali `=` dinetralkan agar tidak dijalankan sebagai rumus.
    expect(rows).toContainEqual(["'=Radiologi", '6', '', '6']);
    expect(rows).toContainEqual(['dekat Radiologi', '11', '10']);
    expect(rows).toContainEqual(['Di luar peta saat ini (semua lantai)', '', '', '9']);
    expect(rows).toContainEqual(['Di luar peta saat ini (semua lantai)', '', '7']);
    const header = rows.findIndex((r) => r[0] === 'Jam sibuk: Rute dihitung');
    expect(rows[header]?.slice(1, 3)).toEqual(['00', '01']);
    expect(rows[header]).toHaveLength(25);
    expect(rows[header + 1]?.[0]).toBe('Senin');
    expect(rows[header + 1]?.[10]).toBe('12');
    // Sel 0 dikosongkan: bisa berarti tidak ada data atau di bawah ambang.
    expect(rows[header + 1]?.[9]).toBe('');
    expect(rows[header + 7]?.[0]).toBe('Minggu');
  });
});
