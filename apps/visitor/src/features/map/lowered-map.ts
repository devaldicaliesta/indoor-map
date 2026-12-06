import type { MapInstance } from '@indoor/map-core';
import { useEffect } from 'react';
import { LOWERED_FRACTION, useLoweredLayout } from '../../infopoint/info-point-mode';

/**
 * Peta Info Point saat mode aksesibilitas (potret): `top` = batas atas sepertiga bawah layar,
 * tempat kolom kontrol peta dimulai. Kontainer peta berubah ukuran tanpa jendela ikut berubah,
 * jadi kanvas peta diukur ulang di sini.
 */
export function useLoweredMap(map: MapInstance | null) {
  const lowered = useLoweredLayout();
  useEffect(() => {
    map?.resize();
  }, [map, lowered]);
  return { lowered, top: Math.round(window.innerHeight * (1 - LOWERED_FRACTION)) };
}
