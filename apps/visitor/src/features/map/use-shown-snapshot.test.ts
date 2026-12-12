import { buildSnapshot } from '@indoor/domain';
import { sampleSnapshotSource } from '@indoor/domain/fixtures/snapshot-source.ts';
import { describe, expect, it } from 'vitest';
import { withoutFeatures } from './use-shown-snapshot';

describe('fitur temporer di peta Visitor', () => {
  const snapshot = buildSnapshot(sampleSnapshotSource());
  const [first, second] = snapshot.features.features;

  it('tanpa fitur tersembunyi snapshot asal dipakai apa adanya', () => {
    expect(withoutFeatures(snapshot, '')).toBe(snapshot);
  });

  it('fitur tersembunyi dibuang, sisanya utuh', () => {
    const shown = withoutFeatures(snapshot, `${first?.id} ${second?.id}`);
    expect(shown.features.features).toHaveLength(snapshot.features.features.length - 2);
    expect(shown.features.features.some((f) => f.id === first?.id)).toBe(false);
    expect(shown.locations).toBe(snapshot.locations);
  });
});
