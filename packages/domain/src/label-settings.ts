// Dipakai juga builder snapshot di Edge Function (Deno): tanpa impor.

/** Letak nama terhadap titik label (atau ikon kategorinya); tanpa nilai = otomatis. */
export const LABEL_PLACEMENTS = ['center', 'above', 'below', 'left', 'right'] as const;
export type LabelPlacement = (typeof LABEL_PLACEMENTS)[number];

/** Prioritas label saat bertabrakan; tanpa nilai = normal menurut jenisnya. */
export const LABEL_PRIORITY_LEVELS = ['high', 'low'] as const;
export type LabelPriorityLevel = (typeof LABEL_PRIORITY_LEVELS)[number];

/** Rentang zoom yang boleh dipilih, sama dengan rentang zoom peta Visitor di dalam gedung. */
export const LABEL_ZOOM_MIN = 14;
export const LABEL_ZOOM_MAX = 22;

/** Pengaturan label per fitur, disimpan di `features.props.label`. */
export interface LabelSettings {
  placement?: LabelPlacement;
  priority?: LabelPriorityLevel;
  /** Label tampil mulai zoom ini (inklusif). */
  minZoom?: number;
  /** Label hilang mulai zoom ini. */
  maxZoom?: number;
}

/** Hanya unit (nama lokasi) dan fasilitas (ikon) yang punya label di peta Visitor. */
export function canHaveLabel(kind: string): boolean {
  return kind === 'unit' || kind === 'facility';
}

const isZoom = (value: unknown): value is number =>
  typeof value === 'number' &&
  Number.isInteger(value) &&
  value >= LABEL_ZOOM_MIN &&
  value <= LABEL_ZOOM_MAX;

export type LabelSettingsProblem = 'zoom_range';

/** Masalah isian pengaturan label; `null` bila boleh disimpan. */
export function labelSettingsProblem(settings: LabelSettings): LabelSettingsProblem | null {
  const { minZoom, maxZoom } = settings;
  if (minZoom !== undefined && maxZoom !== undefined && minZoom >= maxZoom) return 'zoom_range';
  return null;
}

/**
 * Pengaturan label yang sah dari nilai tersimpan; nilai tak dikenal dibuang dan pengaturan
 * kosong menjadi `undefined`, agar data lama atau rusak tetap aman dibaca.
 */
export function labelSettings(value: unknown): LabelSettings | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const raw = value as Record<string, unknown>;
  const result: LabelSettings = {};
  if ((LABEL_PLACEMENTS as readonly unknown[]).includes(raw.placement)) {
    result.placement = raw.placement as LabelPlacement;
  }
  if ((LABEL_PRIORITY_LEVELS as readonly unknown[]).includes(raw.priority)) {
    result.priority = raw.priority as LabelPriorityLevel;
  }
  if (isZoom(raw.minZoom)) result.minZoom = raw.minZoom;
  if (isZoom(raw.maxZoom)) result.maxZoom = raw.maxZoom;
  if (labelSettingsProblem(result)) {
    delete result.minZoom;
    delete result.maxZoom;
  }
  return Object.keys(result).length > 0 ? result : undefined;
}
