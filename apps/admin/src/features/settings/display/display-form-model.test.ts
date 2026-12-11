import { type DisplaySettings, EMPTY_BRANDING, type VenueId } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import { toFormValues, toPatch, validate } from './display-form-model';

const settings: DisplaySettings = {
  venueId: '10000000-0000-4000-8000-000000000001' as VenueId,
  defaultMode: '2d',
  heights: { unit: 4, wall: 5, corridor: 0, outdoor_area: 0 },
  colors: { unit: '#ffe9a8' },
  camera: null,
  branding: EMPTY_BRANDING,
  labels: {},
  entrances: [],
  stack: { enabled: true, gapM: 3, opacity: 0.4 },
};

describe('formulir tampilan', () => {
  it('nilai tersimpan tampil di formulir; yang tidak diatur kosong', () => {
    const values = toFormValues({ ...settings, heights: { ...settings.heights, stairs: 3.5 } });
    expect(values.heights).toMatchObject({
      unit: '4',
      wall: '5',
      corridor: '0',
      stairs: '3,5',
      elevator: '',
    });
    expect(values.colors.unit).toBe('#ffe9a8');
    expect(values.colors.wall).toBe('');
  });

  it('bolak-balik tanpa kehilangan nilai', () => {
    expect(toPatch(toFormValues(settings))).toEqual({
      defaultMode: '2d',
      heights: settings.heights,
      colors: settings.colors,
      stack: settings.stack,
    });
  });

  it('jarak lantai bertumpuk diperiksa hanya saat dinyalakan', () => {
    const values = toFormValues(settings);
    expect(values.stack).toEqual({ enabled: true, gapM: '3', opacity: 0.4 });
    values.stack.gapM = '25';
    expect(validate(values).stackGap).toMatch(/0 sampai 20 m/);
    values.stack.gapM = '1,5';
    expect(validate(values).stackGap).toBeUndefined();
    expect(toPatch(values).stack.gapM).toBe(1.5);
    values.stack = { enabled: false, gapM: 'x', opacity: 0.4 };
    expect(validate(values).stackGap).toBeUndefined();
    expect(toPatch(values).stack).toEqual({ enabled: false, gapM: 2, opacity: 0.4 });
    expect(toPatch(values, 5).stack.gapM).toBe(5);
  });

  it('tinggi dan warna salah diberi pesan cara memperbaiki', () => {
    const values = toFormValues(settings);
    values.heights.unit = 'tinggi';
    values.heights.wall = '120';
    values.colors.door = 'biru';
    expect(validate(values)).toEqual({
      unit: 'Isi angka dalam meter, misalnya 4 atau 3,5.',
      wall: 'Tinggi maksimal 100 m.',
      door: 'Warna harus berformat #rrggbb, misalnya #ffe9a8.',
    });
  });

  it('tinggi baru dengan koma dan warna huruf besar disimpan rapi; kosong = bawaan', () => {
    const values = toFormValues(settings);
    values.heights.unit = '6,25';
    values.heights.corridor = '';
    values.colors.wall = '#222AAA';
    values.defaultMode = '3d';
    expect(toPatch(values)).toEqual({
      defaultMode: '3d',
      heights: { unit: 6.25, wall: 5, outdoor_area: 0 },
      colors: { unit: '#ffe9a8', wall: '#222aaa' },
      stack: settings.stack,
    });
  });
});
