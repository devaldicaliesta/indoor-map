// Pengunjung di HP: membuka peta tanpa cache, lalu tetap di halaman beberapa menit. Selama itu
// penutupan dan event dibaca ulang tiap menit dan analitik dikirim per batch (seperti Visitor).
import { sleep } from 'k6';
import http from 'k6/http';
import { API, anonHeaders, gzip, json, liveReads, record, VENUE, VISITOR } from '../lib/http.js';

const STAY_MINUTES = Number(__ENV.LOAD_VISITOR_STAY || 2);
const ANALYTICS = `${API}/functions/v1/analytics`;
// Batas laju analitik per alamat IP (ANALYTICS_RATE_PER_MINUTE) sengaja dibiarkan: 429 di sini
// berarti batasnya bekerja, bukan galat server.
const analyticsAccepted = (r) => r.status === 202 || r.status === 429;

function openMap() {
  record(
    http.get(`${VISITOR}/v/${VENUE}`, { headers: gzip, tags: { kind: 'page' } }),
    'halaman 200',
  );
  const snapshot = record(
    http.get(`${API}/storage/v1/object/public/snapshots/${VENUE}/latest.json`, {
      headers: gzip,
      tags: { kind: 'snapshot' },
    }),
    'snapshot 200',
  );
  record(
    http.get(ANALYTICS, { headers: anonHeaders, tags: { kind: 'api' } }),
    'analitik config 200',
  );
  liveReads(anonHeaders);
  // Graf jalur dimuat di latar setelah peta tampil.
  const graphPath = snapshot.status === 200 ? snapshot.json('graphPath') : null;
  if (graphPath) {
    record(
      http.get(`${API}/storage/v1/object/public/snapshots/${VENUE}/${graphPath}`, {
        headers: gzip,
        tags: { kind: 'graph' },
      }),
      'graf 200',
    );
  }
}

function sendAnalytics(kinds) {
  const context = { source: 'direct', sourceRef: null, language: 'id', device: 'mobile' };
  const events = kinds.map((kind) =>
    kind === 'search'
      ? { ...context, kind, query: 'toilet', resultCount: 3 }
      : { ...context, kind },
  );
  record(
    http.post(ANALYTICS, JSON.stringify({ venueId: VENUE, events }), {
      headers: { ...anonHeaders, ...json },
      tags: { kind: 'analytics' },
      responseCallback: http.expectedStatuses(202, 429),
    }),
    'analitik diterima',
    analyticsAccepted,
  );
}

export function visitor() {
  openMap();
  sleep(5 + Math.random() * 10);
  sendAnalytics(['visit', 'search']);
  for (let minute = 0; minute < STAY_MINUTES; minute += 1) {
    sleep(50 + Math.random() * 20);
    liveReads(anonHeaders);
  }
}
