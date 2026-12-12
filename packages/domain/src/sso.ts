// Login Admin lewat SSO SAML (T-592b). Dipakai Admin (browser) dan Edge Function `admin-sso`
// (Deno), jadi tanpa zod dan tanpa impor lain.

/** Penyedia SAML seperti yang dibaca dari GoTrue (`sso_providers_list`). */
export interface SsoProvider {
  id: string;
  /** EntityID IdP dari metadata yang ditempel. */
  entityId: string;
  /** Domain email yang diarahkan ke IdP ini saat masuk. */
  domains: string[];
  /** Akun yang didaftarkan Super Admin untuk penyedia ini. */
  accounts: number;
  createdAt: string;
}

export const SSO_MAX_DOMAINS = 20;

/** Metadata IdP biasanya beberapa kB; batas hanya menolak kiriman yang jelas bukan metadata. */
export const SSO_MAX_METADATA_BYTES = 256 * 1024;

const DOMAIN_LABEL = '[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?';
const DOMAIN = new RegExp(`^(?=.{1,253}$)${DOMAIN_LABEL}(?:\\.${DOMAIN_LABEL})+$`);

/** Domain email (huruf kecil) untuk memilih penyedia SSO; `null` bila bukan email. */
export function ssoEmailDomain(email: string): string | null {
  const match = /^[^\s@]+@([^\s@]+)$/.exec(email.trim());
  const domain = match?.[1]?.toLowerCase();
  return domain && DOMAIN.test(domain) ? domain : null;
}

export type SsoDomainsResult = { ok: true; domains: string[] } | { ok: false; message: string };

/** Domain dari isian bebas (pisah koma, spasi, atau baris), dinormalkan dan tanpa duplikat. */
export function parseSsoDomains(input: string | readonly string[]): SsoDomainsResult {
  const parts = typeof input === 'string' ? input.split(/[\s,;]+/) : input;
  const domains = [...new Set(parts.map((d) => d.trim().toLowerCase().replace(/^@/, '')))].filter(
    (d) => d.length > 0,
  );
  if (domains.length === 0 || domains.length > SSO_MAX_DOMAINS) {
    return { ok: false, message: `Isi 1 sampai ${SSO_MAX_DOMAINS} domain email.` };
  }
  const invalid = domains.find((d) => !DOMAIN.test(d));
  if (invalid !== undefined) return { ok: false, message: `Domain email "${invalid}" tidak sah.` };
  return { ok: true, domains };
}

/** Pemeriksaan awal metadata; isi sebenarnya diurai dan diperiksa GoTrue. */
export function ssoMetadataProblem(xml: string): string | null {
  if (!xml.includes('EntityDescriptor')) {
    return 'Tempel metadata XML dari IdP (berisi EntityDescriptor).';
  }
  if (utf8Length(xml) > SSO_MAX_METADATA_BYTES) {
    return 'Metadata IdP terlalu besar (maks. 256 KB).';
  }
  return null;
}

// Paket domain tanpa lib DOM (TextEncoder, URLSearchParams), dan juga diimpor Edge Function Deno.
function utf8Length(text: string): number {
  let bytes = 0;
  for (const char of text) {
    const code = char.codePointAt(0) ?? 0;
    bytes += code < 0x80 ? 1 : code < 0x800 ? 2 : code < 0x10000 ? 3 : 4;
  }
  return bytes;
}

// Kode galat GoTrue hanya huruf dan garis bawah, jadi tidak perlu di-decode.
function queryValue(search: string, name: string): string | null {
  for (const pair of search.replace(/^\?/, '').split('&')) {
    const [key, value] = pair.split('=');
    if (key === name && value) return value;
  }
  return null;
}

/**
 * Pesan untuk galat yang dikembalikan GoTrue setelah IdP. GoTrue mengarahkannya ke Site URL
 * sebagai query (`/?error=access_denied&error_code=signup_disabled`); `null` bila tidak ada galat.
 */
export function ssoRedirectError(search: string): string | null {
  const code = queryValue(search, 'error_code') ?? queryValue(search, 'error');
  if (!code) return null;
  if (code === 'signup_disabled') {
    return 'Akun SSO Anda belum didaftarkan di Admin. Minta Super Admin mendaftarkan email Anda beserta role-nya.';
  }
  return 'Masuk lewat SSO gagal. Coba lagi, atau hubungi Super Admin bila terus terjadi.';
}
