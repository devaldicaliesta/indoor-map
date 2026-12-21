import type { FeatureCollection } from 'geojson';
import type { GeoJSONSource, LayerSpecification, Map as MapLibreMap } from 'maplibre-gl';
import type { LngLat } from '../georef';
import { FLOOR_SOURCE_ID } from '../style';

/** Penanda lokasi unggulan; `label` adalah teks Iklan/Sponsor yang wajib tampil. */
export interface FeaturedMark {
  id: string;
  position: LngLat;
  label: string;
}

export const FEATURED_SOURCE_ID = 'featured-locations';
export const FEATURED_LAYER_IDS = { ring: 'featured-ring', label: 'featured-label' } as const;

// Token --signal dan --ink (05-desain-ui.md): sorotan, bukan warna rute atau penutupan.
const RING_COLOR = '#FFC20E';
const TEXT_COLOR = '#111418';
const HALO_COLOR = '#ffffff';

export function featuredCollection(marks: readonly FeaturedMark[]): FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: marks.map((mark) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [...mark.position] },
      properties: { id: mark.id, label: mark.label },
    })),
  };
}

function featuredLayers(fontName: string): LayerSpecification[] {
  return [
    {
      id: FEATURED_LAYER_IDS.ring,
      type: 'circle',
      source: FEATURED_SOURCE_ID,
      paint: {
        'circle-radius': 18,
        'circle-opacity': 0,
        'circle-stroke-color': RING_COLOR,
        'circle-stroke-width': 3,
      },
    },
    {
      id: FEATURED_LAYER_IDS.label,
      type: 'symbol',
      source: FEATURED_SOURCE_ID,
      layout: {
        'text-field': ['get', 'label'],
        'text-font': [fontName],
        'text-size': 11,
        'text-anchor': 'bottom',
        'text-offset': [0, -1.9],
        // Label iklan tidak boleh kalah tabrakan dari label lain: cincin tanpa label tidak boleh.
        'text-allow-overlap': true,
        'text-ignore-placement': true,
      },
      paint: { 'text-color': TEXT_COLOR, 'text-halo-color': HALO_COLOR, 'text-halo-width': 1.5 },
    },
  ];
}

/** `fontName` = font label peta yang sudah terdaftar di style (`labelFont` saat `createMap`). */
export function setFeaturedMarks(
  map: MapLibreMap,
  marks: readonly FeaturedMark[],
  fontName: string,
): void {
  if (!map.getSource(FLOOR_SOURCE_ID)) return;
  if (!map.getSource(FEATURED_SOURCE_ID)) {
    map.addSource(FEATURED_SOURCE_ID, { type: 'geojson', data: featuredCollection(marks) });
    for (const layer of featuredLayers(fontName)) map.addLayer(layer);
  }
  map.getSource<GeoJSONSource>(FEATURED_SOURCE_ID)?.setData(featuredCollection(marks));
}
