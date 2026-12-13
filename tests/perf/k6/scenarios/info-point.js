// Info Point (kios): heartbeat tiap 30 detik dan baca penutupan serta event tiap menit, sepanjang
// hari. Satu VU = satu perangkat; kode Info Point dari LOAD_INFO_POINT_CODE.
import { sleep } from 'k6';
import http from 'k6/http';
import { API, anonHeaders, json, liveReads, record, VENUE } from '../lib/http.js';

const CODE = __ENV.LOAD_INFO_POINT_CODE || 'IP-UJI';
// Token perangkat yang sudah dipasangkan; tanpa token heartbeat hanya membaca status.
const TOKEN = __ENV.LOAD_INFO_POINT_TOKEN || '';

function heartbeat() {
  record(
    http.post(
      `${API}/rest/v1/rpc/info_point_heartbeat`,
      JSON.stringify({ p_venue_id: VENUE, p_code: CODE, p_token: TOKEN, p_loaded_version: 0 }),
      { headers: { ...anonHeaders, ...json }, tags: { kind: 'api' } },
    ),
    'heartbeat 200',
  );
}

export function infoPoint() {
  heartbeat();
  sleep(30);
  heartbeat();
  liveReads(anonHeaders);
  sleep(30);
}
