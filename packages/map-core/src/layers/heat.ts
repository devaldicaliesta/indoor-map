import type { Feature, FeatureCollection } from 'geojson';
import type {
  ExpressionSpecification,
  GeoJSONSource,
  LayerSpecification,
  Map as MapLibreMap,
} from 'maplibre-gl';
import type { LngLat } from '../georef';
import { FLOOR_SOURCE_ID } from '../style';
import { ROUTE_COLOR } from './route';

/** Ruas jalur atau tempat dengan hitungan; `intensity` 0–1 menentukan warna dan ukuran. */
export interface HeatMark {
  /** Dikembalikan apa adanya di `properties.key` untuk keterangan saat kursor di atasnya. */
  key: string;
  count: number;
  intensity: number;
}

export interface HeatMarks {
  paths: readonly (HeatMark & { coordinates: readonly LngLat[] })[];
  spots: readonly (HeatMark & { position: LngLat })[];
}

export const HEAT_SOURCE_ID = 'crowd-heat';
export const HEAT_LAYER_IDS = {
  path: 'crowd-heat-path',
  spot: 'crowd-heat-spot',
} as const;

/**
 * Satu rona --route dari terang ke gelap: color-mix(--route 40%, --surface), --route,
 * color-mix(--route 60%, --ink). Warna status tidak dipakai karena keramaian bukan peringatan.
 */
export const HEAT_RAMP = ['#a1c1ff', ROUTE_COLOR, '#1343a3'] as const;

const ramp = (): ExpressionSpecification => [
  'interpolate',
  ['linear'],
  ['get', 'intensity'],
  0,
  HEAT_RAMP[0],
  0.5,
  HEAT_RAMP[1],
  1,
  HEAT_RAMP[2],
];

const scaled = (min: number, max: number): ExpressionSpecification => [
  'interpolate',
  ['linear'],
  ['get', 'intensity'],
  0,
  min,
  1,
  max,
];

export function heatCollection(marks: HeatMarks): FeatureCollection {
  const properties = ({ key, count, intensity }: HeatMark) => ({ key, count, intensity });
  const features: Feature[] = [
    ...marks.paths
      .filter((path) => path.coordinates.length > 1)
      .map(
        (path): Feature => ({
          type: 'Feature',
          geometry: { type: 'LineString', coordinates: [...path.coordinates] },
          properties: properties(path),
        }),
      ),
    ...marks.spots.map(
      (spot): Feature => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: spot.position },
        properties: properties(spot),
      }),
    ),
  ];
  return { type: 'FeatureCollection', features };
}

export function heatLayers(): LayerSpecification[] {
  return [
    {
      id: HEAT_LAYER_IDS.path,
      type: 'line',
      source: HEAT_SOURCE_ID,
      filter: ['==', ['geometry-type'], 'LineString'],
      // Ruas terpadat digambar paling atas agar tidak tertutup ruas sepi di persimpangan.
      layout: { 'line-cap': 'round', 'line-join': 'round', 'line-sort-key': ['get', 'intensity'] },
      paint: { 'line-color': ramp(), 'line-width': scaled(2, 9), 'line-opacity': 0.9 },
    },
    {
      id: HEAT_LAYER_IDS.spot,
      type: 'circle',
      source: HEAT_SOURCE_ID,
      filter: ['==', ['geometry-type'], 'Point'],
      // Lingkaran kecil di atas yang besar supaya tempat berdekatan tetap terlihat semua.
      layout: { 'circle-sort-key': ['-', 1, ['get', 'intensity']] },
      paint: {
        'circle-radius': scaled(6, 22),
        'circle-color': ramp(),
        'circle-opacity': 0.85,
        'circle-stroke-color': '#ffffff',
        'circle-stroke-width': 2,
      },
    },
  ];
}

/** Peta panas di atas fitur lantai; panggil ulang setiap lantai atau data berganti. */
export function setHeatMarks(map: MapLibreMap, marks: HeatMarks): void {
  if (!map.getSource(FLOOR_SOURCE_ID)) return;
  if (!map.getSource(HEAT_SOURCE_ID)) {
    map.addSource(HEAT_SOURCE_ID, { type: 'geojson', data: heatCollection(marks) });
    for (const layer of heatLayers()) map.addLayer(layer);
    return;
  }
  map.getSource<GeoJSONSource>(HEAT_SOURCE_ID)?.setData(heatCollection(marks));
}
