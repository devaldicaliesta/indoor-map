import type { ExploreTarget, Snapshot, SnapshotIndex, SnapshotLanguage } from '@indoor/domain';
import {
  type ConnectorPreferences,
  instructionText,
  nearestPlace,
  planRoute,
  planTrip,
  type RouteClosure,
  type RouteGraph,
  type RouteOptions,
  type RoutePlace,
  type RoutePlan,
  type RouteStep,
  type TripSegment,
} from '@indoor/routing';
import { placeOfTarget } from '../origin/origin-model';

/**
 * Rute dari titik asal ke tujuan di perangkat, dengan fungsi yang sama dengan uji rute Admin
 * sehingga hasilnya sama untuk asal, tujuan, dan mode yang sama.
 */
export function visitorRoute(
  graph: RouteGraph,
  snapshot: Snapshot,
  origin: RoutePlace,
  destination: ExploreTarget,
  options: {
    accessible: boolean;
    closures?: readonly RouteClosure[];
    stops?: readonly ExploreTarget[];
    openAt?: RouteOptions['openAt'] | undefined;
    preferences?: ConnectorPreferences;
  },
): RoutePlan {
  const routeOptions: RouteOptions = {
    accessible: options.accessible,
    closures: options.closures ?? [],
    ...(options.openAt ? { openAt: options.openAt } : {}),
    ...(options.preferences ? { preferences: options.preferences } : {}),
  };
  const stops = options.stops ?? [];
  if (stops.length) {
    return planTrip(
      graph,
      snapshot,
      origin,
      [destination, ...stops].map(placeOfTarget),
      routeOptions,
    );
  }
  return planRoute(graph, snapshot, origin, placeOfTarget(destination), routeOptions);
}

export function nearestTarget(
  graph: RouteGraph,
  snapshot: Snapshot,
  origin: RoutePlace,
  candidates: readonly ExploreTarget[],
  options: {
    accessible: boolean;
    closures?: readonly RouteClosure[];
    openAt?: RouteOptions['openAt'] | undefined;
    preferences?: ConnectorPreferences;
  },
): ExploreTarget | null {
  const found = nearestPlace(
    graph,
    snapshot,
    origin,
    candidates.map((target) => ({ target, ...placeOfTarget(target) })),
    {
      accessible: options.accessible,
      closures: options.closures ?? [],
      ...(options.openAt ? { openAt: options.openAt } : {}),
      ...(options.preferences ? { preferences: options.preferences } : {}),
    },
  );
  return found?.place.target ?? null;
}

export function tripSegments(plan: RoutePlan): readonly TripSegment[] {
  return plan.ok && 'segments' in plan ? (plan as { segments: TripSegment[] }).segments : [];
}

/** Teks setiap langkah dari template venue dalam bahasa tampilan. */
export function stepTexts(
  steps: readonly RouteStep[],
  snapshot: Snapshot,
  language: SnapshotLanguage,
  names: { origin: string; destination: string },
): string[] {
  const context = {
    templates: snapshot.instructionTemplates,
    language,
    floors: snapshot.floors,
    buildings: snapshot.buildings,
    ...names,
  };
  return steps.map((step) => instructionText(step, context));
}

export type RouteFailure = 'closed' | 'hours' | 'accessible' | 'origin' | 'destination' | 'no_path';

/** Jenis pesan gagal; penutupan disebut terpisah karena sifatnya sementara. */
export function routeFailure(plan: Extract<RoutePlan, { ok: false }>): RouteFailure {
  if (plan.reason === 'closed' || plan.blockingClosureIds.length > 0) return 'closed';
  switch (plan.reason) {
    case 'outside_hours':
      return 'hours';
    case 'accessible_blocked':
      return 'accessible';
    case 'origin_invalid':
    case 'origin_unknown':
      return 'origin';
    case 'destination_invalid':
    case 'destination_unknown':
      return 'destination';
    default:
      return 'no_path';
  }
}

/** Sasaran detail dari titik asal, untuk menukar asal dan tujuan; `null` untuk QR atau titik. */
export function targetOfPlace(index: SnapshotIndex, place: RoutePlace): ExploreTarget | null {
  if (place.kind === 'location') return { kind: 'location', id: place.locationId };
  if (place.kind !== 'feature') return null;
  const kind = index.features.get(place.featureId)?.properties.kind;
  if (kind === 'unit') return { kind: 'unit', id: place.featureId };
  return kind === 'facility' ? { kind: 'facility', id: place.featureId } : null;
}

/** Lantai yang dilewati rute, berurutan tanpa pengulangan berturut-turut, untuk chip ringkasan. */
export function routeFloors(steps: readonly RouteStep[]): string[] {
  const floors: string[] = [];
  for (const step of steps) if (floors.at(-1) !== step.floorId) floors.push(step.floorId);
  return floors;
}
