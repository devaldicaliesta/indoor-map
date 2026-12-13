import { areaM2 } from './area';
import type { Polygon, Position } from './geometry';
import { labelPoint } from './label-point';
import type { LabelPlacement, LabelSettings } from './label-settings';
import type { Snapshot, SnapshotFeature } from './snapshot';

/**
 * Urutan penempatan label yang bertabrakan: angka kecil ditempatkan lebih dulu, yang kalah
 * disembunyikan pada tingkat zoom itu (pilihan pengunjung > fasilitas keselamatan > label
 * berprioritas tinggi > lokasi > fasilitas lain > label berprioritas rendah).
 */
export const LABEL_PRIORITY = {
  selected: 0,
  safety: 1,
  high: 1.5,
  location: 2,
  facility: 3,
  low: 4,
} as const;

/** Pengaturan label fitur yang ikut ke peta; zoom kosong = tanpa batas. */
interface LabelDisplay {
  placement?: LabelPlacement;
  minZoom?: number;
  maxZoom?: number;
}

export type MapLabel = LabelDisplay &
  (
    | {
        kind: 'location';
        /** Id lokasi; satu label per lokasi per lantai. */
        id: string;
        floorId: string;
        name: string;
        /** Kategori pertama lokasi: ikon dan warna penanda POI; `null` = tanpa ikon. */
        categoryId: string | null;
        position: Position;
        priority: number;
      }
    | {
        kind: 'facility';
        /** Id fitur fasilitas. */
        id: string;
        floorId: string;
        facilityTypeId: string;
        position: Position;
        priority: number;
      }
  );

/**
 * Pilihan pengunjung selalu menang dan fasilitas keselamatan tidak bisa diturunkan; selain
 * itu prioritas tinggi/rendah dari Editor menggantikan prioritas jenisnya.
 */
function labelPriority(base: number, settings: LabelSettings | undefined, selected: boolean) {
  if (selected) return LABEL_PRIORITY.selected;
  if (base === LABEL_PRIORITY.safety || !settings?.priority) return base;
  return LABEL_PRIORITY[settings.priority];
}

function labelDisplay(settings: LabelSettings | undefined): LabelDisplay {
  const display: LabelDisplay = {};
  if (settings?.placement) display.placement = settings.placement;
  if (settings?.minZoom !== undefined) display.minZoom = settings.minZoom;
  if (settings?.maxZoom !== undefined) display.maxZoom = settings.maxZoom;
  return display;
}

/** Poligon terbesar dari unit; label diletakkan di dalamnya. */
function largestPolygon(feature: SnapshotFeature): Polygon | null {
  const { geometry } = feature;
  if (geometry.type === 'Polygon') return geometry;
  if (geometry.type !== 'MultiPolygon') return null;
  let best: Polygon | null = null;
  let bestArea = -1;
  for (const coordinates of geometry.coordinates) {
    const polygon: Polygon = { type: 'Polygon', coordinates };
    const area = areaM2(polygon);
    if (area > bestArea) {
      best = polygon;
      bestArea = area;
    }
  }
  return best;
}

/**
 * Label lokasi dan ikon fasilitas untuk lantai yang digambar. Lokasi yang menempati beberapa
 * unit di satu lantai diberi satu label di unit utamanya, atau unit terbesar di lantai itu.
 * `selectedIds` (id lokasi atau id fitur fasilitas yang sedang dipilih pengunjung) ditempatkan
 * lebih dulu daripada label lain.
 */
export function mapLabels(
  snapshot: Pick<Snapshot, 'features' | 'locations' | 'facilityTypes'>,
  floorIds: readonly string[],
  selectedIds: readonly string[] | ReadonlySet<string> = [],
): MapLabel[] {
  const visible = new Set(floorIds);
  const selected = new Set(selectedIds);
  const units = new Map<string, SnapshotFeature>();
  const labels: MapLabel[] = [];
  const safety = new Set(snapshot.facilityTypes.filter((t) => t.isSafety).map((t) => t.id));

  for (const feature of snapshot.features.features) {
    const { kind, floorId, facilityTypeId } = feature.properties;
    if (!visible.has(floorId)) continue;
    if (kind === 'unit') units.set(feature.id, feature);
    else if (kind === 'facility' && facilityTypeId && feature.geometry.type === 'Point') {
      const { label } = feature.properties;
      labels.push({
        kind: 'facility',
        id: feature.id,
        floorId,
        facilityTypeId,
        position: feature.geometry.coordinates,
        priority: labelPriority(
          safety.has(facilityTypeId) ? LABEL_PRIORITY.safety : LABEL_PRIORITY.facility,
          label,
          selected.has(feature.id),
        ),
        ...labelDisplay(label),
      });
    }
  }

  for (const location of snapshot.locations) {
    const byFloor = new Map<string, SnapshotFeature[]>();
    for (const unitId of location.unitIds) {
      const unit = units.get(unitId);
      if (!unit) continue;
      const onFloor = byFloor.get(unit.properties.floorId) ?? [];
      onFloor.push(unit);
      byFloor.set(unit.properties.floorId, onFloor);
    }
    for (const [floorId, floorUnits] of byFloor) {
      const unit =
        floorUnits.find((u) => u.id === location.primaryUnitId) ??
        [...floorUnits].sort((a, b) => areaM2(b.geometry) - areaM2(a.geometry))[0];
      const polygon = unit ? largestPolygon(unit) : null;
      if (!polygon) continue;
      labels.push({
        kind: 'location',
        id: location.id,
        floorId,
        name: location.name,
        categoryId: location.categoryIds[0] ?? null,
        position: labelPoint(polygon.coordinates),
        priority: labelPriority(
          LABEL_PRIORITY.location,
          unit?.properties.label,
          selected.has(location.id),
        ),
        ...labelDisplay(unit?.properties.label),
      });
    }
  }
  return labels;
}
