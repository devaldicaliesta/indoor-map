import type { SnapshotConnector, SnapshotGraph } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import {
  AVOID_STAIRS_PENALTY_M,
  buildGraph,
  type ConnectorPreferences,
  connectorPenalty,
  findRoute,
  PREFER_ESCALATOR_PENALTY_M,
  type RouteResult,
} from '../src';

const at = (id: string, floorId: string, lng: number, lat = -6.175) => ({
  id,
  floorId,
  coordinates: [lng, lat] as [number, number],
  role: 'path' as const,
  featureId: null,
});
const edge = (id: string, floorId: string, from: string, to: string, lengthM: number) => ({
  id,
  floorId,
  from,
  to,
  lengthM,
  accessible: true,
});
const connector = (
  id: string,
  kind: SnapshotConnector['kind'],
  stops: [string, string],
): SnapshotConnector => ({
  id,
  kind,
  name: id,
  direction: kind === 'escalator' ? 'both' : null,
  accessible: kind === 'elevator',
  stops: [
    { floorId: 'f1', nodeId: stops[0] },
    { floorId: 'f2', nodeId: stops[1] },
  ],
});

/**
 * Asal `s` di lantai 1, tujuan `g` tepat di atasnya di lantai 2. Lift dan tangga ±11 m dari
 * keduanya, eskalator ±28 m. Tanpa preferensi tangga paling murah (11 + 12 + 11), lift berikutnya
 * (11 + 18 + 11), eskalator paling mahal (28 + 10 + 28).
 */
const source: SnapshotGraph = {
  nodes: [
    at('s', 'f1', 106.8),
    at('lift1', 'f1', 106.8001),
    at('stairs1', 'f1', 106.8, -6.1751),
    at('esc1', 'f1', 106.80025),
    at('g', 'f2', 106.8),
    at('lift2', 'f2', 106.8001),
    at('stairs2', 'f2', 106.8, -6.1751),
    at('esc2', 'f2', 106.80025),
  ],
  edges: [
    edge('e1', 'f1', 's', 'lift1', 11.06),
    edge('e2', 'f1', 's', 'stairs1', 11.06),
    edge('e3', 'f1', 's', 'esc1', 27.65),
    edge('e4', 'f2', 'g', 'lift2', 11.06),
    edge('e5', 'f2', 'g', 'stairs2', 11.06),
    edge('e6', 'f2', 'g', 'esc2', 27.65),
  ],
  connectors: [
    connector('lift', 'elevator', ['lift1', 'lift2']),
    connector('stairs', 'stairs', ['stairs1', 'stairs2']),
    connector('esc', 'escalator', ['esc1', 'esc2']),
  ],
};
const floors = [
  { id: 'f1', level: 0 },
  { id: 'f2', level: 1 },
];
const graph = buildGraph(source, { floors });

const route = (preferences?: ConnectorPreferences) =>
  findRoute(
    graph,
    { kind: 'node', nodeId: 's' },
    { kind: 'node', nodeId: 'g' },
    preferences ? { preferences } : {},
  );

const connectorsUsed = (result: RouteResult) =>
  result.ok
    ? result.legs.flatMap((leg) => (leg.kind === 'connector' ? [leg.connectorId] : []))
    : [];

const connectorCostOf = (result: RouteResult) =>
  result.ok
    ? result.legs.reduce((sum, leg) => sum + (leg.kind === 'connector' ? leg.costM : 0), 0)
    : 0;

describe('penalti preferensi konektor', () => {
  it('per lantai dan hanya untuk jenis yang terdampak', () => {
    const both = { preferEscalator: true, avoidStairs: true };
    expect(connectorPenalty('escalator', 1, both)).toBe(0);
    expect(connectorPenalty('building_door', 0, both)).toBe(0);
    expect(connectorPenalty('elevator', 2, both)).toBe(2 * PREFER_ESCALATOR_PENALTY_M);
    expect(connectorPenalty('stairs', 2, both)).toBe(
      2 * (PREFER_ESCALATOR_PENALTY_M + AVOID_STAIRS_PENALTY_M),
    );
    expect(connectorPenalty('stairs', 3, {})).toBe(0);
  });
});

describe('rute dengan preferensi konektor', () => {
  it('tanpa preferensi memakai konektor termurah (tangga)', () => {
    expect(connectorsUsed(route())).toEqual(['stairs']);
    expect(connectorsUsed(route({ preferEscalator: false, avoidStairs: false }))).toEqual([
      'stairs',
    ]);
  });

  it('hindari tangga: pindah ke lift', () => {
    expect(connectorsUsed(route({ avoidStairs: true }))).toEqual(['lift']);
  });

  it('utamakan eskalator: berjalan lebih jauh ke eskalator', () => {
    const result = route({ preferEscalator: true });
    expect(connectorsUsed(result)).toEqual(['esc']);
    const plain = route();
    // Rute lebih panjang secara jarak, tetapi bobotnya (dengan penalti) yang terkecil.
    expect(result.ok && plain.ok && result.distanceM > plain.distanceM).toBe(true);
  });

  it('bobot rute memuat penalti; bobot bagian konektor tetap bobot dasarnya', () => {
    const avoid = route({ avoidStairs: true });
    const plainLift = findRoute(
      buildGraph(
        { ...source, connectors: [connector('lift', 'elevator', ['lift1', 'lift2'])] },
        {
          floors,
        },
      ),
      { kind: 'node', nodeId: 's' },
      { kind: 'node', nodeId: 'g' },
    );
    expect(avoid.ok && plainLift.ok && avoid.costM).toBeCloseTo(
      plainLift.ok ? plainLift.costM : 0,
      9,
    );

    // Hanya tangga yang ada: tetap dipakai (preferensi, bukan larangan), bobotnya + penalti.
    const stairsOnly = buildGraph(
      { ...source, connectors: [connector('stairs', 'stairs', ['stairs1', 'stairs2'])] },
      { floors },
    );
    const ends = [
      { kind: 'node' as const, nodeId: 's' },
      { kind: 'node' as const, nodeId: 'g' },
    ] as const;
    const base = findRoute(stairsOnly, ...ends);
    const penalised = findRoute(stairsOnly, ...ends, { preferences: { avoidStairs: true } });
    expect(connectorsUsed(penalised)).toEqual(['stairs']);
    if (!base.ok || !penalised.ok) throw new Error('rute harus ada');
    expect(penalised.costM - base.costM).toBeCloseTo(AVOID_STAIRS_PENALTY_M, 9);
    expect(penalised.distanceM).toBeCloseTo(base.distanceM, 9);
    expect(connectorCostOf(penalised)).toBeCloseTo(connectorCostOf(base), 9);
  });

  it('diabaikan pada rute aksesibel: bobotnya sama dengan tanpa preferensi', () => {
    const ends = [
      { kind: 'node' as const, nodeId: 's' },
      { kind: 'node' as const, nodeId: 'g' },
    ] as const;
    const plain = findRoute(graph, ...ends, { accessible: true });
    const preferred = findRoute(graph, ...ends, {
      accessible: true,
      preferences: { preferEscalator: true, avoidStairs: true },
    });
    expect(connectorsUsed(preferred)).toEqual(['lift']);
    expect(preferred.ok && preferred.costM).toBe(plain.ok && plain.costM);
  });
});
