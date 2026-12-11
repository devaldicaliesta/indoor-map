// Dipakai juga builder snapshot di Edge Function (Deno): tanpa impor.

/** Pintu masuk pejalan kaki atau titik turun penumpang kendaraan. */
export const ENTRANCE_KINDS = ['entrance', 'dropoff'] as const;
export type EntranceKind = (typeof ENTRANCE_KINDS)[number];

/** Sama dengan constraint `display_settings_entrances_check`. */
export const VENUE_ENTRANCES_MAX = 20;
export const ENTRANCE_NAME_MAX = 80;

export interface VenueEntrance {
  kind: EntranceKind;
  name: string;
  /** WGS84 [lng, lat]. */
  coordinates: [number, number];
}

const isCoordinates = (value: unknown): value is [number, number] =>
  Array.isArray(value) &&
  value.length === 2 &&
  typeof value[0] === 'number' &&
  typeof value[1] === 'number' &&
  value[0] >= -180 &&
  value[0] <= 180 &&
  value[1] >= -90 &&
  value[1] <= 90;

function parseEntrance(value: unknown): VenueEntrance | null {
  if (typeof value !== 'object' || value === null) return null;
  const raw = value as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  if (!(ENTRANCE_KINDS as readonly unknown[]).includes(raw.kind)) return null;
  if (!name || name.length > ENTRANCE_NAME_MAX || !isCoordinates(raw.coordinates)) return null;
  return {
    kind: raw.kind as EntranceKind,
    name,
    coordinates: [raw.coordinates[0], raw.coordinates[1]],
  };
}

/** Daftar yang sah dari nilai tersimpan; entri rusak dibuang, paling banyak 20. */
export function parseEntrances(value: unknown): VenueEntrance[] {
  if (!Array.isArray(value)) return [];
  return value
    .map(parseEntrance)
    .filter((e): e is VenueEntrance => e !== null)
    .slice(0, VENUE_ENTRANCES_MAX);
}

export type EntranceProblem = 'name_required' | 'name_too_long' | 'coordinates' | 'too_many';

/** Masalah per baris isian Admin (indeks sama dengan daftar); daftar kosong = boleh disimpan. */
export function entranceProblems(
  rows: readonly { name: string; coordinates: [number, number] | null }[],
): { index: number; problem: EntranceProblem }[] {
  const problems: { index: number; problem: EntranceProblem }[] = [];
  rows.forEach((row, index) => {
    const name = row.name.trim();
    if (!name) problems.push({ index, problem: 'name_required' });
    else if (name.length > ENTRANCE_NAME_MAX) problems.push({ index, problem: 'name_too_long' });
    if (!row.coordinates || !isCoordinates(row.coordinates)) {
      problems.push({ index, problem: 'coordinates' });
    }
  });
  if (rows.length > VENUE_ENTRANCES_MAX) {
    problems.push({ index: VENUE_ENTRANCES_MAX, problem: 'too_many' });
  }
  return problems;
}

/**
 * Tautan arah Google Maps ke titik itu. Koordinat dibulatkan 6 desimal (±0,1 m) agar tautan
 * pendek dan sama dengan yang biasa disalin dari Google Maps.
 */
export function googleMapsDirectionsUrl([lng, lat]: readonly [number, number]): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat.toFixed(6)}%2C${lng.toFixed(6)}`;
}
