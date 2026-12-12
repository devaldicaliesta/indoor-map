import type { Snapshot } from '@indoor/domain';
import { useLayoutEffect } from 'react';
import { applyVenueLabels } from '../../i18n';

/**
 * Istilah venue (mis. "Ruang & Layanan") selama venue terbuka; dipasang sebelum layar tergambar
 * agar istilah bawaan tidak sempat tampil, dan dilepas saat keluar.
 */
export function useVenueLabels(snapshot: Snapshot) {
  const labels = snapshot.venue.labels;
  useLayoutEffect(() => {
    applyVenueLabels(labels);
    return () => applyVenueLabels(undefined);
  }, [labels]);
}
