import type { PlacementEventKind } from '@indoor/domain';

export interface PlacementEvent {
  kind: PlacementEventKind;
  placementId: string;
}

export const PLACEMENT_VIEWS_KEY = 'panduarah.analytics.placementViews';

/**
 * Tayang dihitung sekali per iklan per sesi tab (sessionStorage), sehingga render ulang,
 * pergantian giliran, dan muat ulang data tidak menambah angka. Klik dihitung per ketukan.
 */
export function createPlacementTracker(storage: () => Storage) {
  let sink: ((event: PlacementEvent) => void) | null = null;
  // Tayang yang terjadi sebelum konfigurasi analitik termuat; dikirim begitu analitik aktif.
  const pending = new Set<string>();
  // Cadangan bila sessionStorage diblokir: tetap sekali per iklan selama halaman terbuka.
  let memory = new Set<string>();

  function seen(): Set<string> {
    try {
      const stored: unknown = JSON.parse(storage().getItem(PLACEMENT_VIEWS_KEY) ?? '[]');
      return new Set(Array.isArray(stored) ? stored.filter((id) => typeof id === 'string') : []);
    } catch {
      return memory;
    }
  }

  function remember(ids: Set<string>) {
    memory = ids;
    try {
      storage().setItem(PLACEMENT_VIEWS_KEY, JSON.stringify([...ids]));
    } catch {
      return;
    }
  }

  function deliver(send: (event: PlacementEvent) => void, placementId: string) {
    const ids = seen();
    if (ids.has(placementId)) return;
    send({ kind: 'placement_view', placementId });
    remember(ids.add(placementId));
  }

  return {
    /** `null` saat analitik mati atau pengunjung menolak. */
    setSink(next: ((event: PlacementEvent) => void) | null) {
      sink = next;
      if (!next) return;
      for (const placementId of pending) deliver(next, placementId);
      pending.clear();
    },
    viewed(placementId: string) {
      if (sink) deliver(sink, placementId);
      else pending.add(placementId);
    },
    clicked(placementId: string) {
      sink?.({ kind: 'placement_click', placementId });
    },
    /** Info Point: tiap masa idle adalah penonton baru, bukan sesi tab yang terbuka berhari-hari. */
    resetViews() {
      remember(new Set());
    },
    /** Pilihan privasi berubah: tayang yang menunggu tidak terkirim belakangan. */
    dropPending() {
      pending.clear();
    },
  };
}
