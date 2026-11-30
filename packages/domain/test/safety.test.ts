import { describe, expect, it } from 'vitest';
import {
  buildSnapshot,
  exitFacilities,
  indexSnapshot,
  isExitType,
  type SnapshotSource,
  safetyGroups,
  selectionHighlight,
} from '../src';
import { IDS, sampleSnapshotSource } from './fixtures/snapshot-source';

const EXIT_TYPE = '0a9b3f6e-1c2d-4e5f-8a9b-0c1d2e3f4a09';
const ASSEMBLY_TYPE = '0a9b3f6e-1c2d-4e5f-8a9b-0c1d2e3f4a08';

/** Tiga fasilitas contoh menjadi APAR, pintu darurat, dan titik kumpul; ditambah satu toilet. */
function safetySource(): SnapshotSource {
  const source = sampleSnapshotSource();
  const types = [IDS.extinguisherType, EXIT_TYPE, ASSEMBLY_TYPE];
  let i = 0;
  const features = source.features.map((f) =>
    f.kind === 'facility' ? { ...f, facilityTypeId: types[i++] ?? null } : f,
  );
  const first = features.find((f) => f.kind === 'facility');
  if (!first) throw new Error('fixture tanpa fasilitas');
  const toilet = {
    ...first,
    id: '0a9b3f6e-1c2d-4e5f-8a9b-0c1d2e3f4a07',
    facilityTypeId: IDS.toiletType,
  };
  return {
    ...source,
    features: [...features, toilet],
    facilityTypes: [
      ...source.facilityTypes,
      {
        id: ASSEMBLY_TYPE,
        name: 'Titik Kumpul',
        icon: 'builtin:assembly-point',
        isSafety: true,
        sortOrder: 2,
      },
      {
        id: EXIT_TYPE,
        name: 'Pintu Darurat',
        icon: 'builtin:emergency-exit',
        isSafety: true,
        sortOrder: 3,
      },
    ],
  };
}

const snapshot = buildSnapshot(safetySource());
const index = indexSnapshot(snapshot);
const facilitiesOf = (typeId: string) =>
  snapshot.features.features.filter((f) => f.properties.facilityTypeId === typeId);

describe('lapisan keselamatan', () => {
  it('hanya jenis keselamatan yang punya fasilitas di peta, urut Admin', () => {
    const groups = safetyGroups(snapshot, index);
    expect(groups.map((g) => g.type.id)).toEqual([IDS.extinguisherType, ASSEMBLY_TYPE, EXIT_TYPE]);
    for (const group of groups) {
      expect(group.facilities.map((f) => f.id).sort()).toEqual(
        facilitiesOf(group.type.id)
          .map((f) => f.id)
          .sort(),
      );
    }
  });

  it('jenis keselamatan tanpa fasilitas di peta tidak tampil', () => {
    const plain = buildSnapshot(sampleSnapshotSource());
    expect(safetyGroups(plain, indexSnapshot(plain))).toEqual([]);
  });

  it('sorotan lapisan keselamatan mencakup semua fasilitas keselamatan, tanpa toilet', () => {
    const highlight = selectionHighlight(snapshot, index, { kind: 'safety' });
    const expected = [IDS.extinguisherType, ASSEMBLY_TYPE, EXIT_TYPE].flatMap((id) =>
      facilitiesOf(id).map((f) => f.id),
    );
    expect([...highlight.featureIds].sort()).toEqual([...expected].sort());
    expect(highlight.labelIds).toEqual(highlight.featureIds);
    expect(highlight.featureIds).not.toContain(facilitiesOf(IDS.toiletType)[0]?.id);
  });
});

describe('pintu keluar', () => {
  it('dikenali dari piktogram pintu darurat pada jenis keselamatan', () => {
    expect(isExitType({ icon: 'builtin:emergency-exit', isSafety: true })).toBe(true);
    // Piktogram sama tanpa tanda keselamatan, atau ikon unggahan, bukan tujuan evakuasi.
    expect(isExitType({ icon: 'builtin:emergency-exit', isSafety: false })).toBe(false);
    expect(isExitType({ icon: 'public-assets/x.png', isSafety: true })).toBe(false);
    expect(isExitType({ icon: 'builtin:assembly-point', isSafety: true })).toBe(false);
  });

  it('kandidat rute pintu keluar hanya fasilitas pintu darurat', () => {
    const exits = exitFacilities(snapshot, index).map((f) => f.id);
    expect(exits.length).toBeGreaterThan(0);
    expect([...exits].sort()).toEqual(
      facilitiesOf(EXIT_TYPE)
        .map((f) => f.id)
        .sort(),
    );
  });
});
