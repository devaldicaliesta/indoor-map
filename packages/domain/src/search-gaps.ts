import { type AliasProblem, checkAliases } from './aliases';
import { neutralizeCsvFormula, toCsv } from './csv';

/** Kata kunci pencarian tanpa hasil di satu periode, beserta apakah sudah menjadi alias. */
export interface SearchGap {
  keyword: string;
  count: number;
  aliased: boolean;
}

const tidy = (text: string) => text.trim().replace(/\s+/g, ' ');
const fold = (text: string) => tidy(text).toLocaleLowerCase('id');

/**
 * Menggabungkan peringkat `search_empty` dengan alias venue. Kata kunci yang sudah menjadi alias
 * tetap ditampilkan (aliasnya baru berlaku di Visitor setelah publish), hanya ditandai.
 */
export function searchGaps(
  rows: readonly { key: string; count: number }[],
  aliasLists: Iterable<readonly string[]>,
): SearchGap[] {
  const aliased = new Set<string>();
  for (const list of aliasLists) for (const alias of list) aliased.add(fold(alias));
  return rows.map((row) => ({
    keyword: row.key,
    count: row.count,
    aliased: aliased.has(fold(row.key)),
  }));
}

export type AddAliasProblem = 'empty' | 'duplicate' | 'own_name' | AliasProblem;

export type AddAliasResult =
  | { ok: true; aliases: string[] }
  | { ok: false; problem: AddAliasProblem };

/**
 * Alias baru satu sasaran setelah `keyword` ditambahkan. Kata kunci utuh (tidak dipecah di koma
 * seperti isian formulir) karena berasal dari satu pencarian pengunjung.
 */
export function addAliasKeyword(
  existing: readonly string[],
  keyword: string,
  ownName: string,
): AddAliasResult {
  const value = tidy(keyword);
  if (!value) return { ok: false, problem: 'empty' };
  const key = fold(value);
  if (key === fold(ownName)) return { ok: false, problem: 'own_name' };
  if (existing.some((alias) => fold(alias) === key)) return { ok: false, problem: 'duplicate' };
  const aliases = [...existing, value];
  const problem = checkAliases(aliases)[0];
  return problem ? { ok: false, problem } : { ok: true, aliases };
}

export function searchGapsCsv(gaps: readonly SearchGap[], from: string, to: string): string {
  return toCsv([
    ['Periode', from, to],
    [],
    ['Kata kunci', 'Jumlah', 'Sudah alias'],
    ...gaps.map((gap) => [
      neutralizeCsvFormula(gap.keyword),
      String(gap.count),
      gap.aliased ? 'Ya' : 'Belum',
    ]),
  ]);
}
