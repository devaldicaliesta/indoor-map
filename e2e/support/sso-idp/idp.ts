// IdP uji T-592b (start.sh): Keycloak realm `kampus` membaca direktori OpenLDAP (people.ldif).
import type { Browser, Page } from '@playwright/test';
import { sql } from '../license';

export const SSO_DOMAIN = 'kampus.test';

/** Password akun direktori `sari` dan `budi` di people.ldif. */
const IDP_PASSWORD = 'SandiDirektori-2026';

const IDP_METADATA_URL = 'http://idp.panduarah.test:8180/realms/kampus/protocol/saml/descriptor';

/** Metadata SAML IdP uji; gagal dengan petunjuk bila IdP belum dijalankan. */
export async function idpMetadata(): Promise<string> {
  const response = await fetch(IDP_METADATA_URL).catch(() => null);
  if (!response?.ok) {
    throw new Error(
      `IdP uji tidak berjalan (${IDP_METADATA_URL}). Jalankan e2e/support/sso-idp/start.sh.`,
    );
  }
  return response.text();
}

export function removeSsoData() {
  sql(`delete from auth.users where email like '%@${SSO_DOMAIN}';
       delete from auth.sso_providers where id in
         (select sso_provider_id from auth.sso_domains where domain = '${SSO_DOMAIN}')`);
}

/** Halaman masuk IdP: akun direktori LDAP, lalu IdP mengirim browser kembali ke aplikasi. */
export async function fillIdpLogin(page: Page, uid: string, atIdp?: (page: Page) => Promise<void>) {
  await page.waitForURL(/\/realms\/kampus\//);
  await page.locator('#username').fill(uid);
  await page.locator('#password').fill(IDP_PASSWORD);
  await atIdp?.(page);
  await page.locator('#kc-login').click();
}

/** Masuk lewat SSO di konteks baru: Admin → IdP (akun direktori LDAP) → kembali ke Admin. */
export async function ssoSignIn(
  browser: Browser,
  email: string,
  uid: string,
  atIdp?: (page: Page) => Promise<void>,
) {
  const page = await (await browser.newContext()).newPage();
  await page.goto('/login');
  await page.getByRole('button', { name: 'Masuk dengan SSO' }).click();
  await page.getByLabel('Email kantor').fill(email);
  await page.getByRole('button', { name: 'Lanjut ke SSO' }).click();
  await fillIdpLogin(page, uid, atIdp);
  return page;
}
