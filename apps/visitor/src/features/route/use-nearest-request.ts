import { exitFacilities, facilityMembers, type Snapshot, type SnapshotIndex } from '@indoor/domain';
import { useEffect } from 'react';
import { useExplore, useExploreStore } from '../search/explore-context';
import type { NearestList } from '../search/explore-store';

/** Kandidat rute terdekat: anggota jenis fasilitas, atau pintu keluar darurat. */
function candidatesFor(snapshot: Snapshot, index: SnapshotIndex, list: NearestList) {
  const facilities =
    list.kind === 'safety'
      ? exitFacilities(snapshot, index)
      : facilityMembers(snapshot, index, list.id);
  return facilities.map((facility) => ({ kind: 'facility' as const, id: facility.id }));
}

export function useNearestRequest() {
  const explore = useExplore();
  const { snapshot, index, store } = explore;
  const staffRoute = useExploreStore((s) => s.staffRoute);
  const { nearest } = staffRoute && explore.staff ? explore.staff : explore;
  const nearestFor = useExploreStore((s) => s.nearestFor);
  const origin = useExploreStore((s) => s.origin);
  const choosing = useExploreStore((s) => s.originMode !== 'off');
  const accessible = useExploreStore((s) => s.accessible);
  const closures = useExploreStore((s) => s.closures);
  const hoursAt = useExploreStore((s) => s.hoursAt);
  const preferences = useExploreStore((s) => s.preferences);

  useEffect(() => {
    if (!nearestFor || !origin || choosing) return;
    const candidates = candidatesFor(snapshot, index, nearestFor);
    const found = nearest(origin, candidates, accessible, closures, hoursAt, preferences);
    if (found === undefined) return;
    store.getState().resolveNearest(found);
  }, [
    nearestFor,
    origin,
    choosing,
    accessible,
    closures,
    hoursAt,
    preferences,
    snapshot,
    index,
    store,
    nearest,
  ]);
}
