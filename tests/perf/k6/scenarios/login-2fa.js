// Admin masuk di awal jam kerja dengan verifikasi dua langkah (TC-LOAD-13), lewat password atau
// lewat SSO (SAML), dengan permintaan yang sama seperti Admin: masuk → status 2FA → kode → profil.
// Akun dan IdP uji disiapkan `playwright test --project=logins`.
import { check, fail } from 'k6';
import exec from 'k6/execution';
import http from 'k6/http';
import { Trend } from 'k6/metrics';
import { ANON, API, userHeaders } from '../lib/common.js';
import { totpCode } from '../lib/totp.js';

const ACCOUNTS = __ENV.LOAD_LOGINS ? JSON.parse(__ENV.LOAD_LOGINS) : null;

/** Dari tombol masuk sampai profil terbaca, seperti yang dirasakan Admin. */
const total = new Trend('login_total', true);
/** Bagian dari `login_total` yang dihabiskan di server PanduArah, tanpa IdP milik klien. */
const server = new Trend('login_server', true);

function post(path, body, token) {
  return http.post(`${API}${path}`, JSON.stringify(body), {
    headers: { ...userHeaders(token ?? ANON), 'Content-Type': 'application/json' },
    tags: { kind: 'login', name: path.replace(/[0-9a-f-]{36}/, ':id') },
  });
}

function passwordSession(email) {
  const res = post('/auth/v1/token?grant_type=password', { email, password: ACCOUNTS.password });
  return { token: res.json('access_token'), ms: res.timings.duration };
}

function ssoSession(email) {
  const start = post('/auth/v1/sso', { domain: email.split('@')[1], skip_http_redirect: true });
  // Cookie sendiri per akun: `setup` memasang semua akun dari satu VU, dan sesi IdP akun sebelumnya
  // akan melewati formulir masuk.
  const idp = { jar: new http.CookieJar(), tags: { kind: 'idp', name: 'idp' } };
  const answer = http.get(start.json('url'), idp).submitForm({
    formSelector: '#kc-form-login',
    fields: { username: email.split('@')[0], password: ACCOUNTS.password },
    params: idp,
  });
  // Jawaban IdP adalah formulir yang dikirim sendiri oleh browser ke alamat ACS.
  const field = (name) => answer.html(`input[name=${name}]`).attr('value') ?? '';
  const acs = http.post(
    `${API}/auth/v1/sso/saml/acs`,
    { SAMLResponse: field('SAMLResponse'), RelayState: field('RelayState') },
    { redirects: 0, tags: { kind: 'login', name: '/auth/v1/sso/saml/acs' } },
  );
  const token = /access_token=([^&]+)/.exec(acs.headers.Location ?? '')?.[1];
  return { token, ms: start.timings.duration + acs.timings.duration };
}

function verify(token, factorId, secret) {
  const challenge = post(`/auth/v1/factors/${factorId}/challenge`, {}, token);
  const res = post(
    `/auth/v1/factors/${factorId}/verify`,
    { challenge_id: challenge.json('id'), code: totpCode(secret) },
    token,
  );
  return { token: res.json('access_token'), ms: challenge.timings.duration + res.timings.duration };
}

const OPEN = { password: passwordSession, sso: ssoSession };

/** Memasang aplikasi autentikator untuk setiap akun uji; dipanggil dari `setup`. */
export function enrollAccounts() {
  const enroll = (path, emails) =>
    emails.map((email) => {
      const { token } = OPEN[path](email);
      const factor = post(
        '/auth/v1/factors',
        { factor_type: 'totp', friendly_name: 'beban' },
        token,
      );
      const [factorId, secret] = [factor.json('id'), factor.json('totp.secret')];
      if (!secret || !verify(token, factorId, secret).token) fail(`2FA ${email} gagal dipasang`);
      return { path, email, factorId, secret };
    });
  return {
    password: enroll('password', ACCOUNTS.passwordLogins),
    sso: enroll('sso', ACCOUNTS.ssoLogins),
  };
}

function login({ path, email, factorId, secret }) {
  const started = Date.now();
  const first = OPEN[path](email);
  const gate = post('/rest/v1/rpc/mfa_status', {}, first.token);
  const second = verify(first.token, factorId, secret);
  const profile = http.get(`${API}/rest/v1/profiles?select=user_id,role&email=eq.${email}`, {
    headers: userHeaders(second.token),
    tags: { kind: 'login', name: '/rest/v1/profiles' },
  });
  total.add(Date.now() - started);
  server.add(first.ms + gate.timings.duration + second.ms + profile.timings.duration);
  check(first, { 'langkah pertama diterima': (s) => Boolean(s.token) });
  check(gate, {
    'server meminta kode 2FA': (r) => r.json('0.has_totp') && r.json('0.aal') === 'aal1',
  });
  check(second, { 'kode 2FA diterima': (s) => Boolean(s.token) });
  check(profile, { 'profil terbaca': (r) => r.json('#') === 1 });
}

const mine = (accounts) => accounts[exec.scenario.iterationInTest % accounts.length];

export const passwordLogin = (accounts) => login(mine(accounts.password));
export const ssoLogin = (accounts) => login(mine(accounts.sso));
/** Separuh lewat SSO, separuh lewat password. */
export const mixedLogin = (accounts) =>
  (exec.scenario.iterationInTest % 2 ? ssoLogin : passwordLogin)(accounts);
