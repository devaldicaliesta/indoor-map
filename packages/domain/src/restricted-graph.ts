import type { Snapshot, SnapshotFeature, SnapshotGraph } from './snapshot.ts';
import { snapshotGraph, toFeature } from './snapshot-builder.ts';
import type { SnapshotSource } from './snapshot-source.ts';

/**
 * Jalur terbatas satu kelompok akses: edge, konektor, dan area (koridor, pintu) yang hanya untuk
 * anggotanya, beserta semua node yang dipakainya (termasuk node publik, agar berkasnya berdiri
 * sendiri). Diterbitkan di bucket privat `restricted-graphs`, tidak pernah di snapshot publik.
 */
export interface RestrictedGraph {
  graph: SnapshotGraph;
  features: SnapshotFeature[];
}

/** Berkas graf terbatas kelompok `groupId` untuk versi `version`, di bucket `restricted-graphs`. */
export const restrictedGraphPath = (venueId: string, version: number, groupId: string) =>
  `${venueId}/v${version}/${groupId}.json`;

type Graph = SnapshotSource['graph'];

const restrictedTo = (item: { accessGroupId?: string | null }) => item.accessGroupId ?? null;

/** Node yang dipakai edge (ujung) dan konektor (pemberhentian). */
function usedNodes(graph: Pick<Graph, 'edges' | 'connectors'>): Set<string> {
  const used = new Set<string>();
  for (const edge of graph.edges) used.add(edge.from).add(edge.to);
  for (const connector of graph.connectors) {
    for (const stop of connector.stops) used.add(stop.nodeId);
  }
  return used;
}

/**
 * Sumber publish dipisah: sumber publik tanpa elemen terbatas (node yang hanya dipakai jalur
 * terbatas ikut keluar; node publik yang menunjuk area terbatas kehilangan tautan fiturnya) dan
 * satu bagian per kelompok, urut id kelompok.
 */
export function splitRestricted(source: SnapshotSource): {
  source: SnapshotSource;
  groups: { groupId: string; graph: RestrictedGraph }[];
} {
  const { graph } = source;
  const publicGraph = {
    edges: graph.edges.filter((e) => !restrictedTo(e)),
    connectors: graph.connectors.filter((c) => !restrictedTo(c)),
  };
  const hiddenFeatures = new Set(source.features.filter(restrictedTo).map((f) => f.id));
  const publicNodes = usedNodes(publicGraph);
  const restrictedNodes = usedNodes({
    edges: graph.edges.filter(restrictedTo),
    connectors: graph.connectors.filter(restrictedTo),
  });
  // Titik asal dan Info Point selalu publik, jadi node-nya tetap di graf publik.
  for (const point of [...source.originPoints, ...source.infoPoints]) {
    if (point.nodeId) publicNodes.add(point.nodeId);
  }
  const nodes = graph.nodes
    .filter((n) => publicNodes.has(n.id) || !restrictedNodes.has(n.id))
    .map((n) => (n.featureId && hiddenFeatures.has(n.featureId) ? { ...n, featureId: null } : n));

  const groupIds = [
    ...new Set(
      [...graph.edges, ...graph.connectors, ...source.features].flatMap(
        (item) => restrictedTo(item) ?? [],
      ),
    ),
  ].sort();
  const groups = groupIds.map((groupId) => {
    const mine = <T extends { accessGroupId?: string | null }>(items: readonly T[]) =>
      items.filter((item) => restrictedTo(item) === groupId);
    const part = { edges: mine(graph.edges), connectors: mine(graph.connectors) };
    const used = usedNodes(part);
    return {
      groupId,
      graph: {
        graph: snapshotGraph({ ...part, nodes: graph.nodes.filter((n) => used.has(n.id)) }),
        features: mine(source.features)
          .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
          .map(toFeature),
      },
    };
  });

  return {
    source: {
      ...source,
      features: source.features.filter((f) => !hiddenFeatures.has(f.id)),
      graph: { nodes, ...publicGraph },
    },
    groups,
  };
}

function mergeById<T extends { id: string }>(base: readonly T[], extra: readonly T[]): T[] {
  const seen = new Set(base.map((item) => item.id));
  const merged = [...base];
  for (const item of extra) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    merged.push(item);
  }
  return merged;
}

/**
 * Snapshot lengkap (graf sudah dimuat) ditambah jalur terbatas kelompok-kelompok pengguna. Elemen
 * yang sudah ada tidak digandakan: node publik di berkas kelompok tetap satu node.
 */
export function withRestricted(snapshot: Snapshot, parts: readonly RestrictedGraph[]): Snapshot {
  if (parts.length === 0) return snapshot;
  const graph = parts.reduce<SnapshotGraph>(
    (acc, part) => ({
      nodes: mergeById(acc.nodes, part.graph.nodes),
      edges: mergeById(acc.edges, part.graph.edges),
      connectors: mergeById(acc.connectors, part.graph.connectors),
    }),
    snapshot.graph,
  );
  const features = parts.reduce<SnapshotFeature[]>(
    (acc, part) => mergeById(acc, part.features),
    snapshot.features.features,
  );
  return { ...snapshot, graph, features: { ...snapshot.features, features } };
}
