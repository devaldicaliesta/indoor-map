import { describe, expect, it } from 'vitest';
import {
  buildSnapshot,
  entranceProblems,
  googleMapsDirectionsUrl,
  parseEntrances,
  parseSnapshot,
  VENUE_ENTRANCES_MAX,
} from '../src';
import { sampleSnapshotSource } from './fixtures/snapshot-source';

const LOBBY = { kind: 'entrance', name: 'Lobi Utama', coordinates: [106.8272, -6.1754] } as const;

describe('pintu masuk venue', () => {
  it('entri rusak dibuang; nama dirapikan; paling banyak 20', () => {
    expect(
      parseEntrances([
        { ...LOBBY, name: '  Lobi Utama ' },
        { kind: 'gerbang', name: 'X', coordinates: [1, 2] },
        { kind: 'dropoff', name: '', coordinates: [1, 2] },
        { kind: 'dropoff', name: 'Luar peta', coordinates: [200, 2] },
        { kind: 'dropoff', name: 'Teks', coordinates: ['1', '2'] },
        'Lobi',
      ]),
    ).toEqual([LOBBY]);
    expect(parseEntrances({ kind: 'entrance' })).toEqual([]);
    expect(parseEntrances(Array.from({ length: 25 }, () => LOBBY))).toHaveLength(
      VENUE_ENTRANCES_MAX,
    );
  });

  it('masalah isian per baris', () => {
    expect(entranceProblems([{ name: 'Lobi', coordinates: [106.8, -6.1] }])).toEqual([]);
    expect(
      entranceProblems([
        { name: ' ', coordinates: [106.8, -6.1] },
        { name: 'Drop-off', coordinates: null },
        { name: 'x'.repeat(81), coordinates: [106.8, -6.1] },
      ]),
    ).toEqual([
      { index: 0, problem: 'name_required' },
      { index: 1, problem: 'coordinates' },
      { index: 2, problem: 'name_too_long' },
    ]);
  });

  it('tautan arah Google Maps menuju lat,lng titik itu', () => {
    expect(googleMapsDirectionsUrl([106.8272, -6.1754])).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=-6.175400%2C106.827200',
    );
  });

  it('snapshot membawa pintu masuk hanya bila ada, dan lolos skema', () => {
    const source = sampleSnapshotSource();
    const plain = buildSnapshot(source);
    expect(plain.venue).not.toHaveProperty('entrances');
    const display = source.display ?? {
      defaultMode: '2d',
      heights: {},
      colors: {},
      camera: null,
      branding: {},
    };
    const withEntrances = buildSnapshot({
      ...source,
      display: { ...display, entrances: [LOBBY, { kind: 'x' }] },
    });
    expect(withEntrances.venue.entrances).toEqual([LOBBY]);
    expect(parseSnapshot(JSON.parse(JSON.stringify(withEntrances)))).toEqual(withEntrances);
  });
});
