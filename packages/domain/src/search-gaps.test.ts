import { describe, expect, it } from 'vitest';
import { ALIAS_MAX_LENGTH, ALIASES_MAX } from './aliases';
import { addAliasKeyword, searchGaps, searchGapsCsv } from './search-gaps';

describe('searchGaps', () => {
  it('menandai kata kunci yang sudah menjadi alias, tanpa peduli huruf besar dan spasi', () => {
    const gaps = searchGaps(
      [
        { key: 'rontgen', count: 5 },
        { key: 'atm', count: 3 },
      ],
      [['Rontgen ', 'X-ray'], ['kasir']],
    );
    expect(gaps).toEqual([
      { keyword: 'rontgen', count: 5, aliased: true },
      { keyword: 'atm', count: 3, aliased: false },
    ]);
  });

  it('mempertahankan urutan masukan', () => {
    const gaps = searchGaps(
      [
        { key: 'b', count: 9 },
        { key: 'a', count: 1 },
      ],
      [],
    );
    expect(gaps.map((g) => g.keyword)).toEqual(['b', 'a']);
  });
});

describe('addAliasKeyword', () => {
  it('menambahkan kata kunci yang dirapikan ke alias lama', () => {
    expect(addAliasKeyword(['X-ray'], '  ruang   rontgen ', 'Radiologi')).toEqual({
      ok: true,
      aliases: ['X-ray', 'ruang rontgen'],
    });
  });

  it('menolak kata kunci kosong', () => {
    expect(addAliasKeyword([], '   ', 'Radiologi')).toEqual({ ok: false, problem: 'empty' });
  });

  it('menolak kata kunci yang sudah ada (huruf besar/kecil sama)', () => {
    expect(addAliasKeyword(['Rontgen'], 'rontgen', 'Radiologi')).toEqual({
      ok: false,
      problem: 'duplicate',
    });
  });

  it('menolak kata kunci yang sama dengan nama sasaran', () => {
    expect(addAliasKeyword([], 'radiologi', 'Radiologi')).toEqual({
      ok: false,
      problem: 'own_name',
    });
  });

  it('menolak kata kunci yang terlalu panjang', () => {
    expect(addAliasKeyword([], 'a'.repeat(ALIAS_MAX_LENGTH + 1), 'X')).toEqual({
      ok: false,
      problem: 'too_long',
    });
  });

  it('menolak bila alias sasaran sudah penuh', () => {
    const full = Array.from({ length: ALIASES_MAX }, (_, i) => `alias ${i}`);
    expect(addAliasKeyword(full, 'baru', 'X')).toEqual({ ok: false, problem: 'too_many' });
  });

  it('tidak memecah kata kunci yang mengandung koma', () => {
    expect(addAliasKeyword([], 'apotek, kasir', 'X')).toEqual({
      ok: true,
      aliases: ['apotek, kasir'],
    });
  });
});

describe('searchGapsCsv', () => {
  it('menulis periode, kepala kolom, dan baris dengan sel formula dinetralkan', () => {
    const csv = searchGapsCsv(
      [
        { keyword: '=cmd', count: 4, aliased: false },
        { keyword: 'atm, bank', count: 2, aliased: true },
      ],
      '2026-12-01',
      '2026-12-25',
    );
    expect(csv).toBe(
      [
        'Periode,2026-12-01,2026-12-25',
        '',
        'Kata kunci,Jumlah,Sudah alias',
        "'=cmd,4,Belum",
        '"atm, bank",2,Ya',
        '',
      ].join('\r\n'),
    );
  });
});
