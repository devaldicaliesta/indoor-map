// Admin masuk di awal jam kerja (TC-LOAD-13): password lalu muat profil.
import { check, sleep } from 'k6';
import http from 'k6/http';
import { ANON, API } from '../lib/common.js';

export function login() {
  const res = http.post(
    `${API}/auth/v1/token?grant_type=password`,
    JSON.stringify({ email: __ENV.LOAD_EMAIL, password: __ENV.LOAD_PASSWORD }),
    { headers: { apikey: ANON, 'Content-Type': 'application/json' }, tags: { kind: 'login' } },
  );
  check(res, { 'masuk 200': (r) => r.status === 200 });
  const token = res.json('access_token');
  const profile = http.get(`${API}/rest/v1/profiles?select=user_id,role&limit=1`, {
    headers: { apikey: ANON, Authorization: `Bearer ${token}` },
    tags: { kind: 'login' },
  });
  check(profile, { 'profil 200': (r) => r.status === 200 });
  sleep(1);
}
