import { DataError } from '@indoor/data';
import { describe, expect, it } from 'vitest';
import { retryDelay, shouldRetry } from './query-client';

describe('percobaan ulang Visitor', () => {
  it('server sibuk dicoba sampai 5 kali, galat jaringan 2 kali, venue tak terbit tidak diulang', () => {
    const busy = new DataError('busy');
    expect(shouldRetry(4, busy)).toBe(true);
    expect(shouldRetry(5, busy)).toBe(false);
    expect(shouldRetry(1, new DataError('network'))).toBe(true);
    expect(shouldRetry(2, new DataError('network'))).toBe(false);
    expect(shouldRetry(0, new DataError('not_found'))).toBe(false);
  });

  it('jeda naik bertahap, diacak ±50%, paling lama 45 s', () => {
    expect(retryDelay(0, () => 0.5)).toBe(1000);
    expect(retryDelay(3, () => 0.5)).toBe(8000);
    expect(retryDelay(2, () => 0)).toBe(2000);
    expect(retryDelay(2, () => 0.999)).toBeCloseTo(5996);
    expect(retryDelay(10, () => 0.999)).toBeCloseTo(44_970);
  });
});
