import {
  buildSnapshot,
  type SnapshotSource,
  splitRestricted,
  withRestricted,
} from '@indoor/domain';
import { sampleSnapshotSource } from '@indoor/domain/fixtures/snapshot-source.ts';
import { describe, expect, it } from 'vitest';
import {
  buildGraph,
  buildRouteGraph,
  findRoute,
  type RouteResult,
  routeDataFromDraft,
} from '../src';
import { draftOf } from './fixtures/route-draft';
import { random, randomGraph } from './helpers';

const STAFF = 'a1000000-0000-4000-8000-000000000001';

/**
 * Asal `a` dan tujuan `d` di satu lantai. Jalur publik memutar lewat b — c (±66 m); lorong staf
 * a — d langsung (±22 m).
 */
function corridorSource(): SnapshotSource {
  const base = sampleSnapshotSource();
  const floorId = base.floors[0]?.id ?? '';
  const node = (id: string, lng: number, lat = -6.175) => ({
    id,
    floorId,
    coordinates: [lng, lat] as [number, number],
    role: 'path' as const,
    featureId: null,
  });
  const edge = (id: string, from: string, to: string, lengthM: number, staff = false) => ({
    id,
    floorId,
    from,
    to,
    lengthM,
    accessible: true,
    ...(staff ? { accessGroupId: STAFF } : {}),
  });
  return {
    ...base,
    originPoints: [],
    infoPoints: [],
    graph: {
      nodes: [
        node('a', 106.8),
        node('b', 106.8, -6.1752),
        node('c', 106.8002, -6.1752),
        node('d', 106.8002),
      ],
      edges: [
        edge('ab', 'a', 'b', 22.2),
        edge('bc', 'b', 'c', 22.1),
        edge('cd', 'c', 'd', 22.2),
        edge('ad', 'a', 'd', 22.1, true),
      ],
      connectors: [],
    },
  };
}

const ends = [
  { kind: 'node' as const, nodeId: 'a' },
  { kind: 'node' as const, nodeId: 'd' },
] as const;

const path = (result: RouteResult) => (result.ok ? result.path : []);

describe('rute dengan jalur terbatas', () => {
  const { source, groups } = splitRestricted(corridorSource());
  const publicSnapshot = buildSnapshot(source);
  const staff = groups[0]?.graph;
  if (!staff) throw new Error('kelompok Staf harus ada');

  it('pengunjung umum memutar lewat jalur publik, tanpa lorong staf', () => {
    const result = findRoute(buildRouteGraph(publicSnapshot), ...ends);
    expect(path(result)).toEqual(['a', 'b', 'c', 'd']);
  });

  it('staf yang berhak mendapat rute lebih pendek lewat lorong staf', () => {
    const publicRoute = findRoute(buildRouteGraph(publicSnapshot), ...ends);
    const staffRoute = findRoute(buildRouteGraph(withRestricted(publicSnapshot, [staff])), ...ends);
    expect(path(staffRoute)).toEqual(['a', 'd']);
    expect(staffRoute.ok && publicRoute.ok && staffRoute.distanceM < publicRoute.distanceM).toBe(
      true,
    );
  });

  it('graf acak: rute publik tidak pernah memakai ruas terbatas, rute staf tidak lebih panjang', () => {
    const floors = [{ id: 'f1', level: 0 }];
    for (let seed = 1; seed <= 15; seed++) {
      const graph = randomGraph(seed, { nodes: 60, neighbours: 3 });
      const next = random(seed * 7);
      const restricted = new Set<string>();
      const edges = graph.edges.map((e) => {
        if (next() >= 0.3) return e;
        restricted.add(e.id);
        return { ...e, accessGroupId: STAFF };
      });
      const split = splitRestricted({
        ...sampleSnapshotSource(),
        originPoints: [],
        infoPoints: [],
        graph: { ...graph, edges },
      });
      const { nodes, edges: publicEdges, connectors } = split.source.graph;
      const publicGraph = buildGraph(
        { nodes: [...nodes], edges: [...publicEdges], connectors: [...connectors] },
        { floors },
      );
      const fullGraph = buildGraph(graph, { floors });
      const pairOf = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);
      const restrictedPairs = new Set(
        graph.edges.filter((e) => restricted.has(e.id)).map((e) => pairOf(e.from, e.to)),
      );
      for (let k = 0; k < 10; k++) {
        const from = `n${Math.floor(next() * 60)}`;
        const to = `n${Math.floor(next() * 60)}`;
        const route = findRoute(
          publicGraph,
          { kind: 'node', nodeId: from },
          { kind: 'node', nodeId: to },
        );
        const steps = path(route);
        for (let i = 1; i < steps.length; i++) {
          const pair = pairOf(steps[i - 1] ?? '', steps[i] ?? '');
          expect(restrictedPairs.has(pair)).toBe(false);
        }
        const staffRoute = findRoute(
          fullGraph,
          { kind: 'node', nodeId: from },
          { kind: 'node', nodeId: to },
        );
        if (route.ok) expect(staffRoute.ok && staffRoute.costM <= route.costM + 1e-9).toBe(true);
      }
    }
  });

  it('uji rute Admin dari draft sama dengan graf terbit: publik, dan publik + kelompok', () => {
    const draft = draftOf(corridorSource());
    const ids = (graph: {
      edges: readonly { id: string }[];
      nodes: readonly { id: string }[];
    }) => ({
      edges: graph.edges.map((e) => e.id).sort(),
      nodes: graph.nodes.map((n) => n.id).sort(),
    });
    expect(ids(routeDataFromDraft(draft).graph)).toEqual(ids(publicSnapshot.graph));
    expect(ids(routeDataFromDraft(draft, { accessGroup: STAFF }).graph)).toEqual(
      ids(withRestricted(publicSnapshot, [staff]).graph),
    );
    expect(ids(routeDataFromDraft(draft, { accessGroup: 'kelompok-lain' }).graph)).toEqual(
      ids(publicSnapshot.graph),
    );
    expect(ids(routeDataFromDraft(draft, { everyGroup: true }).graph).edges).toEqual([
      'ab',
      'ad',
      'bc',
      'cd',
    ]);
  });
});
