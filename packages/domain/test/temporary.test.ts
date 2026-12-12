import { describe, expect, it } from 'vitest';
import {
  buildSnapshot,
  hiddenFeatureKey,
  isActiveAt,
  parseSnapshot,
  temporarySchedule,
  temporaryScheduleProblem,
} from '../src';
import { RADIOLOGY_UNITS, sampleSnapshotSource } from './fixtures/snapshot-source';

const FROM = '2026-12-12T03:00:00.000Z';
const UNTIL = '2026-12-12T05:00:00.000Z';
const at = (iso: string) => Date.parse(iso);

describe('jadwal fitur temporer', () => {
  it('tampil sejak awal sampai sebelum akhir; batas kosong = tanpa batas', () => {
    const booth = { activeFrom: FROM, activeUntil: UNTIL };
    expect(isActiveAt(booth, at('2026-12-12T02:59:00Z'))).toBe(false);
    expect(isActiveAt(booth, at(FROM))).toBe(true);
    expect(isActiveAt(booth, at('2026-12-12T04:59:59Z'))).toBe(true);
    expect(isActiveAt(booth, at(UNTIL))).toBe(false);
    expect(isActiveAt({ activeFrom: FROM }, at('2030-01-01T00:00:00Z'))).toBe(true);
    expect(isActiveAt({ activeUntil: UNTIL }, at('2020-01-01T00:00:00Z'))).toBe(true);
    expect(isActiveAt({}, 0)).toBe(true);
  });

  it('isian harus berzona dan akhir setelah awal', () => {
    expect(temporaryScheduleProblem({ activeFrom: FROM, activeUntil: UNTIL })).toBeNull();
    expect(temporaryScheduleProblem({})).toBeNull();
    expect(temporaryScheduleProblem({ activeFrom: UNTIL, activeUntil: FROM })).toBe(
      'until_before_from',
    );
    expect(temporaryScheduleProblem({ activeFrom: FROM, activeUntil: FROM })).toBe(
      'until_before_from',
    );
    expect(temporaryScheduleProblem({ activeFrom: '2026-12-12T10:00' })).toBe('invalid');
    expect(temporaryScheduleProblem({ activeFrom: 'besok' })).toBe('invalid');
  });

  it('nilai tersimpan dinormalkan ke UTC; jadwal rusak dibuang seluruhnya', () => {
    expect(
      temporarySchedule({ activeFrom: '2026-12-12T10:00:00+07:00', activeUntil: null, x: 1 }),
    ).toEqual({ activeFrom: FROM });
    expect(temporarySchedule({ activeFrom: UNTIL, activeUntil: FROM })).toBeUndefined();
    expect(temporarySchedule({ activeFrom: 7 })).toBeUndefined();
    expect(temporarySchedule({})).toBeUndefined();
    expect(temporarySchedule(null)).toBeUndefined();
  });

  it('kunci fitur tersembunyi hanya berubah saat jadwal lewat', () => {
    const features = [
      { id: 'b', properties: { activeFrom: FROM, activeUntil: UNTIL } },
      { id: 'a', properties: { activeUntil: FROM } },
      { id: 'c', properties: {} },
    ];
    expect(hiddenFeatureKey(features, at('2026-12-12T01:00:00Z'))).toBe('b');
    expect(hiddenFeatureKey(features, at('2026-12-12T02:00:00Z'))).toBe('b');
    expect(hiddenFeatureKey(features, at('2026-12-12T04:00:00Z'))).toBe('a');
    expect(hiddenFeatureKey(features, at('2026-12-12T06:00:00Z'))).toBe('a b');
  });

  it('snapshot membawa jadwal yang sah dan lolos skema', () => {
    const source = sampleSnapshotSource();
    const snapshot = buildSnapshot({
      ...source,
      features: source.features.map((f) =>
        f.id === RADIOLOGY_UNITS[0]
          ? { ...f, temporary: { activeFrom: '2026-12-12T10:00:00+07:00', activeUntil: UNTIL } }
          : f.kind === 'corridor'
            ? { ...f, temporary: { activeFrom: 'rusak' } }
            : f,
      ),
    });
    const unit = snapshot.features.features.find((f) => f.id === RADIOLOGY_UNITS[0]);
    expect(unit?.properties).toMatchObject({ activeFrom: FROM, activeUntil: UNTIL });
    expect(
      snapshot.features.features.filter((f) => f.properties.kind === 'corridor')[0]?.properties,
    ).not.toHaveProperty('activeFrom');
    expect(parseSnapshot(JSON.parse(JSON.stringify(snapshot)))).toEqual(snapshot);
  });
});
