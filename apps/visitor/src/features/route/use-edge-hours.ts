import { edgesClosedAt } from '@indoor/domain';
import { useEffect } from 'react';
import { useExplore } from '../search/explore-context';

/** Jam buka edge dinilai ulang dua kali per menit; rute hanya dihitung ulang bila hasilnya berubah. */
export const EDGE_HOURS_CHECK_MS = 30_000;

/**
 * Jam buka edge (jalur yang hanya dibuka pada jam tertentu) pada jam dinding venue. Store hanya
 * diperbarui saat himpunan edge yang tutup berubah, sehingga rute yang tampil tidak dihitung ulang
 * setiap menit tanpa alasan. Venue tanpa edge berjam tidak memasang timer sama sekali.
 */
export function useEdgeHours() {
  const { routeSnapshot, store } = useExplore();
  useEffect(() => {
    if (!routeSnapshot) return;
    const edges = routeSnapshot.graph.edges;
    if (!edges.some((edge) => edge.hours)) return;
    const timezone = routeSnapshot.venue.timezone;
    let last: string | null = null;
    const check = () => {
      const now = new Date();
      const closed = edgesClosedAt(edges, now, timezone).join(',');
      if (closed === last) return;
      last = closed;
      store.getState().setHoursAt(now.getTime());
    };
    check();
    const timer = setInterval(check, EDGE_HOURS_CHECK_MS);
    return () => clearInterval(timer);
  }, [routeSnapshot, store]);
}
