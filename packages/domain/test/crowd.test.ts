import { describe, expect, it } from 'vitest';
import { summarizeCrowd } from '../src/crowd';

const L1 = '0a9b3f6e-1c2d-4e5f-8a9b-000000000001';
const L2 = '0a9b3f6e-1c2d-4e5f-8a9b-000000000002';
const U1 = '0a9b3f6e-1c2d-4e5f-8a9b-000000000003';
const E1 = '0a9b3f6e-1c2d-4e5f-8a9b-0000000000e1';
const E2 = '0a9b3f6e-1c2d-4e5f-8a9b-0000000000e2';

describe('summarizeCrowd', () => {
  const summary = summarizeCrowd([
    { metric: 'location', key: L1, count: 10 },
    { metric: 'route_to', key: `location:${L1}`, count: 30 },
    { metric: 'route_to', key: `location:${L2}`, count: 5 },
    { metric: 'route_to', key: `unit:${U1}`, count: 20 },
    { metric: 'edge', key: `3:${E1}`, count: 40 },
    { metric: 'edge', key: `3:${E2}`, count: 10 },
    { metric: 'edge', key: `4:${E1}`, count: 8 },
    { metric: 'dow_hour', key: 'visit:1:9', count: 12 },
    { metric: 'dow_hour', key: 'visit:7:23', count: 6 },
    { metric: 'dow_hour', key: 'route:2:13', count: 5 },
    { metric: 'edge', key: 'rusak', count: 99 },
    { metric: 'dow_hour', key: 'visit:8:9', count: 99 },
    { metric: 'dow_hour', key: 'visit:1:24', count: 99 },
    { metric: 'route_to', key: `ruang:${L1}`, count: 99 },
    { metric: 'kind', key: 'visit', count: 99 },
  ]);

  it('tempat: dibuka + dituju per tempat, urut terbanyak, intensitas relatif terhadap terbanyak', () => {
    expect(summary.places).toEqual([
      { kind: 'location', id: L1, opened: 10, routed: 30, total: 40, intensity: 1 },
      { kind: 'unit', id: U1, opened: 0, routed: 20, total: 20, intensity: 0.5 },
      { kind: 'location', id: L2, opened: 0, routed: 5, total: 5, intensity: 0.125 },
    ]);
  });

  it('ruas per versi snapshot, versi terbaru dulu', () => {
    expect(summary.edgeVersions).toEqual([4, 3]);
    expect(summary.edges(3)).toEqual([
      { edgeId: E1, count: 40, intensity: 1 },
      { edgeId: E2, count: 10, intensity: 0.25 },
    ]);
    expect(summary.edges(4)).toEqual([{ edgeId: E1, count: 8, intensity: 1 }]);
    expect(summary.edges(9)).toEqual([]);
  });

  it('jam sibuk 7 × 24 (indeks 0 = Senin) per jenis event, kunci rusak diabaikan', () => {
    const visits = summary.hourGrid('visit');
    expect(visits).toHaveLength(7);
    expect(visits.every((day) => day.length === 24)).toBe(true);
    expect(visits[0]?.[9]).toBe(12);
    expect(visits[6]?.[23]).toBe(6);
    expect(visits.flat().reduce((a, b) => a + b, 0)).toBe(18);
    expect(summary.hourGrid('route')[1]?.[13]).toBe(5);
    expect(summary.peak('visit')).toEqual({ day: 0, hour: 9, count: 12 });
    expect(summary.peak('search')).toBeNull();
  });

  it('tanpa data: semua kosong', () => {
    const empty = summarizeCrowd([]);
    expect(empty.places).toEqual([]);
    expect(empty.edgeVersions).toEqual([]);
    expect(
      empty
        .hourGrid('visit')
        .flat()
        .every((n) => n === 0),
    ).toBe(true);
  });
});
