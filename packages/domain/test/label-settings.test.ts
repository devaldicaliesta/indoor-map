import { describe, expect, it } from 'vitest';
import {
  buildSnapshot,
  canHaveLabel,
  LABEL_PRIORITY,
  labelSettings,
  labelSettingsProblem,
  mapLabels,
  parseSnapshot,
} from '../src';
import { IDS, RADIOLOGY_UNITS, sampleSnapshotSource } from './fixtures/snapshot-source';

describe('pengaturan label fitur', () => {
  it('nilai tersimpan yang tidak dikenal dibuang, kosong menjadi undefined', () => {
    expect(
      labelSettings({ placement: 'above', priority: 'high', minZoom: 17, maxZoom: 21 }),
    ).toEqual({ placement: 'above', priority: 'high', minZoom: 17, maxZoom: 21 });
    expect(
      labelSettings({ placement: 'atas', priority: 'normal', minZoom: 3, maxZoom: 17.5 }),
    ).toBe(undefined);
    expect(labelSettings(null)).toBeUndefined();
    expect(labelSettings('high')).toBeUndefined();
    // Rentang terbalik tidak bisa dipakai: kedua batas dibuang, pengaturan lain tetap.
    expect(labelSettings({ priority: 'low', minZoom: 19, maxZoom: 18 })).toEqual({
      priority: 'low',
    });
  });

  it('zoom minimum harus lebih kecil dari zoom maksimum', () => {
    expect(labelSettingsProblem({ minZoom: 18, maxZoom: 18 })).toBe('zoom_range');
    expect(labelSettingsProblem({ minZoom: 17, maxZoom: 18 })).toBeNull();
    expect(labelSettingsProblem({ minZoom: 20 })).toBeNull();
  });

  it('hanya unit dan fasilitas yang punya label', () => {
    expect(canHaveLabel('unit')).toBe(true);
    expect(canHaveLabel('facility')).toBe(true);
    expect(canHaveLabel('corridor')).toBe(false);
    expect(canHaveLabel('landmark')).toBe(false);
  });
});

describe('label peta memakai pengaturan fitur', () => {
  const source = sampleSnapshotSource();
  const facility = source.features.find((f) => f.kind === 'facility');
  const snapshot = buildSnapshot({
    ...source,
    features: source.features.map((f) => {
      if (f.id === RADIOLOGY_UNITS[0]) {
        return { ...f, label: { placement: 'above', priority: 'high', minZoom: 18 } as const };
      }
      if (f.id === facility?.id) return { ...f, label: { priority: 'low', maxZoom: 20 } as const };
      // Jenis tanpa label: pengaturannya tidak masuk snapshot.
      if (f.kind === 'corridor') return { ...f, label: { priority: 'high' } as const };
      return f;
    }),
  });
  const all = snapshot.floors.map((f) => f.id);

  it('snapshot hanya membawa pengaturan unit dan fasilitas, dan lolos skema', () => {
    const unit = snapshot.features.features.find((f) => f.id === RADIOLOGY_UNITS[0]);
    expect(unit?.properties.label).toEqual({ placement: 'above', priority: 'high', minZoom: 18 });
    expect(
      snapshot.features.features.filter(
        (f) => f.properties.kind === 'corridor' && f.properties.label,
      ),
    ).toEqual([]);
    expect(parseSnapshot(JSON.parse(JSON.stringify(snapshot)))).toEqual(snapshot);
  });

  it('prioritas tinggi mendahului lokasi lain, rendah di belakang fasilitas lain', () => {
    const labels = mapLabels(snapshot, all);
    const radiology = labels.find((l) => l.id === IDS.radiology);
    expect(radiology).toMatchObject({
      priority: LABEL_PRIORITY.high,
      placement: 'above',
      minZoom: 18,
    });
    expect(radiology).not.toHaveProperty('maxZoom');
    expect(labels.find((l) => l.id === facility?.id)).toMatchObject({
      priority: LABEL_PRIORITY.low,
      maxZoom: 20,
    });
    const others = labels.filter((l) => l.id !== IDS.radiology && l.id !== facility?.id);
    expect(others.every((l) => !('placement' in l) && !('minZoom' in l))).toBe(true);
    expect(LABEL_PRIORITY.high).toBeLessThan(LABEL_PRIORITY.location);
    expect(LABEL_PRIORITY.low).toBeGreaterThan(LABEL_PRIORITY.facility);
  });

  it('pilihan pengunjung tetap menang; keselamatan tidak bisa diturunkan', () => {
    expect(
      mapLabels(snapshot, all, [IDS.radiology]).find((l) => l.id === IDS.radiology)?.priority,
    ).toBe(LABEL_PRIORITY.selected);
    const safe = buildSnapshot({
      ...source,
      features: source.features.map((f) =>
        f.id === facility?.id
          ? { ...f, facilityTypeId: IDS.extinguisherType, label: { priority: 'low' } as const }
          : f,
      ),
    });
    expect(mapLabels(safe, all).find((l) => l.id === facility?.id)?.priority).toBe(
      LABEL_PRIORITY.safety,
    );
  });
});
