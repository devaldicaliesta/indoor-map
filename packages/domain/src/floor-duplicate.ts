import { FLOOR_LEVEL_MAX } from './floor';

/** Isian duplikasi lantai: lantai baru di gedung yang sama, kode unit diganti sebagian. */
export interface FloorDuplicateInput {
  name: string;
  level: number;
  /** Bagian kode unit yang diganti, mis. "GF" pada "GU-GF-001". */
  codeFind: string;
  codeReplace: string;
}

export type FloorDuplicateProblem =
  | 'name_required'
  | 'level_integer'
  | 'code_find_required'
  | 'code_find_missing'
  | 'code_duplicate';

/** Kode unit di lantai salinan. Setiap kemunculan diganti, sama dengan `replace()` di SQL. */
export function duplicateUnitCode(code: string, find: string, replace: string): string {
  return find ? code.split(find).join(replace) : code;
}

/**
 * Bagian kode yang paling mungkin menandai lantai: nama lantai asal bila muncul di semua kode
 * unitnya (pola umum seperti GU-GF-001), selain itu kosong agar Admin mengisinya sendiri.
 */
export function suggestCodeFind(floorName: string, unitCodes: readonly string[]): string {
  const name = floorName.trim();
  return name && unitCodes.length > 0 && unitCodes.every((code) => code.includes(name)) ? name : '';
}

/**
 * Pemeriksaan di Admin sebelum dikirim. Bentrok dengan kode unit lantai lain diperiksa server
 * (`duplicate_floor`), karena Admin tidak memuat kode unit seluruh venue.
 */
export function checkFloorDuplicateInput(
  input: FloorDuplicateInput,
  unitCodes: readonly string[],
): FloorDuplicateProblem[] {
  const problems: FloorDuplicateProblem[] = [];
  if (!input.name.trim()) problems.push('name_required');
  if (!Number.isInteger(input.level) || Math.abs(input.level) > FLOOR_LEVEL_MAX) {
    problems.push('level_integer');
  }
  if (unitCodes.length === 0) return problems;
  if (!input.codeFind) {
    problems.push('code_find_required');
    return problems;
  }
  if (!unitCodes.some((code) => code.includes(input.codeFind))) {
    problems.push('code_find_missing');
    return problems;
  }
  const copies = unitCodes.map((code) =>
    duplicateUnitCode(code, input.codeFind, input.codeReplace).toLowerCase(),
  );
  const originals = new Set(unitCodes.map((code) => code.toLowerCase()));
  if (
    new Set(copies).size < copies.length ||
    copies.some((code) => !code.trim() || originals.has(code))
  ) {
    problems.push('code_duplicate');
  }
  return problems;
}
