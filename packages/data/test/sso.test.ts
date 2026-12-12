import { describe, expect, it } from 'vitest';
import { DataError } from '../src/errors';
import { createSsoRepository } from '../src/repositories/sso';
import type { Db } from '../src/supabase';

const USER = '00000000-0000-4000-8000-0000000000aa';
const PROVIDER = 'f5931000-0000-4000-8000-000000000001';

function fakeDb(sso: { data: { url: string } | null; error: unknown }) {
  const domains: string[] = [];
  const db = {
    auth: {
      signInWithSSO: async ({ domain }: { domain: string }) => {
        domains.push(domain);
        return sso;
      },
    },
    rpc: async (name: string) =>
      name === 'sso_accounts_list'
        ? {
            data: [
              {
                user_id: USER,
                provider_id: PROVIDER,
                email: 'sari@kampus.test',
                full_name: 'Sari',
                role: 'editor',
                is_active: true,
                last_sign_in_at: null,
              },
            ],
            error: null,
          }
        : { data: null, error: { code: '42501', message: 'ditolak' } },
  } as unknown as Db;
  return { repo: createSsoRepository(db, 'https://api.klien.test/'), domains };
}

describe('masuk dengan SSO', () => {
  it('memilih penyedia dari domain email', async () => {
    const { repo, domains } = fakeDb({ data: { url: 'https://idp.test/sso' }, error: null });
    await expect(repo.signInUrl(' Sari@Kampus.test ', 'https://admin.test/login')).resolves.toBe(
      'https://idp.test/sso',
    );
    expect(domains).toEqual(['kampus.test']);
  });

  it('bukan email: ditolak tanpa bertanya ke server', async () => {
    const { repo, domains } = fakeDb({ data: null, error: null });
    await expect(repo.signInUrl('sari', '/login')).rejects.toMatchObject({ kind: 'invalid' });
    expect(domains).toEqual([]);
  });

  it('domain tanpa penyedia menyebut domainnya', async () => {
    const { repo } = fakeDb({
      data: null,
      error: { code: 'sso_provider_not_found', status: 404, message: 'No SSO provider' },
    });
    const error = await repo.signInUrl('budi@lain.test', '/login').catch((e: unknown) => e);
    expect(error).toBeInstanceOf(DataError);
    expect(error).toMatchObject({ kind: 'not_found' });
    expect((error as DataError).message).toContain('lain.test');
  });
});

describe('penyedia layanan', () => {
  it('alamat metadata dan ACS dari alamat API', () => {
    expect(fakeDb({ data: null, error: null }).repo.serviceProvider()).toEqual({
      metadataUrl: 'https://api.klien.test/auth/v1/sso/saml/metadata',
      acsUrl: 'https://api.klien.test/auth/v1/sso/saml/acs',
    });
  });
});

describe('akun SSO', () => {
  it('baris sso_accounts_list menjadi tipe data', async () => {
    const { repo } = fakeDb({ data: null, error: null });
    await expect(repo.accounts()).resolves.toEqual([
      {
        userId: USER,
        providerId: PROVIDER,
        email: 'sari@kampus.test',
        fullName: 'Sari',
        role: 'editor',
        isActive: true,
        lastSignInAt: null,
      },
    ]);
  });

  it('penolakan server menjadi DataError', async () => {
    const { repo } = fakeDb({ data: null, error: null });
    await expect(repo.providers()).rejects.toMatchObject({ kind: 'forbidden' });
  });
});
