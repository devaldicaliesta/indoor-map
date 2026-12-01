import { describe, expect, it } from 'vitest';
import { ACCESS_GROUP_NAME_MAX, accessGroupName, isRestrictableKind } from '../src';

describe('nama kelompok akses', () => {
  it('dirapikan: spasi di tepi dan spasi ganda', () => {
    expect(accessGroupName('  Staf   Keamanan ')).toEqual({ name: 'Staf Keamanan' });
  });

  it('kosong atau terlalu panjang ditolak dengan pesan', () => {
    expect(accessGroupName('   ')).toEqual({ error: 'Nama kelompok wajib diisi.' });
    expect(accessGroupName('a'.repeat(ACCESS_GROUP_NAME_MAX))).toEqual({
      name: 'a'.repeat(ACCESS_GROUP_NAME_MAX),
    });
    expect(accessGroupName('a'.repeat(ACCESS_GROUP_NAME_MAX + 1))).toEqual({
      error: `Nama kelompok paling banyak ${ACCESS_GROUP_NAME_MAX} karakter.`,
    });
  });
});

describe('area terbatas', () => {
  it('hanya koridor dan pintu', () => {
    expect(['corridor', 'door', 'unit', 'facility'].map(isRestrictableKind)).toEqual([
      true,
      true,
      false,
      false,
    ]);
  });
});
