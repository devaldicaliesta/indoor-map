// Dipakai juga builder snapshot di Edge Function (Deno): tanpa impor.

/**
 * Lantai bertumpuk di mode 3D: lantai aktif tetap di permukaan (rute dan label tetap pas), lantai
 * di atasnya digambar tembus pandang dengan jarak antarlantai.
 */
export interface FloorStack {
  enabled: boolean;
  /** Jarak antara puncak satu lantai dan dasar lantai di atasnya (m). */
  gapM: number;
  /** Kepekatan lantai non-aktif, 0,1 (hampir tembus) sampai 0,9. */
  opacity: number;
}

export const FLOOR_STACK_GAP_MAX_M = 20;
export const FLOOR_STACK_OPACITY_MIN = 0.1;
export const FLOOR_STACK_OPACITY_MAX = 0.9;
export const DEFAULT_FLOOR_STACK: FloorStack = { enabled: false, gapM: 2, opacity: 0.25 };

const inRange = (value: unknown, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;

/** Pengaturan tersimpan yang sah; nilai rusak diganti bawaan per isian. */
export function parseFloorStack(value: unknown): FloorStack {
  const raw = typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {};
  return {
    enabled: raw.enabled === true,
    gapM: inRange(raw.gapM, 0, FLOOR_STACK_GAP_MAX_M) ? raw.gapM : DEFAULT_FLOOR_STACK.gapM,
    opacity: inRange(raw.opacity, FLOOR_STACK_OPACITY_MIN, FLOOR_STACK_OPACITY_MAX)
      ? raw.opacity
      : DEFAULT_FLOOR_STACK.opacity,
  };
}

export interface StackFloor {
  id: string;
  buildingId: string | null;
  level: number;
  heightM: number;
}

/**
 * Lantai di atas lantai aktif dalam gedung yang sama, dari bawah ke atas, dengan ketinggian
 * dasarnya (m) di atas lantai aktif: tinggi lantai-lantai di bawahnya ditambah jaraknya.
 */
export function stackedFloors(
  floors: readonly StackFloor[],
  activeFloorId: string,
  gapM: number,
): { floorId: string; base: number }[] {
  const active = floors.find((f) => f.id === activeFloorId);
  if (!active?.buildingId) return [];
  const above = floors
    .filter((f) => f.buildingId === active.buildingId && f.level > active.level)
    .sort((a, b) => a.level - b.level);
  let base = active.heightM + gapM;
  return above.map((f) => {
    const floor = { floorId: f.id, base };
    base += f.heightM + gapM;
    return floor;
  });
}
