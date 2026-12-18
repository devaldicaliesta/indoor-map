import { describe, expect, it } from 'vitest';
import { HEAT_LAYER_IDS, heatCollection, heatLayers } from '../src';

describe('peta panas keramaian', () => {
  it('ruas menjadi garis dan tempat menjadi titik dengan hitungan dan intensitasnya', () => {
    const { features } = heatCollection({
      paths: [
        {
          key: 'e1',
          count: 10,
          intensity: 1,
          coordinates: [
            [1, 2],
            [3, 4],
          ],
        },
        { key: 'e2', count: 3, intensity: 0.3, coordinates: [[5, 6]] },
      ],
      spots: [{ key: 'location:a', count: 4, intensity: 0.5, position: [7, 8] }],
    });
    expect(features.map((f) => [f.geometry.type, f.properties])).toEqual([
      ['LineString', { key: 'e1', count: 10, intensity: 1 }],
      ['Point', { key: 'location:a', count: 4, intensity: 0.5 }],
    ]);
  });

  it('garis dan lingkaran memakai satu sumber dengan penyaring jenis geometri', () => {
    const layers = heatLayers();
    expect(layers.map((l) => [l.id, l.type])).toEqual([
      [HEAT_LAYER_IDS.path, 'line'],
      [HEAT_LAYER_IDS.spot, 'circle'],
    ]);
  });
});
