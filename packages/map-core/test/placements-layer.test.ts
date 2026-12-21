import { describe, expect, it } from 'vitest';
import { featuredCollection } from '../src/layers/placements';

describe('penanda lokasi unggulan', () => {
  it('satu titik per lokasi dengan teks labelnya', () => {
    const collection = featuredCollection([
      { id: 'loc-1', position: [106.8, -6.2], label: 'Sponsor' },
      { id: 'loc-2', position: [106.9, -6.3], label: 'Iklan' },
    ]);
    expect(collection.features).toHaveLength(2);
    expect(collection.features[1]?.properties).toEqual({ id: 'loc-2', label: 'Iklan' });
    expect(collection.features[0]?.geometry).toEqual({ type: 'Point', coordinates: [106.8, -6.2] });
  });
});
