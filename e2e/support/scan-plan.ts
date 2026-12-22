import { fileURLToPath } from 'node:url';
import { TEST_CENTER } from '../fixtures';

/** Denah uji scan: tujuh ruang dan satu koridor, 1800 × 1200 px. */
export const SCAN_PLAN = fileURLToPath(
  new URL('../../services/cad-converter/tests/fixtures/medium.png', import.meta.url),
);
const WIDTH = 1800;
const HEIGHT = 1200;
const PX_PER_M = 40;
const M_PER_DEG = 111_195.08;

/** Koordinat piksel denah yang ditempatkan di tengah gedung uji, utara di atas. */
export function scanPlanPoint(x: number, y: number): [number, number] {
  const mPerDegLng = M_PER_DEG * Math.cos((TEST_CENTER[1] * Math.PI) / 180);
  return [
    TEST_CENTER[0] + (x - WIDTH / 2) / PX_PER_M / mPerDegLng,
    TEST_CENTER[1] - (y - HEIGHT / 2) / PX_PER_M / M_PER_DEG,
  ];
}

/** Empat sudut denah untuk `floorPlans.savePlacement`. */
export const scanPlanCorners = (): [number, number][] => [
  scanPlanPoint(0, 0),
  scanPlanPoint(WIDTH, 0),
  scanPlanPoint(WIDTH, HEIGHT),
  scanPlanPoint(0, HEIGHT),
];
