import { describe, expect, it } from 'vitest';
import { checkFloorDuplicateInput, duplicateUnitCode, suggestCodeFind } from '../src';

const CODES = ['GU-GF-001', 'GU-GF-002', 'GU-GF-WC'];
const input = (over: Partial<Parameters<typeof checkFloorDuplicateInput>[0]> = {}) => ({
  name: 'L1',
  level: 1,
  codeFind: 'GF',
  codeReplace: 'L1',
  ...over,
});

describe('duplikasi lantai', () => {
  it('kode unit salinan mengganti setiap kemunculan, peka huruf besar seperti SQL', () => {
    expect(duplicateUnitCode('GU-GF-001', 'GF', 'L1')).toBe('GU-L1-001');
    expect(duplicateUnitCode('GF-GF', 'GF', 'L2')).toBe('L2-L2');
    expect(duplicateUnitCode('gu-gf-001', 'GF', 'L1')).toBe('gu-gf-001');
    expect(duplicateUnitCode('GU-GF-001', '', 'L1')).toBe('GU-GF-001');
  });

  it('menyarankan nama lantai asal bila muncul di semua kode unit', () => {
    expect(suggestCodeFind('GF', CODES)).toBe('GF');
    expect(suggestCodeFind('GF', [...CODES, 'LOBI-1'])).toBe('');
    expect(suggestCodeFind('GF', [])).toBe('');
  });

  it('isian sah: nama, level bulat, dan penggantian yang menghasilkan kode baru', () => {
    expect(checkFloorDuplicateInput(input(), CODES)).toEqual([]);
    expect(checkFloorDuplicateInput(input({ name: ' ', level: 1.5 }), CODES)).toEqual([
      'name_required',
      'level_integer',
    ]);
    expect(checkFloorDuplicateInput(input({ level: 201 }), CODES)).toEqual(['level_integer']);
  });

  it('lantai tanpa unit tidak butuh penggantian kode', () => {
    expect(checkFloorDuplicateInput(input({ codeFind: '' }), [])).toEqual([]);
  });

  it('lantai berisi unit wajib mengganti bagian kode yang ada di kode unitnya', () => {
    expect(checkFloorDuplicateInput(input({ codeFind: '' }), CODES)).toEqual([
      'code_find_required',
    ]);
    expect(checkFloorDuplicateInput(input({ codeFind: 'L5' }), CODES)).toEqual([
      'code_find_missing',
    ]);
  });

  it('menolak kode salinan yang kembar, kosong, atau sama dengan kode asal', () => {
    expect(checkFloorDuplicateInput(input({ codeReplace: 'GF' }), CODES)).toEqual([
      'code_duplicate',
    ]);
    expect(
      checkFloorDuplicateInput(input({ codeFind: 'GF-00', codeReplace: '' }), [
        'GU-GF-001',
        'GU-1',
      ]),
    ).toEqual(['code_duplicate']);
    expect(checkFloorDuplicateInput(input({ codeFind: 'WC', codeReplace: '' }), ['WC'])).toEqual([
      'code_duplicate',
    ]);
    // Kode unit unik tanpa membedakan huruf besar, sama dengan indeks unik di database.
    expect(
      checkFloorDuplicateInput(input({ codeFind: 'GF', codeReplace: 'l1' }), [
        'GU-GF-1',
        'GU-L1-1',
      ]),
    ).toEqual(['code_duplicate']);
  });
});
