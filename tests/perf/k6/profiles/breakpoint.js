// Titik batas (TC-LOAD-06): pengunjung naik bertahap sampai gagal > 5% atau p95 > 5 detik; uji
// berhenti sendiri di titik itu. Jumlah VU saat berhenti = kapasitas server (deploy/README.md).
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
      env: { LOAD_VISITOR_STAY: '0' },
    },
  },
  thresholds: {
    http_req_failed: [{ threshold: 'rate<0.05', ...stop }],
    http_req_duration: [{ threshold: 'p(95)<5000', ...stop }],
  },
};
