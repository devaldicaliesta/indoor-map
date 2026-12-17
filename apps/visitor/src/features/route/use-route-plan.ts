import type { RoutePlan } from '@indoor/routing';
import { useMemo } from 'react';
import { type ExploreData, useExplore, useExploreStore } from '../search/explore-context';
import type { ExploreState } from '../search/explore-store';

export type RouteRequest = Pick<
  ExploreState,
  | 'origin'
  | 'destination'
  | 'stops'
  | 'accessible'
  | 'closures'
  | 'hoursAt'
  | 'preferences'
  | 'staffRoute'
> & { choosing: boolean };

/**
 * Rute untuk permintaan pengunjung; `null` tanpa asal atau tujuan, saat asal sedang diganti, atau
 * selama graf dimuat. Panel, peta, dan analitik memakai fungsi ini sehingga rute yang dicatat sama
 * dengan yang tampil, dan hitungannya diambil dari cache yang sama.
 */
export function routePlanFor(
  explore: Pick<ExploreData, 'route' | 'staff'>,
  request: RouteRequest,
): RoutePlan | null {
  const { route } = request.staffRoute && explore.staff ? explore.staff : explore;
  const { origin, destination } = request;
  if (!origin || !destination || request.choosing) return null;
  return route(
    origin,
    destination,
    request.accessible,
    request.closures,
    request.stops,
    request.hoursAt,
    request.preferences,
  );
}

/** Rute yang sedang ditampilkan. */
export function useRoutePlan(): RoutePlan | null {
  const { route, staff } = useExplore();
  const staffRoute = useExploreStore((s) => s.staffRoute);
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
      routePlanFor(
        { route, staff },
        {
          staffRoute,
          origin,
          destination,
          accessible,
          choosing,
          closures,
          stops,
          hoursAt,
          preferences,
        },
      ),
    [
      route,
      staff,
      staffRoute,
      origin,
      destination,
      accessible,
      choosing,
      closures,
      stops,
      hoursAt,
      preferences,
    ],
  );
}
