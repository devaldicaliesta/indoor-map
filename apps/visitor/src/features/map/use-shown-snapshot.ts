import { hiddenFeatureKey, type Snapshot } from '@indoor/domain';
import { useMemo } from 'react';
import { useNow } from '../events/use-live-events';

// Jadwal fitur temporer berpresisi menit; jam diperiksa sesering itu.
const TEMPORARY_TICK_MS = 60_000;

export function withoutFeatures(snapshot: Snapshot, hiddenKey: string): Snapshot {
  if (!hiddenKey) return snapshot;
  const hidden = new Set(hiddenKey.split(' '));
  return {
    ...snapshot,
    features: {
      ...snapshot.features,
      features: snapshot.features.features.filter((f) => !hidden.has(String(f.id))),
    },
  };
}

/**
 * Snapshot tanpa fitur temporer yang sedang di luar jadwalnya, tanpa publish ulang. Objek baru
 * hanya dibuat saat ada jadwal yang lewat, agar peta tidak digambar ulang setiap detak jam.
 */
export function useShownSnapshot(snapshot: Snapshot): Snapshot {
  const now = useNow(TEMPORARY_TICK_MS);
  const hiddenKey = hiddenFeatureKey(snapshot.features.features, now);
  return useMemo(() => withoutFeatures(snapshot, hiddenKey), [snapshot, hiddenKey]);
}
