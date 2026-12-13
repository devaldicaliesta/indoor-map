// Layar Info Point: heartbeat tiap 30 detik (T-561) dan event/promosi tiap menit (T-583).
import { check, sleep } from 'k6';
import exec from 'k6/execution';
import http from 'k6/http';
import { API, anonHeaders, gzip, INFO_POINT_CODE, INFO_POINT_VENUE } from '../lib/common.js';

// Perangkat berpasangan (kode + token) dari run.sh; tanpa itu semua VU memakai satu kode tanpa
// token, sehingga heartbeat hanya dibaca dan tidak mencatat status perangkat.
const DEVICES = JSON.parse(__ENV.LOAD_INFO_POINT_DEVICES || '[]');

// Nomor VU berlaku untuk seluruh uji dan tidak berurutan per skenario, jadi perangkat dibagi
// menurut urutan iterasi skenario: setiap N iterasi berturut-turut memakai N perangkat berbeda.
function device() {
  if (!DEVICES.length) return { code: INFO_POINT_CODE, token: '' };
  return DEVICES[exec.scenario.iterationInTest % DEVICES.length];
}

function heartbeat({ code, token }) {
  const res = http.post(
    `${API}/rest/v1/rpc/info_point_heartbeat`,
    JSON.stringify({
      p_venue_id: INFO_POINT_VENUE,
      p_code: code,
      p_token: token,
      p_loaded_version: 1,
    }),
    {
      headers: { ...anonHeaders, 'Content-Type': 'application/json' },
      tags: { kind: 'heartbeat' },
    },
  );
  check(res, { 'heartbeat 200': (r) => r.status === 200 });
  if (token) check(res, { 'perangkat dikenali': (r) => r.json('0.status') === 'paired' });
}

/** Satu menit layar Info Point: dua heartbeat dan satu pembacaan event. */
export function infoPoint() {
  const screen = device();
  heartbeat(screen);
  const now = new Date().toISOString();
  const events = http.get(
    `${API}/rest/v1/events?select=id,kind,title_id,image_path,starts_at,ends_at&venue_id=eq.${INFO_POINT_VENUE}&status=eq.active&last_ends_at=gt.${now}`,
    { headers: { ...anonHeaders, ...gzip }, tags: { kind: 'api', name: 'events' } },
  );
  check(events, { 'event 200': (r) => r.status === 200 });
  sleep(30);
  heartbeat(screen);
  sleep(30);
}
