// Titik batas (TC-LOAD-06): pengunjung naik bertahap sampai gagal > 5% atau p95 > 5 detik; uji
// berhenti sendiri di titik itu. Satu VU = satu pengunjung yang membuka peta lalu tinggal
// LOAD_VISITOR_STAY menit, jadi jumlah VU saat berhenti = pengunjung bersamaan yang sanggup
// dilayani (panduan ukuran server di deploy/README.md).
import { base } from '../lib/profile.js';

export { visitor } from '../scenarios/visitor.js';

const MAX = Number(__ENV.LOAD_MAX_VUS || 4000);
const RAMP = __ENV.LOAD_RAMP || '30m';
const stop = { abortOnFail: true, delayAbortEval: '1m' };

export const options = {
  ...base,
  scenarios: {
    visitors: {
      executor: 'ramping-vus',
      exec: 'visitor',
      stages: [{ duration: RAMP, target: MAX }],
    },
  },
  thresholds: {
    http_req_failed: [{ threshold: 'rate<0.05', ...stop }],
    http_req_duration: [{ threshold: 'p(95)<5000', ...stop }],
  },
};
