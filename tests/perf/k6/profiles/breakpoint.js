// Titik batas (TC-LOAD-06): pengunjung dinaikkan bertahap sampai gagal > 5% atau p95 snapshot
// > 5 s, lalu uji berhenti. Jumlah VU saat berhenti = kapasitas server ini (deploy/README.md).
import { LATENCY_REPORT } from '../lib/common.js';
import { setupVisitor } from '../scenarios/visitor.js';

export { visitor } from '../scenarios/visitor.js';

const MAX = Number(__ENV.LOAD_MAX_VISITORS || 10000);
const RAMP = __ENV.LOAD_RAMP || '20m';
const stop = { abortOnFail: true, delayAbortEval: '30s' };

export const options = {
  insecureSkipTLSVerify: true,
  scenarios: {
    visitors: {
      executor: 'ramping-vus',
      stages: [{ duration: RAMP, target: MAX }],
      exec: 'visitor',
    },
  },
  thresholds: {
    ...LATENCY_REPORT,
    http_req_failed: [{ threshold: 'rate<0.05', ...stop }],
    'http_req_duration{kind:snapshot}': [{ threshold: 'p(95)<5000', ...stop }],
    'http_req_duration{kind:api}': [{ threshold: 'p(95)<5000', ...stop }],
  },
};

export function setup() {
  return setupVisitor();
}
