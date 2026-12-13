// Sistem klien lewat API integrasi (T-593): baca lokasi lalu upsert satu batch.
// Hanya berjalan bila LOAD_API_KEY diisi (kunci dari menu Integrasi, izin locations:read/write).
import { check, sleep } from 'k6';
import http from 'k6/http';
import { API, API_KEY, VENUE } from '../lib/common.js';

const BATCH = Number(__ENV.LOAD_API_BATCH || 200);
// Lokasi baru butuh nama tipe lokasi venue; "Lokasi" adalah tipe bawaan setiap venue baru.
const TYPE = __ENV.LOAD_API_LOCATION_TYPE || 'Lokasi';

export function integration() {
  const headers = { Authorization: `Bearer ${API_KEY}`, 'Content-Type': 'application/json' };
  const base = `${API}/functions/v1/api/v1/venues/${VENUE}/locations`;
  const list = http.get(base, { headers, tags: { kind: 'api', name: 'integration-read' } });
  check(list, { 'API baca 200': (r) => r.status === 200 });
  const rows = Array.from({ length: BATCH }, (_, i) => ({
    // Kode unik per iterasi: 10 iterasi × 200 = 2.000 lokasi berbeda (TC-LOAD-12).
    code: `K6-${__VU}-${__ITER}-${i}`,
    name: `Lokasi uji ${__VU}-${__ITER}-${i}`,
    type: TYPE,
    status: 'active',
  }));
  const upsert = http.put(base, JSON.stringify({ locations: rows }), {
    headers,
    tags: { kind: 'api', name: 'integration-upsert' },
    timeout: '60s',
  });
  check(upsert, { 'API upsert 200': (r) => r.status === 200 });
  sleep(5);
}
