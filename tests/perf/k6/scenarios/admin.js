// Admin bekerja: daftar venue, fitur satu lantai, lokasi, lalu menyimpan deskripsi lokasi.
import { check, sleep } from 'k6';
import http from 'k6/http';
import { API, adminToken, LOCATION, think, userHeaders, VENUE } from '../lib/common.js';

export function admin(data) {
  const headers = userHeaders(adminToken(data));
  const api = { headers, tags: { kind: 'api' } };
  check(http.get(`${API}/rest/v1/venues?select=id,name`, api), {
    'venue 200': (r) => r.status === 200,
  });
  const floors = http.get(`${API}/rest/v1/floors?select=id&venue_id=eq.${VENUE}&limit=1`, api);
  const floor = floors.json('0.id');
  check(http.get(`${API}/rest/v1/features?select=id,kind,geom&floor_id=eq.${floor}`, api), {
    'fitur 200': (r) => r.status === 200,
  });
  check(http.get(`${API}/rest/v1/locations?select=id,name&venue_id=eq.${VENUE}&limit=100`, api), {
    'lokasi 200': (r) => r.status === 200,
  });
  const saved = http.patch(
    `${API}/rest/v1/locations?id=eq.${LOCATION}`,
    JSON.stringify({ description: `Uji beban ${Date.now()}` }),
    { headers: { ...headers, 'Content-Type': 'application/json' }, tags: { kind: 'api' } },
  );
  check(saved, { 'simpan 204': (r) => r.status === 204 });
  sleep(think(3, 7));
}
