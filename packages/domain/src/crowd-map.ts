import type { CrowdPlace, CrowdSummary } from './crowd';
import type { SnapshotIndex } from './explore';
import { labelPoint } from './label-point';
import type { SnapshotFeature, SnapshotGraph, SnapshotPosition } from './snapshot';

/** Ruas di graf aktif dengan hitungan semua versi snapshot digabung per id ruas. */
export interface CrowdEdgeMark {
  edgeId: string;
  floorId: string;
  coordinates: [SnapshotPosition, SnapshotPosition];
  lengthM: number;
  count: number;
  /** 0–1, relatif terhadap ruas terbanyak di seluruh venue agar antarlantai bisa dibandingkan. */
  intensity: number;
}

/** Tempat di peta aktif: lokasi di unit utamanya, unit dan fasilitas di fiturnya. */
export interface CrowdPlaceMark extends CrowdPlace {
  floorId: string;
  position: SnapshotPosition;
}

export interface CrowdMarks<T> {
  marks: T[];
  /** Jumlah hitungan yang sasarannya tidak ada lagi di peta aktif. */
  outside: number;
}

function withIntensity<T extends { count: number; key: string }>(items: T[]) {
  const max = items.reduce((best, item) => Math.max(best, item.count), 0);
  return items
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key))
    .map(({ key: _, ...item }) => ({ ...item, intensity: max ? item.count / max : 0 }));
}

/**
 * Id ruas tetap selama ruasnya tidak dihapus, jadi hitungan versi lama tetap tergambar. Ruas yang
 * tidak ada di graf aktif tidak digambar; hitungannya dijumlahkan sebagai `outside`.
 */
export function crowdEdgeMarks(
  summary: Pick<CrowdSummary, 'edgeVersions' | 'edges'>,
  graph: Pick<SnapshotGraph, 'nodes' | 'edges'>,
): CrowdMarks<CrowdEdgeMark> {
  const totals = new Map<string, number>();
  for (const version of summary.edgeVersions) {
    for (const edge of summary.edges(version)) {
      totals.set(edge.edgeId, (totals.get(edge.edgeId) ?? 0) + edge.count);
    }
  }
  const nodes = new Map(graph.nodes.map((node) => [node.id, node]));
  const edges = new Map(graph.edges.map((edge) => [edge.id, edge]));
  const found: (Omit<CrowdEdgeMark, 'intensity'> & { key: string })[] = [];
  let outside = 0;
  for (const [edgeId, count] of totals) {
    const edge = edges.get(edgeId);
    const from = edge && nodes.get(edge.from);
    const to = edge && nodes.get(edge.to);
    if (!edge || !from || !to) {
      outside += count;
      continue;
    }
    found.push({
      key: edgeId,
      edgeId,
      floorId: edge.floorId,
      coordinates: [from.coordinates, to.coordinates],
      lengthM: edge.lengthM,
      count,
    });
  }
  return { marks: withIntensity(found), outside };
}

function featurePoint(feature: SnapshotFeature): SnapshotPosition | null {
  const { geometry } = feature;
  switch (geometry.type) {
    case 'Point':
      return geometry.coordinates;
    case 'Polygon':
      return labelPoint(geometry.coordinates);
    case 'MultiPolygon':
      return geometry.coordinates[0] ? labelPoint(geometry.coordinates[0]) : null;
    case 'LineString':
      return geometry.coordinates[Math.floor(geometry.coordinates.length / 2)] ?? null;
  }
}

function placeFeature(
  index: SnapshotIndex,
  place: Pick<CrowdPlace, 'kind' | 'id'>,
): SnapshotFeature | undefined {
  if (place.kind !== 'location') return index.features.get(place.id);
  const location = index.locations.get(place.id);
  const unitId = location?.primaryUnitId ?? location?.unitIds[0];
  return unitId ? index.features.get(unitId) : undefined;
}

/**
 * Lokasi yang dihapus atau tidak lagi menempati unit tidak digambar; hitungannya dijumlahkan
 * sebagai `outside`. Intensitas dihitung ulang terhadap tempat terbanyak yang tergambar.
 */
export function crowdPlaceMarks(
  index: SnapshotIndex,
  places: readonly CrowdPlace[],
): CrowdMarks<CrowdPlaceMark> {
  const found: (Omit<CrowdPlaceMark, 'intensity'> & { key: string; count: number })[] = [];
  let outside = 0;
  for (const { intensity: _, ...place } of places) {
    const feature = placeFeature(index, place);
    const position = feature ? featurePoint(feature) : null;
    if (!feature || !position) {
      outside += place.total;
      continue;
    }
    found.push({
      ...place,
      key: `${place.kind}:${place.id}`,
      count: place.total,
      floorId: feature.properties.floorId,
      position,
    });
  }
  const marks = withIntensity(found).map(({ count: _, ...mark }) => mark);
  return { marks, outside };
}

function placeName(index: SnapshotIndex, feature: SnapshotFeature): string | undefined {
  const { kind, name, unitCode } = feature.properties;
  if (kind === 'unit') return index.locationByUnit.get(feature.id)?.name ?? name ?? unitCode;
  if (kind === 'facility' || kind === 'landmark') return name;
  return undefined;
}

/**
 * Nama tempat terdekat dari titik tengah setiap ruas di lantai yang sama, supaya ruas bisa
 * disebut di tabel dan ekspor tanpa memperlihatkan id.
 */
export function crowdEdgeNear(
  index: SnapshotIndex,
  marks: readonly Pick<CrowdEdgeMark, 'edgeId' | 'floorId' | 'coordinates'>[],
): Map<string, string> {
  const byFloor = new Map<string, { name: string; at: SnapshotPosition }[]>();
  for (const feature of index.features.values()) {
    const name = placeName(index, feature);
    const at = name ? featurePoint(feature) : null;
    if (!name || !at) continue;
    const floor = byFloor.get(feature.properties.floorId) ?? [];
    floor.push({ name, at });
    byFloor.set(feature.properties.floorId, floor);
  }
  const near = new Map<string, string>();
  for (const { edgeId, floorId, coordinates } of marks) {
    const [[x1, y1], [x2, y2]] = coordinates;
    const mid: SnapshotPosition = [(x1 + x2) / 2, (y1 + y2) / 2];
    const scale = Math.cos((mid[1] * Math.PI) / 180) ** 2;
    let best: { name: string; d: number } | null = null;
    for (const { name, at } of byFloor.get(floorId) ?? []) {
      const d = (at[0] - mid[0]) ** 2 * scale + (at[1] - mid[1]) ** 2;
      if (!best || d < best.d) best = { name, d };
    }
    if (best) near.set(edgeId, best.name);
  }
  return near;
}
