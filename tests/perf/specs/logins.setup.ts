// TC-LOAD-13: 20 akun Admin berpassword dan 20 akun SSO untuk profil k6 `logins`. IdP-nya sama
// dengan E2E SSO (e2e/support/sso-idp/start.sh: Keycloak + OpenLDAP) dan harus sudah berjalan.
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { createDataClient } from '@indoor/data';
import { expect, test } from '@playwright/test';
import { perfEnv } from '../env';

const COUNT = 20;
const DOMAIN = 'kampus.test';
const PREFIX = 'beban-';
const IDP = 'http://idp.panduarah.test:8180';
const REALM_FILE = '../../e2e/support/sso-idp/kampus-realm.json';
const LOCAL_API = 'http://127.0.0.1:54321';
const PEOPLE = 'ou=people,dc=kampus,dc=test';

const names = Array.from({ length: COUNT }, (_, i) => `${PREFIX}${String(i + 1).padStart(2, '0')}`);

function ldapModify(input: string, ...options: string[]) {
  const bind = ['-x', '-D', 'cn=admin,dc=kampus,dc=test', '-w', 'admin-ldap-uji'];
  const args = ['exec', '-i', 'panduarah-sso-ldap', 'ldapmodify', ...bind, ...options];
  execFileSync('docker', args, { input, stdio: ['pipe', 'ignore', 'ignore'] });
}

/**
 * Akun direktori uji dengan password run ini. Akun yang sudah ada hanya diganti password-nya:
 * Keycloak mengingat id entri LDAP dan menolak login akun yang dihapus lalu dibuat lagi.
 */
function preparePeople(password: string) {
  for (const uid of names) {
    const dn = `dn: uid=${uid},${PEOPLE}\n`;
    const person = `objectClass: inetOrgPerson\nuid: ${uid}\ncn: ${uid}\nsn: Uji\nmail: ${uid}@${DOMAIN}\n`;
    try {
      ldapModify(`${dn}${person}`, '-a');
    } catch {
      // Sudah ada dari run sebelumnya.
    }
    ldapModify(`${dn}changetype: modify\nreplace: userPassword\nuserPassword: ${password}\n`);
  }
}

/** Realm uji hanya mengenal Supabase lokal; instalasi lain didaftarkan sebagai klien SAML baru. */
async function registerServiceProvider() {
  const realm = JSON.parse(readFileSync(REALM_FILE, 'utf8')) as { clients: unknown[] };
  const client = JSON.stringify(realm.clients[0]).replaceAll(LOCAL_API, perfEnv.apiUrl);
  const login = await fetch(`${IDP}/realms/master/protocol/openid-connect/token`, {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'password',
      client_id: 'admin-cli',
      username: 'admin',
      password: 'admin-keycloak-uji',
    }),
  });
  const { access_token: token } = (await login.json()) as { access_token: string };
  const created = await fetch(`${IDP}/admin/realms/kampus/clients`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: client,
  });
  // 409: sudah terdaftar dari run sebelumnya.
  expect([201, 409]).toContain(created.status);
}

/** API server dengan kunci service role: akun berpassword dibuat tanpa email undangan. */
async function service(method: string, path: string, body?: unknown): Promise<unknown> {
  const key = process.env.PERF_SERVICE_KEY;
  if (!key) throw new Error('PERF_SERVICE_KEY wajib diisi (lihat tests/perf/README.md).');
  const res = await fetch(`${perfEnv.apiUrl}${path}`, {
    method,
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : null,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path}: ${res.status} ${text}`);
  return text && JSON.parse(text);
}

test('akun Admin uji berpassword dan SSO disiapkan', async () => {
  const data = createDataClient({ url: perfEnv.apiUrl, anonKey: perfEnv.anonKey });
  await data.auth.signIn(perfEnv.email, perfEnv.password);

  const old = await service('GET', `/rest/v1/profiles?select=user_id&email=like.${PREFIX}*`);
  for (const { user_id: id } of old as { user_id: string }[]) {
    await service('DELETE', `/auth/v1/admin/users/${id}`);
  }

  const password = randomBytes(12).toString('base64url');
  preparePeople(password);
  await registerServiceProvider();
  const findProvider = async () =>
    (await data.sso.providers()).find((p) => p.domains.includes(DOMAIN));
  // Didaftarkan ulang: sertifikat IdP uji berganti setiap start.sh dijalankan.
  const stale = await findProvider();
  if (stale) await data.sso.removeProvider(stale.id);
  const metadata = await fetch(`${IDP}/realms/kampus/protocol/saml/descriptor`);
  await data.sso.addProvider({ metadataXml: await metadata.text(), domains: [DOMAIN] });
  const providerId = (await findProvider())?.id;
  if (!providerId) throw new Error(`Penyedia SSO ${DOMAIN} tidak terdaftar.`);

  const accounts = { password, passwordLogins: [] as string[], ssoLogins: [] as string[] };
  for (const name of names) {
    const sso = `${name}@${DOMAIN}`;
    await data.sso.registerAccount({ providerId, email: sso, fullName: name, role: 'editor' });
    accounts.ssoLogins.push(sso);

    const email = `${name}@perf.test`;
    const user = { email, password, email_confirm: true };
    const { id } = (await service('POST', '/auth/v1/admin/users', user)) as { id: string };
    await service('POST', '/rest/v1/profiles', {
      user_id: id,
      full_name: name,
      email,
      role: 'editor',
    });
    accounts.passwordLogins.push(email);
  }
  writeFileSync('results/logins.json', `${JSON.stringify(accounts, null, 2)}\n`);
});
