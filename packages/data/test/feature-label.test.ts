import type { VenueId } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import type { Json } from '../src/database.types';
import { mapFeatureRow, toFeatureColumns } from '../src/repositories/features';

const VENUE = '0b9f3c2e-1d4a-4c6b-8e7f-123456789abc' as VenueId;
const FLOOR = '1b9f3c2e-1d4a-4c6b-8e7f-123456789abc';
const ID = '2b9f3c2e-1d4a-4c6b-8e7f-123456789abc';

const square = {
  type: 'Polygon' as const,
  coordinates: [
    [
      [106.8, -6.2],
      [106.8001, -6.2],
      [106.8001, -6.2001],
      [106.8, -6.2],
    ] as [number, number][],
  ],
};
const row = (kind: 'unit' | 'corridor', props: Json & {}) => ({
  id: ID,
  floor_id: FLOOR,
  kind,
  geom: square,
  name: null,
  height_m: null,
  color: null,
  unit_code: null,
  unit_status: null,
  area_m2: null,
  facility_type_id: null,
  access_group_id: null,
  props,
});
const feature = (kind: 'unit' | 'corridor', label: object) => ({
  type: 'Feature' as const,
  id: ID,
  geometry: square,
  properties: { id: ID, kind, floorId: FLOOR, label },
});

describe('pengaturan label fitur', () => {
  it('disimpan di props lalu dibaca kembali', () => {
    const label = { placement: 'above', priority: 'high', minZoom: 17, maxZoom: 21 } as const;
    const columns = toFeatureColumns(VENUE, feature('unit', label));
    expect(columns.props).toEqual({ label });
    expect(mapFeatureRow(row('unit', columns.props)).properties.label).toEqual(label);
  });

  it('jenis tanpa label, nilai tak dikenal, dan pengaturan kosong tidak disimpan', () => {
    expect(toFeatureColumns(VENUE, feature('corridor', { priority: 'high' })).props).toEqual({});
    expect(toFeatureColumns(VENUE, feature('unit', { priority: 'normal' })).props).toEqual({});
    expect(
      mapFeatureRow(row('unit', { label: { placement: 'atas', minZoom: 30 } })).properties,
    ).not.toHaveProperty('label');
  });
});

describe('jadwal fitur temporer', () => {
  it('disimpan di props dalam UTC lalu dibaca kembali; jadwal rusak tidak disimpan', () => {
    const booth = {
      ...feature('unit', {}),
      properties: {
        id: ID,
        kind: 'unit' as const,
        floorId: FLOOR,
        activeFrom: '2026-12-12T10:00:00+07:00',
        activeUntil: '2026-12-12T12:00:00+07:00',
      },
    };
    const columns = toFeatureColumns(VENUE, booth);
    expect(columns.props).toEqual({
      activeFrom: '2026-12-12T03:00:00.000Z',
      activeUntil: '2026-12-12T05:00:00.000Z',
    });
    expect(mapFeatureRow(row('unit', columns.props)).properties).toMatchObject({
      activeFrom: '2026-12-12T03:00:00.000Z',
      activeUntil: '2026-12-12T05:00:00.000Z',
    });
    const reversed = { ...booth.properties, activeUntil: '2026-12-12T09:00:00+07:00' };
    expect(toFeatureColumns(VENUE, { ...booth, properties: reversed }).props).toEqual({});
  });
});
