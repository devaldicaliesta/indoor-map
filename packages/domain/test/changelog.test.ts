import { describe, expect, it } from 'vitest';
import { isReleaseVersion, parseChangelog } from '../src/changelog';

const SAMPLE = `# Catatan rilis PanduArah

Pengantar yang diabaikan.

## 2026.2.0 · 2026-12-10

- Butir pertama yang panjang
  dan bersambung ke baris berikutnya.
- Butir kedua.

Paragraf penjelasan yang tidak ikut.

## 2026.1.1 · 2026-11-02

- Perbaikan keamanan.

## Catatan lain

- Bukan bagian versi mana pun.
`;

describe('parseChangelog', () => {
  it('membaca versi, tanggal, dan butir berurutan seperti di berkas', () => {
    expect(parseChangelog(SAMPLE)).toEqual([
      {
        version: '2026.2.0',
        date: '2026-12-10',
        items: ['Butir pertama yang panjang dan bersambung ke baris berikutnya.', 'Butir kedua.'],
      },
      { version: '2026.1.1', date: '2026-11-02', items: ['Perbaikan keamanan.'] },
    ]);
  });

  it('berkas tanpa judul versi menghasilkan daftar kosong', () => {
    expect(parseChangelog('# Catatan rilis\n\n- butir lepas\n')).toEqual([]);
  });

  it('menerima akhir baris Windows', () => {
    expect(parseChangelog('## 2026.1.0 · 2026-10-01\r\n- Satu.\r\n')).toEqual([
      { version: '2026.1.0', date: '2026-10-01', items: ['Satu.'] },
    ]);
  });
});

describe('isReleaseVersion', () => {
  it('menerima TAHUN.MINOR.PATCH dan kandidat rilis', () => {
    for (const v of ['2026.1.0', '2027.12.3', '2026.0.0', '2026.2.0-rc.1']) {
      expect(isReleaseVersion(v)).toBe(true);
    }
  });

  it('menolak versi uji, nol di depan, dan bentuk lain', () => {
    for (const v of [
      '1.0.0',
      '2026.01.0',
      '2026.1',
      '2026.1.0-t522',
      '2026.1.0-rc.0',
      'v2026.1.0',
    ]) {
      expect(isReleaseVersion(v)).toBe(false);
    }
  });
});
