import {
  isRouteLandmark,
  type SnapshotFeature,
  type SnapshotGeometry,
  type SnapshotPosition,
} from '@indoor/domain';
import { insidePolygon } from './options';
import { segmentDistance, toPlanar } from './polyline';

/** Belokan menyebut landmark yang tepinya paling jauh sejauh ini dari titik belok (m). */
export const LANDMARK_RADIUS_M = 10;

export interface RouteLandmark {
  floorId: string;
  name: string;
  geometry: SnapshotGeometry;
}

type LandmarkFeature = Pick<SnapshotFeature, 'geometry' | 'properties'>;

/** Landmark di data rute: titik jenis `landmark` dan fitur bertanda, yang bernama. */
export function routeLandmarks(features: readonly LandmarkFeature[]): RouteLandmark[] {
  return features
    .filter((f) => isRouteLandmark(f.properties))
    .map((f) => ({
      floorId: f.properties.floorId,
      name: (f.properties.name ?? '').trim(),
      geometry: f.geometry,
    }));
}

/** Jarak (m) titik ke poligon: 0 bila di dalamnya, selain itu ke tepi luar terdekat. */
function polygonDistance(at: SnapshotPosition, rings: readonly (readonly SnapshotPosition[])[]) {
  if (insidePolygon(rings, at[0], at[1])) return 0;
  const [p, ...ring] = toPlanar([at, ...(rings[0] ?? [])]);
  if (!p || ring.length < 3) return Number.POSITIVE_INFINITY;
  let best = Number.POSITIVE_INFINITY;
  for (let i = 1; i < ring.length; i++) {
    best = Math.min(best, segmentDistance(p, ring[i - 1] ?? p, ring[i] ?? p));
  }
  return best;
}

function distanceTo(at: SnapshotPosition, geometry: SnapshotGeometry): number {
  switch (geometry.type) {
    case 'Point': {
      const [p, q] = toPlanar([at, geometry.coordinates]);
      return p && q ? Math.hypot(q[0] - p[0], q[1] - p[1]) : Number.POSITIVE_INFINITY;
    }
    case 'Polygon':
      return polygonDistance(at, geometry.coordinates);
    case 'MultiPolygon':
      return Math.min(...geometry.coordinates.map((rings) => polygonDistance(at, rings)));
    default:
      return Number.POSITIVE_INFINITY;
  }
}

/** Landmark terdekat di lantai itu dalam `LANDMARK_RADIUS_M`; `null` bila tidak ada. */
export function nearestLandmark(
  landmarks: readonly RouteLandmark[],
  floorId: string,
  at: SnapshotPosition,
): RouteLandmark | null {
  let best: RouteLandmark | null = null;
  let bestDistance = LANDMARK_RADIUS_M;
  for (const landmark of landmarks) {
    if (landmark.floorId !== floorId) continue;
    const distance = distanceTo(at, landmark.geometry);
    if (distance <= bestDistance) {
      best = landmark;
      bestDistance = distance;
    }
  }
  return best;
}
