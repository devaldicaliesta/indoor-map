import type { AnalyticsRouteEdges } from '@indoor/domain';

export interface RouteRecorderOptions<E extends object> {
  send(event: E | (E & AnalyticsRouteEdges)): void;
  /** Graf jalur masih dimuat, jadi ruas rute belum bisa dihitung. */
  loading(): boolean;
  /** Ruas rute permintaan `seq`; `null` bila permintaan itu sudah diganti atau rutenya gagal. */
  edges(seq: number): AnalyticsRouteEdges | null;
}

/**
 * Event `route` sekali per permintaan rute (`routeSeq`), bukan per hitungan ulang karena penutupan
 * atau jam buka. Ruas ikut bila graf jalur sudah siap; permintaan selagi graf dimuat menunggu graf,
 * dan dicatat tanpa ruas bila pengunjung keburu meminta rute lain atau keluar.
 */
export function createRouteRecorder<E extends object>(options: RouteRecorderOptions<E>) {
  let waiting: { seq: number; event: E } | null = null;
  const record = (seq: number, event: E) => {
    const edges = options.edges(seq);
    options.send(edges ? { ...event, ...edges } : event);
  };
  const close = () => {
    if (waiting) options.send(waiting.event);
    waiting = null;
  };
  return {
    /** `event` `null`: permintaan tanpa tujuan, hanya menutup permintaan yang menunggu. */
    request(seq: number, event: E | null) {
      close();
      if (!event) return;
      if (options.loading()) waiting = { seq, event };
      else record(seq, event);
    },
    graphChanged() {
      if (!waiting || options.loading()) return;
      const { seq, event } = waiting;
      waiting = null;
      record(seq, event);
    },
    close,
  };
}
