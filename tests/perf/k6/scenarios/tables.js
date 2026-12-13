// Admin di tabel server (T-503): cari, filter, dan pindah halaman di Lokasi, Penutupan, Riwayat
// publish, dan Log audit, dengan jumlah total seperti `listPage` Admin.
import { check, sleep } from 'k6';
import http from 'k6/http';
import { ANON, API, adminToken, gzip, VENUE } from '../lib/common.js';

const LOCATION_COLUMNS =
  'id,venue_id,location_type_id,code,name,description,logo_path,photo_paths,status,custom_fields,opening_date,' +
  'opening_hours(weekday,special_date,opens_at,closes_at,is_closed),location_categories(category_id),' +
  'location_units(feature_id,is_primary,features(unit_code,floor_id,floors(name,building_id,buildings!floors_building_same_venue(name))))';
const QUERIES = ['', 'lab', 'poli', 'kafe', 'toilet', 'gf-'];

/**
 * Satu halaman (25 baris) tabel server beserta jumlah totalnya, seperti `listPage` Admin.
 * Mengembalikan total dari `Content-Range` (`0-24/123`).
 */
function tablePage(data, fn, args, select, order, page) {
  const offset = (page - 1) * 25;
  const res = http.post(
    `${API}/rest/v1/rpc/${fn}?select=${encodeURIComponent(select)}&order=${order}&offset=${offset}&limit=25`,
    JSON.stringify(args),
    {
      headers: {
        apikey: ANON,
        Authorization: `Bearer ${adminToken(data)}`,
        'Content-Type': 'application/json',
        Prefer: 'count=exact',
        ...gzip,
      },
      tags: { kind: 'table' },
    },
  );
  check(res, { [`${fn} 200`]: (r) => r.status === 200 || r.status === 206 });
  return Number(String(res.headers['Content-Range'] ?? '').split('/')[1] ?? 0);
}

/** Admin di tabel server: cari, tambah filter, pindah halaman, lalu tabel lain. */
export function tables(data) {
  const q = QUERIES[Math.floor(Math.random() * QUERIES.length)];
  const locations = {
    p_venue_id: VENUE,
    p_query: q,
    p_statuses: [],
    p_category_id: null,
    p_type_id: null,
    p_building: null,
    p_floor_id: null,
    p_unlinked_only: false,
  };
  tablePage(data, 'search_locations', locations, LOCATION_COLUMNS, 'name.asc,id.asc', 1);
  sleep(1 + Math.random());
  const active = { ...locations, p_statuses: ['active'] };
  const total = tablePage(data, 'search_locations', active, LOCATION_COLUMNS, 'name.asc,id.asc', 1);
  sleep(1 + Math.random());
  // Halaman berikutnya hanya ada bila hasilnya lebih dari satu halaman (seperti tombol Admin).
  if (total > 25) {
    tablePage(data, 'search_locations', active, LOCATION_COLUMNS, 'name.asc,id.asc', 2);
    sleep(1 + Math.random());
  }
  const period = { p_from: null, p_to: null, p_time_zone: 'Asia/Jakarta' };
  tablePage(
    data,
    'search_closures',
    { p_venue_id: VENUE, p_query: '', p_states: ['active', 'scheduled'], ...period },
    'id,feature_id,edge_id,connector_id,reason,starts_at,ends_at',
    'starts_at.desc,id.asc',
    1,
  );
  tablePage(
    data,
    'search_publications',
    { p_venue_id: VENUE, p_query: '', ...period },
    'version,published_at,notes,origin,source_version,is_active',
    'version.desc',
    1,
  );
  tablePage(
    data,
    'search_audit_events',
    { p_query: q, p_actions: null, p_user_id: null, ...period },
    'id,occurred_at,action,user_id,entity,entity_id,details',
    'occurred_at.desc,id.desc',
    1,
  );
  sleep(2 + Math.random() * 3);
}
