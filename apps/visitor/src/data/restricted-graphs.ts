import type { RestrictedGraph, Snapshot, VenueId } from '@indoor/domain';
import { useQuery } from '@tanstack/react-query';
import { data } from './client';

const NONE: readonly RestrictedGraph[] = [];

/**
 * Jalur terbatas kelompok-kelompok pengguna yang login, untuk versi snapshot ini. Tanpa login
 * kosong tanpa permintaan jaringan; masuk dan keluar membatalkan query sehingga dimuat ulang.
 * Info Point tidak pernah memuatnya (rute di sana selalu publik).
 */
export function useRestrictedGraphs(
  snapshot: Snapshot,
  enabled: boolean,
): readonly RestrictedGraph[] {
  const venueId = snapshot.venue.id as VenueId;
  const graphs = useQuery({
    queryKey: ['restricted-graphs', venueId, snapshot.version],
    queryFn: () => data.accessGroups.restrictedGraphs(venueId, snapshot.version),
    enabled,
    staleTime: Number.POSITIVE_INFINITY,
  });
  return enabled ? (graphs.data ?? NONE) : NONE;
}
