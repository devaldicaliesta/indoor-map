import type { EdgeHours, SnapshotGraph } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import { buildGraph, findRoute, type RouteOptions } from '../src';
import { random, randomGraph } from './helpers';

// Koridor lurus a — b — c (±22 m) dan jalan memutar a — d — e — c (±44 m), satu lantai.
const at = (id: string, lng: number, lat = -6.175) => ({
  id,
  floorId: 'f1',
  coordinates: [lng, lat] as [number, number],
  role: 'path' as const,
  featureId: null,
});
const edge = (id: string, from: string, to: string, lengthM: number) => ({
  id,
  floorId: 'f1',
  from,
  to,
  lengthM,
  accessible: true,
});

function corridor(rules: Record<string, { oneWay?: boolean; hours?: EdgeHours }> = {}) {
  const source: SnapshotGraph = {
    nodes: [
      at('a', 106.8),
      at('b', 106.8001),
      at('c', 106.8002),
      at('d', 106.8, -6.1751),
      at('e', 106.8002, -6.1751),
    ],
    edges: [
      edge('ab', 'a', 'b', 11.06),
      edge('bc', 'b', 'c', 11.06),
      edge('ad', 'a', 'd', 11.06),
      edge('de', 'd', 'e', 22.12),
      edge('ec', 'e', 'c', 11.06),
    ].map((e) => ({ ...e, ...rules[e.id] })),
    connectors: [],
  };
  return buildGraph(source, { floors: [{ id: 'f1', level: 0 }] });
}

const node = (nodeId: string) => ({ kind: 'node' as const, nodeId });
const pathOf = (graph: ReturnType<typeof corridor>, from: string, to: string, o?: RouteOptions) => {
  const result = findRoute(graph, node(from), node(to), o);
  return result.ok ? result.path : result.reason;
};

describe('edge satu arah (TC-NVX-01)', () => {
  const graph = corridor({ bc: { oneWay: true } });

  it('searah dipakai, melawan arah memutar', () => {
    expect(pathOf(graph, 'a', 'c')).toEqual(['a', 'b', 'c']);
    expect(pathOf(graph, 'c', 'a')).toEqual(['c', 'e', 'd', 'a']);
  });

  it('titik bebas di edge satu arah hanya bergerak searah', () => {
    // Asal di tiga perempat ruas b → c: keluar lewat c, tidak mundur ke b.
    const start = { kind: 'point' as const, lng: 106.800175, lat: -6.175, floorId: 'f1' };
    const back = findRoute(graph, start, node('a'));
    expect(back.ok && back.path).toEqual(['c', 'e', 'd', 'a']);
    // Tujuan di seperempat ruas b → c dicapai dari b.
    const end = { kind: 'point' as const, lng: 106.800125, lat: -6.175, floorId: 'f1' };
    const toward = findRoute(graph, node('a'), end);
    expect(toward.ok && toward.path).toEqual(['a', 'b']);
    // Asal lebih jauh di ruas yang sama dari tujuan: tidak boleh berjalan mundur langsung.
    const reverse = findRoute(graph, start, end);
    expect(reverse.ok && reverse.path).toEqual(['c', 'e', 'd', 'a', 'b']);
    const forward = findRoute(graph, end, start);
    expect(forward.ok && forward.path).toEqual([]);
  });

  it('rute tidak pernah melawan arah di graf acak dengan banyak edge satu arah', () => {
    const next = random(7);
    const source = randomGraph(42, { nodes: 120, neighbours: 4 });
    source.edges = source.edges.map((e) => (next() < 0.35 ? { ...e, oneWay: true } : e));
    const allowed = new Set(
      source.edges.flatMap((e) =>
        e.oneWay ? [`${e.from}>${e.to}`] : [`${e.from}>${e.to}`, `${e.to}>${e.from}`],
      ),
    );
    const g = buildGraph(source, { floors: [{ id: 'f1', level: 0 }] });
    let checked = 0;
    for (let i = 0; i < 150; i++) {
      const from = `n${Math.floor(next() * 120)}`;
      const to = `n${Math.floor(next() * 120)}`;
      const result = findRoute(g, node(from), node(to));
      if (!result.ok) continue;
      checked++;
      for (let k = 1; k < result.path.length; k++) {
        expect(allowed.has(`${result.path[k - 1]}>${result.path[k]}`)).toBe(true);
      }
    }
    expect(checked).toBeGreaterThan(50);
  });
});

describe('edge berjam buka (TC-NVX-02)', () => {
  const DAY = { open: '08:00', close: '17:00' };
  const jakarta = (time: string) => ({
    openAt: { at: new Date(`2026-11-30T${time}:00+07:00`), timeZone: 'Asia/Jakarta' },
  });

  it('di dalam jam dipakai, di luar jam dihindari; jam pada zona waktu venue', () => {
    const graph = corridor({ bc: { hours: DAY } });
    expect(pathOf(graph, 'a', 'c', jakarta('09:00'))).toEqual(['a', 'b', 'c']);
    expect(pathOf(graph, 'a', 'c', jakarta('20:00'))).toEqual(['a', 'd', 'e', 'c']);
    // Tepat jam tutup sudah tutup.
    expect(pathOf(graph, 'a', 'c', jakarta('17:00'))).toEqual(['a', 'd', 'e', 'c']);
    // 09:00 WIB = 02:00 UTC: di zona UTC jalur itu belum buka.
    const utc = { openAt: { at: new Date('2026-11-30T09:00:00+07:00'), timeZone: 'UTC' } };
    expect(pathOf(graph, 'a', 'c', utc)).toEqual(['a', 'd', 'e', 'c']);
    // Tanpa `openAt` jam buka diabaikan (misalnya pratinjau tanpa waktu).
    expect(pathOf(graph, 'a', 'c')).toEqual(['a', 'b', 'c']);
  });

  it('jam yang melewati tengah malam', () => {
    const graph = corridor({ bc: { hours: { open: '22:00', close: '06:00' } } });
    expect(pathOf(graph, 'a', 'c', jakarta('23:30'))).toEqual(['a', 'b', 'c']);
    expect(pathOf(graph, 'a', 'c', jakarta('05:59'))).toEqual(['a', 'b', 'c']);
    expect(pathOf(graph, 'a', 'c', jakarta('12:00'))).toEqual(['a', 'd', 'e', 'c']);
  });

  it('semua jalan di luar jam: alasan `outside_hours`, bukan "tidak ada rute"', () => {
    const graph = corridor({ bc: { hours: DAY }, de: { hours: DAY } });
    expect(pathOf(graph, 'a', 'c', jakarta('20:00'))).toBe('outside_hours');
    expect(pathOf(graph, 'a', 'c', jakarta('10:00'))).toEqual(['a', 'b', 'c']);
  });

  it('satu arah dan jam buka berlaku bersama', () => {
    const graph = corridor({ bc: { oneWay: true }, de: { hours: DAY } });
    expect(pathOf(graph, 'c', 'a', jakarta('10:00'))).toEqual(['c', 'e', 'd', 'a']);
    expect(pathOf(graph, 'c', 'a', jakarta('20:00'))).toBe('outside_hours');
  });
});
