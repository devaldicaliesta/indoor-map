import { describe, expect, it } from 'vitest';
import {
  mapDisplaySettingsRow,
  toDisplaySettingsUpdate,
} from '../src/repositories/display-settings';

const row = {
  venue_id: '10000000-0000-4000-8000-000000000001',
  default_mode: '3d' as const,
  heights: { unit: 4, wall: 5, corridor: 0, outdoor_area: 0 },
  colors: { unit: '#FFFFFF', wall: 'abu' },
  camera: { center: [106.8272, -6.1754], zoom: 18.5, pitch: 50, bearing: 15 },
  branding: { displayName: 'RS Kenari', primaryColor: '#0B1F4D', routeColor: 'merah' },
  labels: { location: { id: 'Poli & Ruangan', en: '' }, unit: { id: 'Ruang' } },
  entrances: [
    { kind: 'entrance', name: ' Lobi Utama ', coordinates: [106.8272, -6.1754] },
    { kind: 'parkir', name: 'Salah', coordinates: [106.8, -6.1] },
  ],
  stack: { enabled: true, gapM: 3, opacity: 5 },
};

describe('pengaturan tampilan', () => {
  it('baris display_settings menjadi tipe domain; jsonb yang rusak diabaikan per entri', () => {
    expect(mapDisplaySettingsRow(row)).toEqual({
      venueId: row.venue_id,
      defaultMode: '3d',
      heights: { unit: 4, wall: 5, corridor: 0, outdoor_area: 0 },
      colors: { unit: '#ffffff' },
      camera: { center: [106.8272, -6.1754], zoom: 18.5, pitch: 50, bearing: 15 },
      branding: { displayName: 'RS Kenari', primaryColor: '#0b1f4d', routeColor: null },
      labels: { location: { id: 'Poli & Ruangan' } },
      entrances: [{ kind: 'entrance', name: 'Lobi Utama', coordinates: [106.8272, -6.1754] }],
      stack: { enabled: true, gapM: 3, opacity: 0.25 },
    });
    expect(mapDisplaySettingsRow({ ...row, camera: { zoom: 'x' } }).camera).toBeNull();
  });

  it('patch hanya mengirim kolom yang diisi; kamera null menghapus kamera awal', () => {
    expect(toDisplaySettingsUpdate({ defaultMode: '2d' })).toEqual({ default_mode: '2d' });
    expect(toDisplaySettingsUpdate({ heights: { unit: 3 }, camera: null })).toEqual({
      heights: { unit: 3 },
      camera: null,
    });
  });

  it('branding disimpan tanpa kunci kosong agar memakai bawaan', () => {
    expect(
      toDisplaySettingsUpdate({
        branding: { displayName: null, primaryColor: '#0b1f4d', routeColor: null },
      }),
    ).toEqual({ branding: { primaryColor: '#0b1f4d' } });
  });

  it('label istilah disimpan bersih: istilah tidak dikenal dan nilai kosong dibuang', () => {
    expect(
      toDisplaySettingsUpdate({ labels: { location: { id: ' Poli & Ruangan ', en: '' } } }),
    ).toEqual({ labels: { location: { id: 'Poli & Ruangan' } } });
    expect(toDisplaySettingsUpdate({ labels: {} })).toEqual({ labels: {} });
  });

  it('pintu masuk disimpan bersih: entri rusak dibuang', () => {
    expect(
      toDisplaySettingsUpdate({
        entrances: [
          { kind: 'dropoff', name: ' Drop-off IGD ', coordinates: [106.8275, -6.1757] },
          { kind: 'entrance', name: '', coordinates: [106.8, -6.1] },
        ],
      }),
    ).toEqual({
      entrances: [{ kind: 'dropoff', name: 'Drop-off IGD', coordinates: [106.8275, -6.1757] }],
    });
  });
});
