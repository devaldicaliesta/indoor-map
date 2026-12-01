import { describe, expect, it } from 'vitest';
import {
  buildSnapshot,
  parseRestrictedGraph,
  restrictedGraphPath,
  type SnapshotSource,
  splitRestricted,
  withRestricted,
} from '../src';
import { sampleSnapshotSource } from './fixtures/snapshot-source';
import { GRAPH } from './fixtures/venue-graph';

const STAFF = 'a1000000-0000-4000-8000-000000000001';
const SECURITY = 'a1000000-0000-4000-8000-000000000002';
const CORRIDOR = 'c0000000-0000-4000-8000-0000000000c1';

/**
 * Lobi — n1 — n2 publik; n2 — n3 jalur Staf, n3 naik tangga Staf ke m (lantai lain), n2 — n4
 * jalur Keamanan. Koridor servis bertanda Staf; n1 adalah titik masuk koridor itu.
 */
function restrictedSource(): SnapshotSource {
  const base = sampleSnapshotSource();
  const floorId = base.originPoints[0]?.floorId ?? '';
  const upperId = base.floors.find((f) => f.id !== floorId)?.id ?? '';
  const node = (id: string, lng: number, featureId: string | null = null, floor = floorId) => ({
    id,
    floorId: floor,
    coordinates: [lng, -6.1752] as [number, number],
    role: 'path' as const,
    featureId,
  });
  const edge = (id: string, from: string, to: string, accessGroupId: string | null = null) => ({
    id,
    floorId,
    from,
    to,
    lengthM: 11,
    accessible: true,
    accessGroupId,
  });
  return {
    ...base,
    features: [
      ...base.features,
      {
        id: CORRIDOR,
        floorId,
        kind: 'corridor',
        geometry: {
          type: 'Polygon',
          coordinates: [
            [
              [106.8268, -6.1751],
              [106.8269, -6.1751],
              [106.8269, -6.1752],
              [106.8268, -6.1751],
            ],
          ],
        },
        name: 'Lorong servis',
        unitCode: null,
        unitStatus: null,
        height: null,
        color: null,
        facilityTypeId: null,
        subtype: null,
        accessGroupId: STAFF,
      },
    ],
    graph: {
      nodes: [
        node(GRAPH.lobby, 106.8268),
        node('n1', 106.8269, CORRIDOR),
        node('n2', 106.827),
        node('n3', 106.8271),
        node('n4', 106.8272),
        node('m', 106.8271, null, upperId),
        node('lonely', 106.8273),
      ],
      edges: [
        edge('e1', GRAPH.lobby, 'n1'),
        edge('e2', 'n1', 'n2'),
        edge('e3', 'n2', 'n3', STAFF),
        edge('e4', 'n2', 'n4', SECURITY),
      ],
      connectors: [
        {
          id: 'c1',
          kind: 'stairs',
          name: 'Tangga servis',
          direction: null,
          accessible: false,
          stops: [
            { floorId, nodeId: 'n3' },
            { floorId: upperId, nodeId: 'm' },
          ],
          accessGroupId: STAFF,
        },
      ],
    },
  };
}

const ids = (items: readonly { id: string }[]) => items.map((item) => item.id).sort();

describe('jalur terbatas di snapshot publik', () => {
  it('snapshot publik tanpa edge, konektor, area, atau node yang hanya dipakai jalur terbatas', () => {
    const { source } = splitRestricted(restrictedSource());
    const snapshot = buildSnapshot(source);
    expect(ids(snapshot.graph.edges)).toEqual(['e1', 'e2']);
    expect(snapshot.graph.connectors).toEqual([]);
    // n2 dipakai jalur publik; node tanpa edge apa pun tetap seperti sebelumnya.
    expect(ids(snapshot.graph.nodes)).toEqual(
      ids([{ id: GRAPH.lobby }, ...['lonely', 'n1', 'n2'].map((id) => ({ id }))]),
    );
    expect(snapshot.features.features.some((f) => f.id === CORRIDOR)).toBe(false);
    // Titik masuk area terbatas di jalur publik tidak lagi menunjuk area itu.
    expect(snapshot.graph.nodes.find((n) => n.id === 'n1')?.featureId).toBeNull();
    const text = JSON.stringify(snapshot);
    for (const hidden of [
      STAFF,
      SECURITY,
      CORRIDOR,
      '"e3"',
      '"e4"',
      '"c1"',
      '"n3"',
      '"n4"',
      '"m"',
    ]) {
      expect(text).not.toContain(hidden);
    }
  });

  it('penanda kelompok tidak pernah ikut terbit, walau sumbernya tidak dipisah', () => {
    expect(JSON.stringify(buildSnapshot(restrictedSource()))).not.toContain('accessGroupId');
  });

  it('venue tanpa jalur terbatas: snapshot sama persis, tanpa berkas kelompok', () => {
    const plain = sampleSnapshotSource();
    const split = splitRestricted(plain);
    expect(split.groups).toEqual([]);
    expect(buildSnapshot(split.source)).toEqual(buildSnapshot(plain));
  });
});

describe('graf per kelompok', () => {
  it('satu berkas per kelompok, urut id, berisi elemennya dan semua node yang dipakainya', () => {
    const { groups } = splitRestricted(restrictedSource());
    expect(groups.map((g) => g.groupId)).toEqual([STAFF, SECURITY]);
    const [staff, security] = groups;
    expect(ids(staff?.graph.graph.edges ?? [])).toEqual(['e3']);
    expect(ids(staff?.graph.graph.connectors ?? [])).toEqual(['c1']);
    expect(ids(staff?.graph.graph.nodes ?? [])).toEqual(['m', 'n2', 'n3']);
    expect(ids(staff?.graph.features ?? [])).toEqual([CORRIDOR]);
    expect(ids(security?.graph.graph.edges ?? [])).toEqual(['e4']);
    expect(ids(security?.graph.graph.nodes ?? [])).toEqual(['n2', 'n4']);
    expect(security?.graph.features).toEqual([]);
    expect(JSON.stringify(groups)).not.toContain('accessGroupId');
  });

  it('berkas terbaca ulang lewat skema; isi rusak ditolak', () => {
    const [staff] = splitRestricted(restrictedSource()).groups;
    const roundTrip = JSON.parse(JSON.stringify(staff?.graph));
    expect(parseRestrictedGraph(roundTrip)).toEqual(staff?.graph);
    expect(() => parseRestrictedGraph({ graph: { nodes: [] }, features: [] })).toThrow();
  });

  it('jalur berkas: venue, versi, lalu kelompok', () => {
    expect(restrictedGraphPath('v-1', 7, STAFF)).toBe(`v-1/v7/${STAFF}.json`);
  });
});

describe('menggabungkan graf publik dan graf kelompok', () => {
  it('elemen kelompok ditambahkan tanpa menggandakan node publik', () => {
    const { source, groups } = splitRestricted(restrictedSource());
    const snapshot = buildSnapshot(source);
    const staff = groups[0]?.graph;
    if (!staff) throw new Error('kelompok Staf harus ada');
    const merged = withRestricted(snapshot, [staff]);
    expect(ids(merged.graph.edges)).toEqual(['e1', 'e2', 'e3']);
    expect(ids(merged.graph.connectors)).toEqual(['c1']);
    expect(merged.graph.nodes.filter((n) => n.id === 'n2')).toHaveLength(1);
    expect(merged.features.features.some((f) => f.id === CORRIDOR)).toBe(true);
    expect(withRestricted(snapshot, [])).toBe(snapshot);
  });
});
