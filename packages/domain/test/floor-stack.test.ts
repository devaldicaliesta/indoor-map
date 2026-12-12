import { describe, expect, it } from 'vitest';
import {
  buildSnapshot,
  DEFAULT_FLOOR_STACK,
  parseFloorStack,
  parseSnapshot,
  stackedFloors,
} from '../src';
import { sampleSnapshotSource } from './fixtures/snapshot-source';

const floor = (id: string, level: number, heightM = 4, buildingId: string | null = 'b1') => ({
  id,
  buildingId,
  level,
  heightM,
});

describe('lantai bertumpuk', () => {
  it('nilai rusak diganti bawaan per isian; mati bila tidak dinyalakan', () => {
    expect(parseFloorStack({})).toEqual(DEFAULT_FLOOR_STACK);
    expect(parseFloorStack({ enabled: true, gapM: 3, opacity: 0.4 })).toEqual({
      enabled: true,
      gapM: 3,
      opacity: 0.4,
    });
    expect(parseFloorStack({ enabled: 'ya', gapM: -1, opacity: 1 })).toEqual(DEFAULT_FLOOR_STACK);
    expect(parseFloorStack(null)).toEqual(DEFAULT_FLOOR_STACK);
  });

  it('lantai di atas lantai aktif, dasar = tinggi lantai di bawahnya + jarak', () => {
    const floors = [
      floor('b', -1),
      floor('g', 0, 5),
      floor('l1', 1, 4),
      floor('l2', 2, 3),
      floor('lain', 1, 4, 'b2'),
      floor('luar', 0, 0, null),
    ];
    expect(stackedFloors(floors, 'g', 2)).toEqual([
      { floorId: 'l1', base: 7 },
      { floorId: 'l2', base: 13 },
    ]);
    expect(stackedFloors(floors, 'l2', 2)).toEqual([]);
    expect(stackedFloors(floors, 'b', 0)).toEqual([
      { floorId: 'g', base: 4 },
      { floorId: 'l1', base: 9 },
      { floorId: 'l2', base: 13 },
    ]);
    expect(stackedFloors(floors, 'luar', 2)).toEqual([]);
    expect(stackedFloors(floors, 'tidak-ada', 2)).toEqual([]);
  });

  it('snapshot membawa pengaturan hanya bila dinyalakan, dan lolos skema', () => {
    const source = sampleSnapshotSource();
    const display = source.display ?? {
      defaultMode: '3d',
      heights: {},
      colors: {},
      camera: null,
      branding: {},
    };
    expect(buildSnapshot(source).venue.display).not.toHaveProperty('stack');
    const off = buildSnapshot({ ...source, display: { ...display, stack: { gapM: 3 } } });
    expect(off.venue.display).not.toHaveProperty('stack');
    const on = buildSnapshot({
      ...source,
      display: { ...display, stack: { enabled: true, gapM: 3, opacity: 0.4 } },
    });
    expect(on.venue.display.stack).toEqual({ gapM: 3, opacity: 0.4 });
    expect(parseSnapshot(JSON.parse(JSON.stringify(on)))).toEqual(on);
  });
});
