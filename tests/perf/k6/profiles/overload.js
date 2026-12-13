// Kelebihan beban (TC-LOAD-15): jauh di atas titik batas. Lulus bila server menolak dengan rapi
// (503 "server_busy" dari gateway) alih-alih koneksi putus, 502/504, atau container restart.
import { LATENCY_REPORT } from '../lib/common.js';
import { setupVisitor } from '../scenarios/visitor.js';

export { visitor } from '../scenarios/visitor.js';

const VUS = Number(__ENV.LOAD_OVERLOAD_VISITORS || 10000);

export const options = {
  insecureSkipTLSVerify: true,
  scenarios: {
    visitors: {
      executor: 'ramping-vus',
      stages: [
        { duration: '30s', target: VUS },
        { duration: '2m', target: VUS },
        { duration: '10s', target: 0 },
      ],
      gracefulRampDown: '0s',
      exec: 'visitor',
    },
  },
  thresholds: {
    ...LATENCY_REPORT,
    'http_reqs{status:0}': ['count<10'],
    'http_reqs{status:502}': ['count==0'],
    'http_reqs{status:504}': ['count==0'],
  },
};

export function setup() {
  return setupVisitor();
}
