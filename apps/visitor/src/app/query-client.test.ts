import { DataError } from '@indoor/data';
import { describe, expect, it } from 'vitest';
import { shouldRetry } from './query-client';

describe('coba lagi data Visitor', () => {
  it('server sibuk dan jaringan putus dicoba sampai 5 kali', () => {
    for (const kind of ['busy', 'network'] as const) {
      expect(shouldRetry(4, new DataError(kind))).toBe(true);
      expect(shouldRetry(5, new DataError(kind))).toBe(false);
    }
  });

  it('kegagalan lain dicoba 2 kali; venue tidak ada atau terlarang tidak dicoba lagi', () => {
    expect(shouldRetry(1, new DataError('unknown'))).toBe(true);
    expect(shouldRetry(2, new DataError('unknown'))).toBe(false);
    expect(shouldRetry(0, new DataError('not_found'))).toBe(false);
    expect(shouldRetry(0, new DataError('forbidden'))).toBe(false);
  });
});
