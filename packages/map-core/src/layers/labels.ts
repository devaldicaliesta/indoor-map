import type { LabelPlacement, MapLabel } from '@indoor/domain';
import type { FeatureCollection, Point } from 'geojson';
import type {
  ExpressionSpecification,
  FontFacesSpecification,
  GeoJSONSource,
  Map as MapLibreMap,
  SymbolLayerSpecification,
} from 'maplibre-gl';
import { categoryIconTypeId, facilityIconId } from '../sprites';

export const LABEL_SOURCE_ID = 'labels';
export const LABEL_LAYER_ID = 'labels';

/**
 * Font label peta (05-desain-ui.md: Atkinson Hyperlegible dengan halo putih). Berkasnya
 * di-host sendiri dan digambar langsung oleh MapLibre lewat `font-faces`, jadi tidak perlu
 * server glyph.
 */
export interface LabelFont {
  /** Nama di `text-font` dan kunci `font-faces`. */
  name: string;
  faces: { url: string; unicodeRange?: string[] }[];
}

// Warna token --ink dan --surface; label harus terbaca di atas warna unit mana pun.
const TEXT_COLOR = '#111418';
const HALO_COLOR = '#ffffff';

const kind: ExpressionSpecification = ['get', 'kind'];

// Zoom label di luar rentang ini berarti tanpa batas.
const ZOOM_FLOOR = 0;
const ZOOM_CEILING = 24;

type TextAnchor = 'center' | 'top' | 'bottom' | 'left' | 'right';
const PLACEMENT: Record<Exclude<LabelPlacement, 'center'>, TextAnchor> = {
  below: 'top',
  above: 'bottom',
  left: 'right',
  right: 'left',
};

/**
 * Jangkar dan jarak teks dari titik label (em, searah jangkar). Lokasi berikon: nama di bawah ikon kategorinya kecuali diatur
 * lain, berjarak dari ikon; tanpa ikon: nama di tengah unit, digeser sedikit bila diatur.
 */
export function textPlacement(
  placement: LabelPlacement | undefined,
  hasIcon: boolean,
): { anchor: TextAnchor; offset: number } {
  const side = placement ?? (hasIcon ? 'below' : 'center');
  // Ikon dan teks satu kotak tabrakan: "tengah" di atas ikon akan menutupinya.
  if (side === 'center')
    return hasIcon ? textPlacement('below', true) : { anchor: 'center', offset: 0 };
  return { anchor: PLACEMENT[side], offset: hasIcon ? 0.9 : 0.3 };
}

export function labelFontFaces(font: LabelFont): FontFacesSpecification {
  return {
    [font.name]: font.faces.map((face) =>
      face.unicodeRange ? { url: face.url, 'unicode-range': face.unicodeRange } : { url: face.url },
    ),
  };
}

/**
 * Satu layer untuk nama lokasi dan ikon fasilitas agar tabrakan keduanya diselesaikan
 * bersama: `symbol-sort-key` = prioritas label, yang kalah disembunyikan pada zoom itu.
 */
export function labelLayer(font: LabelFont): SymbolLayerSpecification {
  return {
    id: LABEL_LAYER_ID,
    type: 'symbol',
    source: LABEL_SOURCE_ID,
    // Rentang zoom per label; MapLibre menilai zoom di filter pada zoom bulat.
    filter: ['all', ['>=', ['zoom'], ['get', 'minZoom']], ['<', ['zoom'], ['get', 'maxZoom']]],
    layout: {
      'symbol-sort-key': ['get', 'priority'],
      'icon-image': ['get', 'icon'],
      'icon-size': ['interpolate', ['linear'], ['zoom'], 15, 0.5, 18, 1],
      'icon-padding': 2,
      'text-field': ['case', ['==', kind, 'location'], ['get', 'name'], ''],
      'text-anchor': ['get', 'textAnchor'],
      // Properti fitur GeoJSON berupa larik diubah MapLibre menjadi teks, jadi geser teks
      // memakai satu angka yang arahnya mengikuti jangkar.
      'text-radial-offset': ['get', 'textOffset'],
      'text-font': [font.name],
      'text-size': ['interpolate', ['linear'], ['zoom'], 17, 12, 20, 14],
      'text-max-width': 8,
      'text-padding': 4,
      'icon-allow-overlap': false,
      'text-allow-overlap': false,
    },
    paint: {
      'text-color': TEXT_COLOR,
      'text-halo-color': HALO_COLOR,
      'text-halo-width': 1.5,
    },
  };
}

function labelProperties(label: MapLabel) {
  const common = {
    kind: label.kind,
    id: label.id,
    priority: label.priority,
    minZoom: label.minZoom ?? ZOOM_FLOOR,
    maxZoom: label.maxZoom ?? ZOOM_CEILING,
  };
  if (label.kind === 'facility') {
    return {
      ...common,
      icon: facilityIconId(label.facilityTypeId),
      textAnchor: 'center',
      textOffset: 0,
    };
  }
  const { anchor, offset } = textPlacement(label.placement, label.categoryId !== null);
  return {
    ...common,
    name: label.name,
    icon: label.categoryId ? facilityIconId(categoryIconTypeId(label.categoryId)) : '',
    textAnchor: anchor,
    textOffset: offset,
  };
}

export function labelCollection(labels: readonly MapLabel[]): FeatureCollection<Point> {
  return {
    type: 'FeatureCollection',
    features: labels.map((label) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [...label.position] },
      properties: labelProperties(label),
    })),
  };
}

/** Mengganti label yang tampil; peta harus dibuat dengan `labelFont`. */
export function setLabels(map: MapLibreMap, labels: readonly MapLabel[]): void {
  map.getSource<GeoJSONSource>(LABEL_SOURCE_ID)?.setData(labelCollection(labels));
}

/** Id label yang benar-benar tergambar di tampilan sekarang (tidak kalah tabrakan atau zoom). */
export function renderedLabelIds(map: MapLibreMap): string[] {
  if (!map.getLayer(LABEL_LAYER_ID)) return [];
  const ids = map
    .queryRenderedFeatures({ layers: [LABEL_LAYER_ID] })
    .map((f) => String(f.properties.id));
  return [...new Set(ids)].sort();
}
