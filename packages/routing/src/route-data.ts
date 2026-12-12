import {
  type Connector,
  type Geometry,
  type InfoPointPlace,
  isRouteLandmark,
  type LocationStatus,
  type MapFeatureProperties,
  type NavGraph,
  type OriginPoint,
  type SnapshotFeature,
  type SnapshotFloor,
  type SnapshotGraph,
  type SnapshotInfoPoint,
  type SnapshotLocation,
  type SnapshotOriginPoint,
  snapshotGeometry,
  snapshotGraph,
  snapshotOriginPoint,
  snapshotPosition,
} from '@indoor/domain';
import { buildGraph, type RouteGraph } from './graph';

/**
 * Data yang dipakai routing. Snapshot publish memenuhinya apa adanya (Visitor); uji rute Admin
 * membentuknya dari draft lewat `routeDataFromDraft`.
 */
export interface RouteData {
  floors: readonly Pick<SnapshotFloor, 'id' | 'buildingId' | 'level'>[];
  graph: SnapshotGraph;
  /** Fitur peta: titik wakil unit/fasilitas tanpa titik masuk, dan poligon penutupan area. */
  features: { features: readonly Pick<SnapshotFeature, 'id' | 'geometry' | 'properties'>[] };
  locations: readonly Pick<SnapshotLocation, 'id' | 'unitIds' | 'primaryUnitId'>[];
  originPoints: readonly Pick<SnapshotOriginPoint, 'code' | 'floorId' | 'coordinates' | 'nodeId'>[];
  infoPoints: readonly Pick<SnapshotInfoPoint, 'code' | 'floorId' | 'coordinates' | 'nodeId'>[];
}

/**
 * Data draft di editor Admin: graf semua lantai (termasuk perubahan yang belum tersimpan),
 * konektor, fitur, lokasi beserta unitnya, QR titik asal, dan Info Point.
 */
export interface RouteDraft {
  floors: RouteData['floors'];
  graph: NavGraph;
  connectors: readonly Connector[];
  features: readonly {
    geometry: Geometry;
    properties: Pick<
      MapFeatureProperties,
      'id' | 'kind' | 'floorId' | 'accessGroupId' | 'name' | 'landmark'
    >;
  }[];
  locations: readonly {
    id: string;
    status: LocationStatus;
    units: readonly { featureId: string; isPrimary: boolean }[];
  }[];
  originPoints: readonly OriginPoint[];
  infoPoints: readonly InfoPointPlace[];
}

type Restrictable = { accessGroupId?: string | null | undefined };

/**
 * Graf draft yang bisa dipakai kelompok `group` (`null` = pengunjung umum): elemen terbatas
 * kelompok lain dibuang, begitu juga node yang hanya dipakai elemen itu, sama dengan snapshot
 * publik ditambah graf kelompok setelah publish.
 */
function graphFor(draft: RouteDraft, group: string | null, everyGroup: boolean) {
  const allowed = (item: Restrictable) =>
    everyGroup || !item.accessGroupId || item.accessGroupId === group;
  const edges = Object.values(draft.graph.edges);
  const used = (keep: boolean) => {
    const ids = new Set<string>();
    for (const e of edges) if (allowed(e) === keep) ids.add(e.from).add(e.to);
    for (const c of draft.connectors) {
      if (allowed(c) === keep) for (const stop of c.stops) ids.add(stop.nodeId);
    }
    return ids;
  };
  const kept = used(true);
  const dropped = used(false);
  for (const point of [...draft.originPoints, ...draft.infoPoints]) {
    if (point.nodeId) kept.add(point.nodeId);
  }
  return {
    nodes: Object.values(draft.graph.nodes).filter((n) => kept.has(n.id) || !dropped.has(n.id)),
    edges: edges.filter(allowed),
    connectors: draft.connectors.filter(allowed),
    allowed,
  };
}

/**
 * Data rute dari draft dengan aturan builder snapshot: urutan id, koordinat 7 desimal, unit lokasi
 * terurut, dan lokasi nonaktif permanen dibuang. Rute uji di Admin karena itu sama dengan rute
 * pengunjung setelah draft yang sama dipublish. `accessGroup`: rute anggota kelompok itu (jalur
 * publik + jalur kelompoknya); tanpa nilai ini rute pengunjung umum tanpa jalur terbatas.
 * `everyGroup`: semua jalur terbatas ikut, untuk mengetahui apakah rute umum gagal karenanya.
 */
export function routeDataFromDraft(
  draft: RouteDraft,
  options: { accessGroup?: string | null; everyGroup?: boolean } = {},
): RouteData {
  const { allowed, ...graph } = graphFor(
    draft,
    options.accessGroup ?? null,
    options.everyGroup ?? false,
  );
  return {
    floors: draft.floors,
    graph: snapshotGraph(graph),
    features: {
      features: draft.features
        .filter((feature) => allowed(feature.properties))
        .map(({ geometry, properties: { id, kind, floorId, name, landmark } }) => ({
          id,
          geometry: snapshotGeometry(geometry),
          // Hanya landmark bernama yang membawa nama, seperti snapshot setelah publish.
          properties: {
            id,
            kind,
            floorId,
            ...(isRouteLandmark({ kind, name, landmark })
              ? { name: name?.trim() ?? '', landmark: true as const }
              : {}),
          },
        })),
    },
    locations: draft.locations
      .filter((location) => location.status !== 'inactive_permanent')
      .map((location) => ({
        id: location.id,
        unitIds: location.units.map((unit) => unit.featureId).sort(),
        primaryUnitId: location.units.find((unit) => unit.isPrimary)?.featureId ?? null,
      })),
    originPoints: draft.originPoints.map(snapshotOriginPoint),
    infoPoints: draft.infoPoints.map((point) => ({
      code: point.code,
      floorId: point.floorId,
      coordinates: snapshotPosition(point.coordinates),
      nodeId: point.nodeId,
    })),
  };
}

/** Graf rute dari data rute, dengan poligon fitur untuk penutupan area. */
export function buildRouteGraph(
  data: Pick<RouteData, 'floors' | 'graph' | 'features'>,
): RouteGraph {
  return buildGraph(data.graph, { floors: data.floors, features: data.features.features });
}
