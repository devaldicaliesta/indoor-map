// Pengunjung Visitor di HP: membuka peta, lalu tinggal beberapa menit sambil membaca penutupan
// dan event tiap menit (T-216, T-582) dan mengirim analitik (T-591) beserta ruas rute (T-621b),
// seperti aplikasi sungguhan.
import { check, sleep } from 'k6';
import http from 'k6/http';
import { Rate } from 'k6/metrics';
import { ANON, API, anonHeaders, gzip, isBusy, think, VENUE, VISITOR } from '../lib/common.js';

const STAY_MINUTES = Number(__ENV.LOAD_VISITOR_STAY_MIN || 3);
// Sebagian pengunjung pernah membuka peta: aset dari service worker, snapshot divalidasi ETag.
const RETURNING_RATIO = Number(__ENV.LOAD_RETURNING_RATIO || 0.5);
const ASSET = /(?:src|href)="(\/assets\/[^"]+\.(?:js|css))"/g;

const analyticsLimited = new Rate('analytics_rate_limited');

const snapshotUrl = (path) => `${API}/storage/v1/object/public/snapshots/${VENUE}/${path}`;

function assetsOf(html) {
  return [...String(html ?? '').matchAll(ASSET)].map((m) => m[1]);
}

/** Halaman dan bundel utama; pengunjung lama mendapatkannya dari cache service worker. */
function openPage(returning) {
  if (returning) return;
  const page = http.get(`${VISITOR}/v/${VENUE}`, { headers: gzip, tags: { kind: 'page' } });
  check(page, { 'halaman 200': (r) => r.status === 200 });
  const assets = assetsOf(page.body).map((path) => [
    'GET',
    `${VISITOR}${path}`,
    null,
    { headers: gzip, tags: { kind: 'asset' }, responseType: 'none' },
  ]);
  if (assets.length) {
    for (const res of http.batch(assets)) check(res, { 'aset 200': (r) => r.status === 200 });
  }
}

/** `latest.json` lalu graf terpisah (snapshot ringan T-412). */
function loadSnapshot(returning, etag) {
  const headers = returning && etag ? { ...gzip, 'If-None-Match': etag } : gzip;
  const snapshot = http.get(snapshotUrl('latest.json'), { headers, tags: { kind: 'snapshot' } });
  check(snapshot, {
    'snapshot 200/304': (r) => r.status === 200 || r.status === 304,
    'tidak sibuk': (r) => !isBusy(r),
  });
  // Pengunjung lama sudah menyimpan graf versi ini (CacheFirst).
  if (returning || snapshot.status !== 200) return;
  const graphPath = snapshot.json('graphPath');
  if (!graphPath) return;
  // Isi graf (±6 MB) tidak dibaca; tanpa disimpan, k6 sanggup menjalankan ribuan VU.
  const graph = http.get(snapshotUrl(graphPath), {
    headers: gzip,
    tags: { kind: 'graph' },
    responseType: 'none',
  });
  check(graph, { 'graf 200': (r) => r.status === 200 });
}

function liveReads() {
  const now = new Date().toISOString();
  const headers = { ...anonHeaders, ...gzip };
  const [closures, events] = http.batch([
    [
      'GET',
      `${API}/rest/v1/closures?select=id,feature_id,edge_id,connector_id,reason,starts_at,ends_at&venue_id=eq.${VENUE}&or=(ends_at.is.null,ends_at.gt."${now}")&order=starts_at,id`,
      null,
      { headers, tags: { kind: 'api', name: 'closures' } },
    ],
    [
      'GET',
      `${API}/rest/v1/events?select=id,kind,status,title_id,title_en,starts_at,ends_at,repeat,last_ends_at,floor_id,event_locations(location_id)&venue_id=eq.${VENUE}&status=eq.active&last_ends_at=gt.${now}&order=starts_at,id`,
      null,
      { headers, tags: { kind: 'api', name: 'events' } },
    ],
  ]);
  check(closures, { 'penutupan 200': (r) => r.status === 200 });
  check(events, { 'event 200': (r) => r.status === 200 });
}

const context = { source: 'direct', sourceRef: null, language: 'id', device: 'mobile' };

// Ruas sintetis dari kumpulan kecil: rute pengunjung berbagi ruas populer, sehingga penambahan
// hitungan di `analytics_edge_daily` saling menunggu di baris yang sama seperti di venue
// sungguhan. Tanpa fitur lisensi `crowd_insights`, server mengabaikan ruasnya.
const EDGE_POOL = 500;
const ROUTE_EDGES = 40;
const syntheticId = (n) => `0a9b3f6e-1c2d-4e5f-8a9b-${String(n).padStart(12, '0')}`;

function routeEvent() {
  const first = Math.floor(Math.random() * (EDGE_POOL - ROUTE_EDGES));
  return {
    ...context,
    kind: 'route',
    targetKind: 'location',
    targetId: syntheticId(EDGE_POOL + first),
    originKind: 'point',
    originRef: null,
    routeEdges: Array.from({ length: ROUTE_EDGES }, (_, i) => syntheticId(first + i)),
    snapshotVersion: 1,
  };
}

function sendAnalytics(events) {
  const res = http.post(
    `${API}/functions/v1/analytics`,
    JSON.stringify({ venueId: VENUE, events }),
    {
      headers: {
        apikey: ANON,
        Authorization: `Bearer ${ANON}`,
        'Content-Type': 'application/json',
      },
      tags: { kind: 'analytics' },
      responseCallback: http.expectedStatuses(202, 429),
    },
  );
  // 429 = batas laju per IP (ANALYTICS_RATE_PER_MINUTE): semua VU k6 berasal dari satu IP,
  // sehingga di atas ±600 kiriman per menit penolakan ini wajar dan dihitung terpisah.
  analyticsLimited.add(res.status === 429);
  check(res, {
    'analitik diterima': (r) =>
      r.status === 429 || (r.status === 202 && r.json('accepted') === events.length),
  });
}

export function setupVisitor() {
  const res = http.get(snapshotUrl('latest.json'), { headers: gzip });
  return { etag: res.headers.Etag || res.headers.ETag || '' };
}

export function visitor(data) {
  const returning = Math.random() < RETURNING_RATIO;
  openPage(returning);
  loadSnapshot(returning, data?.etag);
  liveReads();
  sendAnalytics([{ ...context, kind: 'visit' }]);
  for (let minute = 0; minute < STAY_MINUTES; minute += 1) {
    sleep(think(50, 70));
    liveReads();
    sendAnalytics([
      { ...context, kind: 'search', query: 'toilet', resultCount: 3 },
      routeEvent(),
    ]);
  }
}
