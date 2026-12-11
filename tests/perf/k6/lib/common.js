// Nilai bersama semua skenario k6: alamat, kunci, data uji, dan pembantu permintaan.
// Diisi dari variabel lingkungan LOAD_* (lihat tests/perf/README.md).
import { check } from 'k6';
import http from 'k6/http';

export const API = __ENV.LOAD_API_URL;
export const VISITOR = __ENV.LOAD_VISITOR_URL;
export const ANON = __ENV.LOAD_ANON_KEY;
export const VENUE = __ENV.LOAD_VENUE_ID;
export const LOCATION = __ENV.LOAD_LOCATION_ID;
export const INFO_POINT_VENUE = __ENV.LOAD_INFO_POINT_VENUE_ID || VENUE;
export const INFO_POINT_CODE = __ENV.LOAD_INFO_POINT_CODE;
export const API_KEY = __ENV.LOAD_API_KEY;

export const anonHeaders = { apikey: ANON, Authorization: `Bearer ${ANON}` };
export const gzip = { 'Accept-Encoding': 'gzip, zstd' };

/** Galat 503 dari gateway saat layanan penuh membawa pesan ini (deploy/Caddyfile). */
export const BUSY_CODE = 'server_busy';

/** Ambang umum (NFR-CAP-01 dan T-503), dipakai profil normal ke bawah. */
export const NORMAL_THRESHOLDS = {
  http_req_failed: ['rate<0.01'],
  'http_req_duration{kind:api}': ['p(95)<1000'],
  'http_req_duration{kind:page}': ['p(95)<1000'],
  'http_req_duration{kind:asset}': ['p(95)<2000'],
  'http_req_duration{kind:snapshot}': ['p(95)<2000'],
  'http_req_duration{kind:graph}': ['p(95)<5000'],
  'http_req_duration{kind:table}': ['p(95)<1000'],
  'http_req_duration{kind:analytics}': ['p(95)<1000'],
  'http_req_duration{kind:heartbeat}': ['p(95)<1000'],
};

/**
 * Ambang longgar yang hanya membuat k6 melaporkan p95 per jenis permintaan di ringkasan
 * (k6 hanya mencetak sub-metrik yang punya ambang).
 */
export const LATENCY_REPORT = Object.fromEntries(
  ['page', 'asset', 'snapshot', 'graph', 'api', 'analytics', 'heartbeat', 'table', 'login'].map(
    (kind) => [`http_req_duration{kind:${kind}}`, ['p(95)<600000']],
  ),
);

/** Masuk sekali di awal sebagai Admin uji; token dibagi semua VU Admin. */
export function signIn() {
  const login = http.post(
    `${API}/auth/v1/token?grant_type=password`,
    JSON.stringify({ email: __ENV.LOAD_EMAIL, password: __ENV.LOAD_PASSWORD }),
    { headers: { apikey: ANON, 'Content-Type': 'application/json' }, tags: { kind: 'login' } },
  );
  check(login, { 'admin masuk': (r) => r.status === 200 });
  return { token: login.json('access_token') };
}

export function userHeaders(token) {
  return { apikey: ANON, Authorization: `Bearer ${token}`, ...gzip };
}

/** Status 503 dengan pesan "server sedang sibuk" dari gateway: penolakan rapi, bukan mati. */
export function isBusy(res) {
  return res.status === 503 && String(res.body ?? '').includes(BUSY_CODE);
}

/** Jeda acak min–max detik, seperti pengguna sungguhan. */
export function think(min, max) {
  return min + Math.random() * (max - min);
}
