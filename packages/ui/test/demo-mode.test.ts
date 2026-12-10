import { describe, expect, it } from 'vitest';
import { isDemoMode } from '../src/lib/demo-mode';

const page = (content: string | null) => ({
  querySelector: (selector: string) =>
    selector === 'meta[name="panduarah-demo"]' && content !== null ? { content } : null,
});

describe('isDemoMode', () => {
  it('menyala hanya bila meta berisi 1', () => {
    expect(isDemoMode(page('1') as never)).toBe(true);
  });

  it('mati untuk 0, penanda yang belum diisi (dev lokal), dan tanpa meta', () => {
    for (const content of ['0', '__PANDUARAH_DEMO__', '', null]) {
      expect(isDemoMode(page(content) as never)).toBe(false);
    }
  });
});
