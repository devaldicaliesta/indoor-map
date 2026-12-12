// Lonjakan (TC-LOAD-04): 0 → 500 pengunjung dalam 10 detik (pengumuman, jam besuk), bertahan
// 1 menit, lalu kembali ke 50. Pemulihan dibaca dari timeline hasil (run.sh).
import { LATENCY_REPORT } from '../lib/common.js';
import { setupVisitor } from '../scenarios/visitor.js';

export { visitor } from '../scenarios/visitor.js';

export const options = {
  insecureSkipTLSVerify: true,
  scenarios: {
    visitors: {
      executor: 'ramping-vus',
      stages: [
        { duration: '10s', target: 500 },
        { duration: '1m', target: 500 },
        { duration: '10s', target: 50 },
        { duration: '2m', target: 50 },
      ],
      gracefulRampDown: '0s',
      exec: 'visitor',
    },
  },
  thresholds: {
    ...LATENCY_REPORT,
    http_req_failed: ['rate<0.05'],
    'http_reqs{status:502}': ['count==0'],
    'http_reqs{status:504}': ['count==0'],
  },
};

export function setup() {
  return setupVisitor();
}
