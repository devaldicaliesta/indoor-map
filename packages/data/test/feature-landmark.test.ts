import type { VenueId } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import type { Json } from '../src/database.types';
import { mapFeatureRow, toFeatureColumns } from '../src/repositories/features';

const VENUE = '0b9f3c2e-1d4a-4c6b-8e7f-123456789abc' as VenueId;
const FLOOR = '1b9f3c2e-1d4a-4c6b-8e7f-123456789abc';
const ID = '2b9f3c2e-1d4a-4c6b-8e7f-123456789abc';

const point = { type: 'Point' as const, coordinates: [106.8, -6.2] as [number, number] };
const row = (kind: 'facility' | 'door', props: Json & {}) => ({
  id: ID,
  floor_id: FLOOR,
  kind,
  geom: point,
  name: 'Air Mancur',
  height_m: null,
  color: null,
  unit_code: null,
  unit_status: null,
  area_m2: null,
  facility_type_id: null,
  access_group_id: null,
  props,
});

describe('tanda landmark fitur', () => {
  it('disimpan di props lalu dibaca kembali', () => {
    const columns = toFeatureColumns(VENUE, {
      type: 'Feature',
      id: ID,
      geometry: point,
      properties: { id: ID, kind: 'facility', floorId: FLOOR, name: 'Air Mancur', landmark: true },
    });
    expect(columns.props).toEqual({ landmark: true });
    expect(mapFeatureRow(row('facility', columns.props)).properties.landmark).toBe(true);
  });

  it('jenis yang tidak boleh dan nilai selain true diabaikan', () => {
    const door = toFeatureColumns(VENUE, {
      type: 'Feature',
      id: ID,
      geometry: point,
      properties: { id: ID, kind: 'door', floorId: FLOOR, landmark: true },
    });
    expect(door.props).toEqual({});
    expect(mapFeatureRow(row('door', { landmark: true })).properties).not.toHaveProperty(
      'landmark',
    );
    expect(mapFeatureRow(row('facility', { landmark: 'ya' })).properties).not.toHaveProperty(
      'landmark',
    );
  });
});
