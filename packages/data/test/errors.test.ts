import { describe, expect, it } from 'vitest';
import { DataError, isTransientError, retryDelayMs, toDataError } from '../src/errors';

// Bentuk error PostgREST seperti yang dikembalikan supabase-js.
const postgrestError = (code: string, message = 'pesan asli') => ({
  code,
  message,
  details: null,
  hint: null,
});

describe('toDataError', () => {
  it.each([
    ['23505', 'conflict'],
    ['23503', 'conflict'],
    ['23514', 'invalid'],
    ['23502', 'invalid'],
    ['22P02', 'invalid'],
    ['22001', 'invalid'],
    ['42501', 'forbidden'],
    ['PGRST116', 'not_found'],
    ['PGRST301', 'forbidden'],
  ])('kode %s menjadi kind %s', (code, kind) => {
    const error = toDataError(postgrestError(code));
    expect(error).toBeInstanceOf(DataError);
    expect(error.kind).toBe(kind);
    expect(error.code).toBe(code);
  });

  it('pelanggaran RLS saat insert menjadi forbidden dengan pesan Bahasa Indonesia', () => {
    const error = toDataError(
      postgrestError('42501', 'new row violates row-level security policy for table "venues"'),
    );
    expect(error.kind).toBe('forbidden');
    expect(error.message).toBe('Anda tidak memiliki izin untuk tindakan ini.');
  });

  it('kode proyek IMxxx menampilkan pesan dari server', () => {
    const error = toDataError(
      postgrestError('IM409', 'Tidak bisa mengubah satu-satunya Super Admin aktif.'),
    );
    expect(error.kind).toBe('conflict');
    expect(error.message).toBe('Tidak bisa mengubah satu-satunya Super Admin aktif.');
  });

  it('menyimpan error asli sebagai cause', () => {
    const original = postgrestError('23505');
    expect(toDataError(original).cause).toBe(original);
  });

  it('kegagalan fetch menjadi network', () => {
    expect(toDataError(new TypeError('Failed to fetch')).kind).toBe('network');
    expect(toDataError({ code: '', message: 'TypeError: fetch failed' }).kind).toBe('network');
  });

  it('status HTTP dari Storage dipetakan (RLS Storage, ukuran berkas)', () => {
    expect(
      toDataError({ statusCode: '403', message: 'new row violates row-level security policy' })
        .kind,
    ).toBe('forbidden');
    const tooLarge = toDataError({ statusCode: '413', message: 'Payload too large' });
    expect(tooLarge.kind).toBe('invalid');
    expect(tooLarge.message).toContain('5 MB');
  });

  it('server sibuk menjadi busy: kode gateway dan status 429/502/503/504', () => {
    const busy = toDataError(postgrestError('SERVER_BUSY', 'Server sedang sibuk'));
    expect(busy.kind).toBe('busy');
    expect(busy.message).toBe('Server sedang sibuk. Coba lagi sebentar lagi.');
    for (const status of [429, 502, 503, 504]) {
      expect(toDataError({ status, message: 'x' }).kind).toBe('busy');
    }
    expect(toDataError({ status: 500, message: 'x' }).kind).toBe('unknown');
  });

  it('error yang tidak dikenal menjadi unknown', () => {
    expect(toDataError(postgrestError('XX000')).kind).toBe('unknown');
    expect(toDataError('teks').kind).toBe('unknown');
  });

  it('DataError diteruskan apa adanya', () => {
    const original = new DataError('conflict');
    expect(toDataError(original)).toBe(original);
  });
});

describe('coba lagi otomatis', () => {
  it('hanya gangguan sementara (jaringan, server sibuk) yang dicoba lagi', () => {
    expect(isTransientError(new DataError('network'))).toBe(true);
    expect(isTransientError(new DataError('busy'))).toBe(true);
    expect(isTransientError(new DataError('forbidden'))).toBe(false);
    expect(isTransientError(new Error('lain'))).toBe(false);
  });

  it('jeda naik dua kali lipat dengan acak setengahnya, paling lama 30 detik', () => {
    expect(retryDelayMs(0, () => 0)).toBe(500);
    expect(retryDelayMs(0, () => 1)).toBe(1000);
    expect(retryDelayMs(3, () => 0)).toBe(4000);
    expect(retryDelayMs(3, () => 1)).toBe(8000);
    expect(retryDelayMs(10, () => 1)).toBe(30_000);
    expect(retryDelayMs(10, () => 0)).toBe(15_000);
  });
});
