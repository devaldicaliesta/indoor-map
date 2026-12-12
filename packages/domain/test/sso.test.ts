import { describe, expect, it } from 'vitest';
import {
  parseSsoDomains,
  SSO_MAX_DOMAINS,
  ssoEmailDomain,
  ssoMetadataProblem,
  ssoRedirectError,
} from '../src/sso';

describe('ssoEmailDomain', () => {
  it('mengambil domain email dalam huruf kecil', () => {
    expect(ssoEmailDomain('  Sari@Kampus.AC.id ')).toBe('kampus.ac.id');
  });

  it('menolak isian yang bukan email', () => {
    expect(ssoEmailDomain('sari')).toBeNull();
    expect(ssoEmailDomain('sari@kampus')).toBeNull();
    expect(ssoEmailDomain('sari@kam pus.id')).toBeNull();
    expect(ssoEmailDomain('a@b@kampus.id')).toBeNull();
  });
});

describe('parseSsoDomains', () => {
  it('memisah koma, spasi, dan baris; menormalkan dan membuang duplikat', () => {
    expect(parseSsoDomains('Kampus.ac.id, staf.kampus.ac.id\n@kampus.ac.id')).toEqual({
      ok: true,
      domains: ['kampus.ac.id', 'staf.kampus.ac.id'],
    });
  });

  it('menerima daftar dari Edge Function', () => {
    expect(parseSsoDomains(['RS.co.id'])).toEqual({ ok: true, domains: ['rs.co.id'] });
  });

  it('menolak isian kosong dan terlalu banyak domain', () => {
    expect(parseSsoDomains(' , ').ok).toBe(false);
    const many = Array.from({ length: SSO_MAX_DOMAINS + 1 }, (_, i) => `d${i}.test`);
    expect(parseSsoDomains(many).ok).toBe(false);
  });

  it('menyebut domain yang tidak sah', () => {
    expect(parseSsoDomains('kampus.ac.id, localhost')).toEqual({
      ok: false,
      message: 'Domain email "localhost" tidak sah.',
    });
    expect(parseSsoDomains(['-a.test']).ok).toBe(false);
  });
});

describe('ssoMetadataProblem', () => {
  it('menerima metadata yang memuat EntityDescriptor', () => {
    expect(ssoMetadataProblem('<md:EntityDescriptor entityID="x"/>')).toBeNull();
  });

  it('menolak isian lain dan metadata yang terlalu besar', () => {
    expect(ssoMetadataProblem('https://idp.test/metadata')).toMatch(/Tempel metadata/);
    expect(ssoMetadataProblem(`<EntityDescriptor>${'a'.repeat(256 * 1024)}`)).toMatch(/terlalu/);
  });
});

describe('ssoRedirectError', () => {
  it('tanpa galat bila alamat bersih', () => {
    expect(ssoRedirectError('')).toBeNull();
    expect(ssoRedirectError('?tab=sso')).toBeNull();
  });

  it('akun yang belum didaftarkan Super Admin', () => {
    const search =
      '?error=access_denied&error_code=signup_disabled&error_description=Signups+not+allowed';
    expect(ssoRedirectError(search)).toMatch(/belum didaftarkan/);
  });

  it('galat lain memakai pesan umum', () => {
    expect(ssoRedirectError('?error=server_error')).toMatch(/Masuk lewat SSO gagal/);
  });
});
