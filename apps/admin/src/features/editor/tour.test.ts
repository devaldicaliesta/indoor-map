import { describe, expect, it } from 'vitest';
import type { EditorState } from './store/editor-store';
import { isEditorBusy } from './tour';

const idle: Pick<EditorState, 'tool' | 'selectedIds' | 'graphSelection'> = {
  tool: 'select',
  selectedIds: [],
  graphSelection: null,
};

describe('isEditorBusy', () => {
  it('tidak sibuk saat alat Pilih aktif tanpa seleksi', () => {
    expect(isEditorBusy(idle)).toBe(false);
  });

  it('sibuk saat alat gambar aktif, karena mungkin ada gambar yang belum selesai', () => {
    for (const tool of ['polygon', 'linestring', 'point', 'path', 'connector'] as const) {
      expect(isEditorBusy({ ...idle, tool }), tool).toBe(true);
    }
  });

  it('sibuk saat fitur atau elemen graf sedang dipilih untuk disunting', () => {
    expect(isEditorBusy({ ...idle, selectedIds: ['a'] })).toBe(true);
    expect(isEditorBusy({ ...idle, graphSelection: { kind: 'node', id: 'n' } })).toBe(true);
  });
});
