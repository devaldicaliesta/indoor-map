// Bersama semua skenario: alamat dari variabel LOAD_*, header, dan pencatat respons.
import { check } from 'k6';
import http from 'k6/http';
import { Counter, Rate } from 'k6/metrics';

export const API = __ENV.LOAD_API_URL;
export const VISITOR = __ENV.LOAD_VISITOR_URL;
export const ANON = __ENV.LOAD_ANON_KEY;
export const VENUE = __ENV.LOAD_VENUE_ID;
export const LOCATION = __ENV.LOAD_LOCATION_ID;

export const gzip = { 'Accept-Encoding': 'gzip, zstd' };
export const anonHeaders = { apikey: ANON, Authorization: `Bearer ${ANON}`, ...gzip };
export const userHeaders = (token) => ({ apikey: ANON, Authorization: `Bearer ${token}`, ...gzip });
export const json = { 'Content-Type': 'application/json' };

/** Ditolak gateway dengan 503 "server sedang sibuk": penolakan rapi, bukan galat. */
export const busy = new Counter('busy_rejections');
/** Galat selain penolakan rapi: 5xx lain, putus, atau habis waktu. Harus tetap ≈ 0. */
export const unexpected = new Rate('unexpected_failures');

/** Catat satu respons: sukses (`ok`), penolakan sibuk, atau galat tak terduga. */
export function record(res, name, ok = (r) => r.status >= 200 && r.status < 300) {
  const isBusy = res.status === 503 && String(res.body ?? '').includes('SERVER_BUSY');
  if (isBusy) busy.add(1);
  unexpected.add(!isBusy && !ok(res));
  check(res, { [name]: ok });
  return res;
}

/** Masuk Admin dengan email dan password (Supabase Auth). */
export function login(email, password) {
  const res = http.post(
    `${API}/auth/v1/token?grant_type=password`,
    JSON.stringify({ email, password }),
    {
      headers: { apikey: ANON, ...json },
      tags: { kind: 'login' },
    },
  );
  record(res, 'masuk 200', (r) => r.status === 200);
  return res.status === 200 ? res.json('access_token') : null;
}

/** Token Admin untuk skenario Admin, dibuat sekali di `setup()` profil. */
export function setupAdmin() {
  return { token: login(__ENV.LOAD_EMAIL, __ENV.LOAD_PASSWORD) };
}

// Sama dengan kolom yang dibaca Visitor (packages/data, events.listCurrent).
const EVENT_COLUMNS =
  'id,venue_id,kind,status,title_id,title_en,summary_id,summary_en,description_id,description_en,' +
  'image_path,link_url,starts_at,ends_at,repeat,repeat_until,last_ends_at,floor_id,geom,' +
  'event_locations(location_id)';

/** Penutupan dan event yang sedang berlaku: dibaca Visitor dan Info Point tiap menit. */
export function liveReads(headers) {
  const now = new Date().toISOString();
  record(
    http.get(
      `${API}/rest/v1/closures?select=id,feature_id,edge_id,connector_id,reason,starts_at,ends_at&venue_id=eq.${VENUE}&or=(ends_at.is.null,ends_at.gt."${now}")&order=starts_at,id`,
      { headers, tags: { kind: 'api' } },
    ),
    'penutupan 200',
  );
  record(
    http.get(
      `${API}/rest/v1/events?select=${EVENT_COLUMNS}&venue_id=eq.${VENUE}&status=eq.active&last_ends_at=gt.${now}&order=starts_at,id`,
      { headers, tags: { kind: 'api' } },
    ),
    'event 200',
  );
}
