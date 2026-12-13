import { randomUUID } from 'node:crypto';
import { type AppRole, UserIdSchema } from '@indoor/domain';
import { createClient } from '@supabase/supabase-js';
import { afterAll, describe, expect, it } from 'vitest';
import { createRepositories, type DataClient } from '../../src/client';
import type { Database } from '../../src/database.types';
import { DataError } from '../../src/errors';

const url = process.env.SUPABASE_API_URL ?? '';
const anonKey = process.env.SUPABASE_ANON_KEY ?? '';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
const PASSWORD = 'Integrasi-2026!';
const METADATA = `<md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://idp.sso-uji.test"/>`;

const newDb = (key: string) =>
  createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

async function failure(promise: Promise<unknown>): Promise<DataError> {
  const error = await promise.then(
    () => null,
    (reason: unknown) => reason,
  );
  expect(error).toBeInstanceOf(DataError);
  return error as DataError;
}

// Pengaturan SSO hanya Super Admin; penolakan dari server (Edge Function admin-sso dan fungsi SQL),
// bukan dari UI. Penyedia sungguhan dan login SAML diuji E2E T-592b dengan Keycloak.
describe.runIf(url && anonKey && serviceKey)('pengaturan SSO (Supabase lokal)', () => {
  const service = newDb(serviceKey);
  const suffix = randomUUID().slice(0, 8);
  const userIds: string[] = [];

  async function signIn(role: AppRole): Promise<DataClient> {
    const email = `${role}-${suffix}@sso-izin.test`;
    const created = await service.auth.admin.createUser({
      email,
      password: PASSWORD,
      email_confirm: true,
    });
    if (created.error) throw created.error;
    const id = UserIdSchema.parse(created.data.user.id);
    userIds.push(id);
    const insert = await service
      .from('profiles')
      .insert({ user_id: id, full_name: `Uji ${role}`, email, role });
    if (insert.error) throw insert.error;
    const db = newDb(anonKey);
    const session = await db.auth.signInWithPassword({ email, password: PASSWORD });
    if (session.error) throw session.error;
    return createRepositories(db, { url, anonKey });
  }

  afterAll(async () => {
    for (const id of userIds) await service.auth.admin.deleteUser(id);
  });

  it.each(['admin', 'editor'] as const)('%s tidak bisa mengatur SSO', async (role) => {
    const user = await signIn(role);
    const add = await failure(user.sso.addProvider({ metadataXml: METADATA, domains: ['x.test'] }));
    expect(add.kind).toBe('forbidden');
    expect(add.message).toBe('Hanya Super Admin yang bisa mengatur SSO.');
    expect((await failure(user.sso.removeProvider(randomUUID()))).kind).toBe('forbidden');
    expect((await failure(user.sso.providers())).kind).toBe('forbidden');
    expect((await failure(user.sso.accounts())).kind).toBe('forbidden');
    const register = await failure(
      user.sso.registerAccount({
        providerId: randomUUID(),
        email: `x-${suffix}@x.test`,
        fullName: 'X',
        role: 'super_admin',
      }),
    );
    expect(register.kind).toBe('forbidden');
  });

  it('tamu hanya tahu SSO tersedia atau tidak', async () => {
    const guest = createRepositories(newDb(anonKey), { url, anonKey });
    expect(typeof (await guest.sso.loginAvailable())).toBe('boolean');
    expect((await failure(guest.sso.providers())).kind).toBe('forbidden');
  });

  it('Super Admin: metadata tidak sah ditolak sebelum disimpan', async () => {
    const superAdmin = await signIn('super_admin');
    const invalid = await failure(
      superAdmin.sso.addProvider({ metadataXml: 'bukan metadata', domains: ['sso-uji.test'] }),
    );
    expect(invalid.kind).toBe('invalid');
    expect(await superAdmin.sso.providers()).not.toContainEqual(
      expect.objectContaining({ domains: ['sso-uji.test'] }),
    );
  });
});
