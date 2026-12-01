import { describe, expect, it } from 'vitest';
import {
  applyGraphPatch,
  checkEdgeHours,
  EARTH_RADIUS_M,
  edgeLengthM,
  edgeOpenAtMinute,
  edgesClosedAt,
  mergeNodes,
  type NavEdge,
  type NavGraph,
  type NavNode,
  type Position,
  removeNode,
  reverseEdge,
  setEdgeAccessGroup,
  setEdgeHours,
  setEdgeOneWay,
  splitEdge,
} from '../src';

const RAD = Math.PI / 180;
const BASE: Position = [106.8, -6.175];
const m = (x: number, y: number): Position => [
  BASE[0] + x / (RAD * EARTH_RADIUS_M * Math.cos(BASE[1] * RAD)),
  BASE[1] + y / (RAD * EARTH_RADIUS_M),
];
const node = (id: string, x: number, y = 0): NavNode => ({
  id,
  floorId: 'f1',
  coordinates: m(x, y),
  role: 'path',
  featureId: null,
});

/** Graf garis lurus dari node berurutan; `extra` menimpa properti edge tertentu. */
function line(ids: string[], extra: Record<string, Partial<NavEdge>> = {}): NavGraph {
  const nodes = Object.fromEntries(ids.map((id, i) => [id, node(id, i * 10)]));
  const edges: Record<string, NavEdge> = {};
  for (let i = 0; i + 1 < ids.length; i++) {
    const from = ids[i] as string;
    const to = ids[i + 1] as string;
    const id = `${from}-${to}`;
    edges[id] = {
      id,
      floorId: 'f1',
      from,
      to,
      lengthM: edgeLengthM(m(i * 10, 0), m((i + 1) * 10, 0)),
      accessible: true,
      ...extra[id],
    };
  }
  return { nodes, edges };
}

const NIGHT = { open: '22:00', close: '06:00' };
const DAY = { open: '08:00', close: '17:00' };

describe('jam buka edge', () => {
  it('jam harus HH:MM dan berbeda', () => {
    expect(checkEdgeHours(DAY)).toBeNull();
    expect(checkEdgeHours({ open: '8:00', close: '17:00' })).toBe('time_format');
    expect(checkEdgeHours({ open: '24:00', close: '17:00' })).toBe('time_format');
    expect(checkEdgeHours({ open: '09:00', close: '09:00' })).toBe('same_time');
  });

  it('buka termasuk menit pembukaan, tutup tepat pada jam tutup; melewati tengah malam', () => {
    expect(edgeOpenAtMinute(DAY, 8 * 60)).toBe(true);
    expect(edgeOpenAtMinute(DAY, 17 * 60 - 1)).toBe(true);
    expect(edgeOpenAtMinute(DAY, 17 * 60)).toBe(false);
    expect(edgeOpenAtMinute(DAY, 7 * 60 + 59)).toBe(false);
    expect(edgeOpenAtMinute(NIGHT, 23 * 60)).toBe(true);
    expect(edgeOpenAtMinute(NIGHT, 5 * 60)).toBe(true);
    expect(edgeOpenAtMinute(NIGHT, 12 * 60)).toBe(false);
    expect(edgeOpenAtMinute(null, 12 * 60)).toBe(true);
  });

  it('edge tutup dihitung pada jam dinding zona venue, bukan zona perangkat', () => {
    const edges = [
      { id: 'b', hours: DAY },
      { id: 'a', hours: NIGHT },
      { id: 'c', hours: null },
    ];
    // 02:00 UTC = 09:00 WIB: jalur siang buka, jalur malam tutup.
    const at = new Date('2026-11-30T02:00:00Z');
    expect(edgesClosedAt(edges, at, 'Asia/Jakarta')).toEqual(['a']);
    expect(edgesClosedAt(edges, at, 'UTC')).toEqual(['b']);
    // 16:00 UTC = 23:00 WIB.
    expect(edgesClosedAt(edges, new Date('2026-11-30T16:00:00Z'), 'Asia/Jakarta')).toEqual(['b']);
  });
});

describe('edit edge satu arah dan berjam', () => {
  it('satu arah, balik arah, dan jam tercatat di edge', () => {
    let graph = line(['a', 'b']);
    graph = applyGraphPatch(graph, setEdgeOneWay(graph, 'a-b', true));
    expect(graph.edges['a-b']).toMatchObject({ from: 'a', to: 'b', oneWay: true });
    graph = applyGraphPatch(graph, reverseEdge(graph, 'a-b'));
    expect(graph.edges['a-b']).toMatchObject({ from: 'b', to: 'a', oneWay: true });
    graph = applyGraphPatch(graph, setEdgeHours(graph, 'a-b', DAY));
    expect(graph.edges['a-b']?.hours).toEqual(DAY);
    expect(setEdgeOneWay(graph, 'a-b', true).edges).toEqual([]);
  });

  it('pisah edge satu arah: kedua bagian searah dan membawa jam yang sama', () => {
    const graph = line(['a', 'b'], { 'a-b': { oneWay: true, hours: DAY } });
    const patch = splitEdge(graph, 'a-b', null, () => 'n1');
    if (!patch) throw new Error('tidak terpisah');
    const split = applyGraphPatch(graph, patch);
    const edges = Object.values(split.edges);
    expect(edges).toHaveLength(2);
    expect(edges.every((e) => e.oneWay && e.hours === DAY)).toBe(true);
    // Rangkaian tetap a → n1 → b.
    expect(edges.map((e) => `${e.from}>${e.to}`).sort()).toEqual(['a>n1', 'n1>b']);
  });

  it('hapus node tengah: arah searah dipertahankan, jam yang ada dibawa', () => {
    const graph = line(['a', 'b', 'c'], {
      'a-b': { oneWay: true },
      'b-c': { oneWay: true, hours: DAY },
    });
    const joined = applyGraphPatch(graph, removeNode(graph, 'b') ?? { nodes: [], edges: [] });
    expect(Object.values(joined.edges)).toEqual([
      expect.objectContaining({ from: 'a', to: 'c', oneWay: true, hours: DAY }),
    ]);
  });

  it('hapus node tengah: ruas dua arah + satu arah menjadi satu arah searah ruas itu', () => {
    const graph = line(['a', 'b', 'c']);
    const reversed = applyGraphPatch(graph, reverseEdge(graph, 'b-c')); // c → b
    const oneWay = applyGraphPatch(reversed, setEdgeOneWay(reversed, 'b-c', true));
    const joined = applyGraphPatch(oneWay, removeNode(oneWay, 'b') ?? { nodes: [], edges: [] });
    expect(Object.values(joined.edges)).toEqual([
      expect.objectContaining({ from: 'c', to: 'a', oneWay: true }),
    ]);
  });

  it('hapus node tengah dengan arah berlawanan atau jam berbeda: tidak disambung', () => {
    const opposing = line(['a', 'b', 'c'], { 'a-b': { oneWay: true }, 'b-c': { oneWay: true } });
    const flipped = applyGraphPatch(opposing, reverseEdge(opposing, 'b-c'));
    const removed = applyGraphPatch(flipped, removeNode(flipped, 'b') ?? { nodes: [], edges: [] });
    expect(Object.keys(removed.edges)).toEqual([]);

    const hours = line(['a', 'b', 'c'], { 'a-b': { hours: DAY }, 'b-c': { hours: NIGHT } });
    const cut = applyGraphPatch(hours, removeNode(hours, 'b') ?? { nodes: [], edges: [] });
    expect(Object.keys(cut.edges)).toEqual([]);
  });

  it('gabung node yang membuat dua edge sejajar: aturan paling longgar', () => {
    // a-b satu arah berjam; a-c dua arah tanpa jam; c digabung ke b → satu edge a-b.
    const graph: NavGraph = {
      nodes: { a: node('a', 0), b: node('b', 10), c: node('c', 10, 0.2) },
      edges: {
        'a-b': {
          id: 'a-b',
          floorId: 'f1',
          from: 'a',
          to: 'b',
          lengthM: 10,
          accessible: false,
          oneWay: true,
          hours: DAY,
        },
        'a-c': { id: 'a-c', floorId: 'f1', from: 'a', to: 'c', lengthM: 10, accessible: true },
      },
    };
    const merged = applyGraphPatch(graph, mergeNodes(graph, 'b', 'c') ?? { nodes: [], edges: [] });
    expect(Object.values(merged.edges)).toEqual([
      expect.objectContaining({ from: 'a', to: 'b', accessible: true, oneWay: false, hours: null }),
    ]);
  });
});

describe('edge jalur terbatas', () => {
  const STAFF = 'g-staf';

  it('ditandai dan dilepas; tanda yang sama tidak membuat perubahan', () => {
    let graph = line(['a', 'b']);
    graph = applyGraphPatch(graph, setEdgeAccessGroup(graph, 'a-b', STAFF));
    expect(graph.edges['a-b']?.accessGroupId).toBe(STAFF);
    expect(setEdgeAccessGroup(graph, 'a-b', STAFF).edges).toEqual([]);
    graph = applyGraphPatch(graph, setEdgeAccessGroup(graph, 'a-b', null));
    expect(graph.edges['a-b']?.accessGroupId).toBeNull();
    expect(setEdgeAccessGroup(line(['a', 'b']), 'a-b', null).edges).toEqual([]);
  });

  it('pisah edge terbatas: kedua bagian tetap terbatas', () => {
    const graph = line(['a', 'b'], { 'a-b': { accessGroupId: STAFF } });
    const patch = splitEdge(graph, 'a-b', null, () => 'n1');
    if (!patch) throw new Error('tidak terpisah');
    const edges = Object.values(applyGraphPatch(graph, patch).edges);
    expect(edges.map((e) => e.accessGroupId)).toEqual([STAFF, STAFF]);
  });

  it('hapus node tengah: disambung hanya bila kelompoknya sama', () => {
    const same = line(['a', 'b', 'c'], {
      'a-b': { accessGroupId: STAFF },
      'b-c': { accessGroupId: STAFF },
    });
    const joined = applyGraphPatch(same, removeNode(same, 'b') ?? { nodes: [], edges: [] });
    expect(Object.values(joined.edges)).toEqual([
      expect.objectContaining({ from: 'a', to: 'c', accessGroupId: STAFF }),
    ]);

    // Ruas publik tidak boleh ikut menjadi terbatas.
    const mixed = line(['a', 'b', 'c'], { 'b-c': { accessGroupId: STAFF } });
    const cut = applyGraphPatch(mixed, removeNode(mixed, 'b') ?? { nodes: [], edges: [] });
    expect(Object.keys(cut.edges)).toEqual([]);
  });

  it('gabung node: publik bila salah satu edge sejajar publik', () => {
    const graph: NavGraph = {
      nodes: { a: node('a', 0), b: node('b', 10), c: node('c', 10, 0.2) },
      edges: {
        'a-b': {
          id: 'a-b',
          floorId: 'f1',
          from: 'a',
          to: 'b',
          lengthM: 10,
          accessible: true,
          accessGroupId: STAFF,
        },
        'a-c': { id: 'a-c', floorId: 'f1', from: 'a', to: 'c', lengthM: 10, accessible: true },
      },
    };
    const merged = applyGraphPatch(graph, mergeNodes(graph, 'b', 'c') ?? { nodes: [], edges: [] });
    expect(Object.values(merged.edges)).toEqual([expect.objectContaining({ accessGroupId: null })]);
  });
});
