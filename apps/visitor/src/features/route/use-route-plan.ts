import type { RoutePlan } from '@indoor/routing';
import { useMemo } from 'react';
import { useExplore, useExploreStore } from '../search/explore-context';

/** Rute yang sedang ditampilkan; `null` tanpa asal atau tujuan, atau saat asal sedang diganti. */
export function useRoutePlan(): RoutePlan | null {
  const explore = useExplore();
  const staffRoute = useExploreStore((s) => s.staffRoute);
  const { route } = staffRoute && explore.staff ? explore.staff : explore;
  const origin = useExploreStore((s) => s.origin);
  const destination = useExploreStore((s) => s.destination);
  const accessible = useExploreStore((s) => s.accessible);
  const choosing = useExploreStore((s) => s.originMode !== 'off');
  const closures = useExploreStore((s) => s.closures);
  const stops = useExploreStore((s) => s.stops);
  const hoursAt = useExploreStore((s) => s.hoursAt);
  const preferences = useExploreStore((s) => s.preferences);
  return useMemo(
    () =>
      origin && destination && !choosing
        ? route(origin, destination, accessible, closures, stops, hoursAt, preferences)
        : null,
    [route, origin, destination, accessible, choosing, closures, stops, hoursAt, preferences],
  );
}
