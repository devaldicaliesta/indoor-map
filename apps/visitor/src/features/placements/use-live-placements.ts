import { livePlacements, type PlacementKind, type Snapshot, type VenueId } from '@indoor/domain';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { data } from '../../data/client';
import { EVENT_REFRESH_MS, EVENT_TICK_MS } from '../events/use-live-events';
import { useNow } from '../events/use-now';
import { useExplore, useExploreStore } from '../search/explore-context';

// Giliran rotasi per kunjungan: tetap selama halaman terbuka agar iklan tidak berganti di depan
// pengunjung, tetapi berbeda antar kunjungan sehingga iklan berprioritas sama tayang bergantian.
const VISIT_TURN = Math.floor(Math.random() * 1_000_000);

export const placementsQuery = (venueId: VenueId) => ({
  queryKey: ['placements', venueId] as const,
  queryFn: () => data.placements.listLive(venueId, new Date()),
  staleTime: 30_000,
});

/**
 * Dibaca langsung tiap menit seperti event, setelah peta tampil agar muat awal tidak melambat.
 * Komponen sendiri (bukan hook di penjelajah) karena jamnya berdetak tiap 30 detik: hanya
 * komponen ini yang dirender ulang, dan iklan yang berakhir hilang tanpa publish atau muat ulang.
 */
export function PlacementsSync({ snapshot }: { snapshot: Snapshot }) {
  const { store } = useExplore();
  const mapReady = useExploreStore((s) => s.mapReady);
  const placements = useQuery({
    ...placementsQuery(snapshot.venue.id as VenueId),
    enabled: mapReady,
    refetchInterval: EVENT_REFRESH_MS,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
  }).data;
  const now = useNow(EVENT_TICK_MS);
  const live = useMemo(
    () => (placements ? livePlacements(placements, new Date(now), VISIT_TURN) : null),
    [placements, now],
  );
  useEffect(() => {
    if (live) store.getState().setPlacements(live);
  }, [live, store]);
  return null;
}

/** Teks label wajib; kunci ditulis utuh agar terbaca uji terjemahan. */
export function usePlacementLabel() {
  const { t } = useTranslation();
  return (kind: PlacementKind) =>
    kind === 'sponsor' ? t('placements.sponsor') : t('placements.ad');
}
