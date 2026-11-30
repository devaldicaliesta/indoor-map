import type { Map as MapLibreMap } from 'maplibre-gl';
import type { LngLat } from '../georef';
import { HATCH_PIXEL_RATIO, type PixelImage } from './graph-hatch';

export const ARROW_IMAGE_ID = 'nav-graph-one-way-arrow';
/** Lebar mata panah dalam px layar. */
export const ARROW_SIZE = 14;

/** Tinta editor (#111418) dan tepi putih agar terbaca di atas denah gelap maupun terang. */
const INK = [0x11, 0x14, 0x18] as const;
const WHITE = [0xff, 0xff, 0xff] as const;

/** Jarak bertanda titik ke garis a→b; negatif di sisi dalam segitiga searah jarum jam. */
function side(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const length = Math.hypot(bx - ax, by - ay);
  return ((bx - ax) * (py - ay) - (by - ay) * (px - ax)) / length;
}

/**
 * Mata panah menghadap ke atas (utara) untuk edge satu arah; layer memutarnya sesuai arah edge.
 * Isi tinta, tepi putih 1,5 px, tepi luar dihaluskan satu piksel.
 */
export function arrowHead(size = ARROW_SIZE): PixelImage {
  const n = size * HATCH_PIXEL_RATIO;
  const border = 1.5 * HATCH_PIXEL_RATIO;
  // Segitiga searah jarum jam: puncak atas, kanan bawah, kiri bawah.
  const corners: [number, number][] = [
    [n / 2, 1],
    [n - 1, n - 1],
    [1, n - 1],
  ];
  const data = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      // Jarak ke dalam dari tepi terdekat (positif = di dalam segitiga).
      let inside = Number.POSITIVE_INFINITY;
      for (let k = 0; k < 3; k++) {
        const [ax, ay] = corners[k] as [number, number];
        const [bx, by] = corners[(k + 1) % 3] as [number, number];
        inside = Math.min(inside, side(px, py, ax, ay, bx, by));
      }
      const coverage = Math.min(1, Math.max(0, inside + 0.5));
      if (coverage === 0) continue;
      const rgb = inside < border ? WHITE : INK;
      const i = (y * n + x) * 4;
      data[i] = rgb[0];
      data[i + 1] = rgb[1];
      data[i + 2] = rgb[2];
      data[i + 3] = Math.round(255 * coverage);
    }
  }
  return { width: n, height: n, data };
}

export function ensureArrowImage(map: MapLibreMap): void {
  if (!map.hasImage(ARROW_IMAGE_ID)) {
    map.addImage(ARROW_IMAGE_ID, arrowHead(), { pixelRatio: HATCH_PIXEL_RATIO });
  }
}

/** Titik tengah dan arah (derajat searah jarum jam dari utara) ruas `from → to`. */
export function midpointBearing(from: LngLat, to: LngLat): { at: LngLat; bearing: number } {
  const cos = Math.cos(((from[1] + to[1]) / 2) * (Math.PI / 180));
  const dx = (to[0] - from[0]) * cos;
  const dy = to[1] - from[1];
  const bearing = ((Math.atan2(dx, dy) * 180) / Math.PI + 360) % 360;
  return { at: [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2], bearing };
}
