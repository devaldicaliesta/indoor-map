import type { SnapshotGraph, SnapshotNavNode } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import { buildGraph, findRoute, type RouteResult } from '../src';

const node = (id: string, floorId: string, lng: number, lat = -6.175): SnapshotNavNode => ({
  id,
  floorId,
  coordinates: [lng, lat],
  role: 'path',
  featureId: null,
});
const edge = (id: string, floorId: string, from: string, to: string) => ({
  id,
  floorId,
  from,
  to,
  lengthM: 11.06,
  accessible: true,
});

// Lantai f1: a — b — c, cabang b — d, dan jalan pintas a — x — c yang lebih panjang.
// Lantai f2: e — f. Tangga menghubungkan c (f1) dan e (f2).
const source: SnapshotGraph = {
  nodes: [
    node('a', 'f1', 106.8),
    node('b', 'f1', 106.8001),
    node('c', 'f1', 106.8002),
    node('d', 'f1', 106.8001, -6.1751),
    node('x', 'f1', 106.8001, -6.1748),
    node('e', 'f2', 106.8002),
    node('f', 'f2', 106.8003),
  ],
  edges: [
    edge('ab', 'f1', 'a', 'b'),
    edge('bc', 'f1', 'b', 'c'),
    edge('bd', 'f1', 'b', 'd'),
    { ...edge('ax', 'f1', 'a', 'x'), lengthM: 25 },
    { ...edge('xc', 'f1', 'x', 'c'), lengthM: 25 },
    edge('ef', 'f2', 'e', 'f'),
  ],
  connectors: [
    {
      id: 'tangga',
      kind: 'stairs',
      name: 'Tangga',
      direction: null,
      accessible: false,
      stops: [
        { floorId: 'f1', nodeId: 'c' },
        { floorId: 'f2', nodeId: 'e' },
      ],
    },
  ],
};
const graph = buildGraph(source, {
  floors: [
    { id: 'f1', level: 0 },
    { id: 'f2', level: 1 },
  ],
});

const edgeIds = (result: RouteResult) => (result.ok ? result.edgeIds : null);

describe('edgeIds: ruas jalan yang dilewati rute', () => {
  it('satu lantai: setiap edge yang dilewati, sekali', () => {
    const result = findRoute(graph, { kind: 'node', nodeId: 'a' }, { kind: 'node', nodeId: 'd' });
    expect(edgeIds(result)).toEqual(['ab', 'bd']);
  });

  it('lintas lantai: konektor tidak masuk', () => {
    const result = findRoute(graph, { kind: 'node', nodeId: 'a' }, { kind: 'node', nodeId: 'f' });
    expect(edgeIds(result)).toEqual(['ab', 'bc', 'ef']);
  });

  it('asal dan tujuan di edge yang sama: edge itu saja', () => {
    const result = findRoute(
      graph,
      { kind: 'point', lng: 106.80013, lat: -6.175005, floorId: 'f1' },
      { kind: 'point', lng: 106.80018, lat: -6.175005, floorId: 'f1' },
    );
    expect(edgeIds(result)).toEqual(['bc']);
  });

  it('titik bebas: edge tempat asal dan tujuan menempel ikut dihitung', () => {
    const result = findRoute(
      graph,
      // Asal ±0,5 m dari ruas b — c, tujuan ±0,5 m dari ruas b — d.
      { kind: 'point', lng: 106.80015, lat: -6.175005, floorId: 'f1' },
      { kind: 'point', lng: 106.800105, lat: -6.17507, floorId: 'f1' },
    );
    expect(edgeIds(result)).toEqual(['bc', 'bd']);
  });

  it('asal sama dengan tujuan: tanpa edge', () => {
    const result = findRoute(graph, { kind: 'node', nodeId: 'b' }, { kind: 'node', nodeId: 'b' });
    expect(edgeIds(result)).toEqual([]);
  });

  it('rute memutar karena penutupan: edge pengganti, bukan yang ditutup', () => {
    const closed = {
      id: 'tutup-bc',
      featureId: null,
      edgeId: 'bc',
      connectorId: null,
      startsAt: '2026-01-01T00:00:00Z',
      endsAt: null,
    };
    const result = findRoute(
      graph,
      { kind: 'node', nodeId: 'a' },
      { kind: 'node', nodeId: 'c' },
      { closures: [closed] },
    );
    expect(edgeIds(result)).toEqual(['ax', 'xc']);
  });

  it('urutan menurut id, bukan menurut jalur', () => {
    const result = findRoute(graph, { kind: 'node', nodeId: 'f' }, { kind: 'node', nodeId: 'a' });
    expect(edgeIds(result)).toEqual(['ab', 'bc', 'ef']);
  });

  it('rute gagal: tanpa edgeIds', () => {
    const result = findRoute(graph, { kind: 'node', nodeId: 'a' }, { kind: 'node', nodeId: 'zz' });
    expect(result.ok).toBe(false);
    expect('edgeIds' in result).toBe(false);
  });
});
