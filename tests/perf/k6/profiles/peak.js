// Puncak (TC-LOAD-03): 1.000 pengunjung (5× normal) + 20 Admin selama 10 menit.
import { LATENCY_REPORT, signIn } from '../lib/common.js';
import { setupVisitor } from '../scenarios/visitor.js';

export { admin } from '../scenarios/admin.js';
export { visitor } from '../scenarios/visitor.js';

const HOLD = __ENV.LOAD_HOLD || '10m';
const ramp = (target, exec) => ({
  executor: 'ramping-vus',
  stages: [
    { duration: '2m', target },
    { duration: HOLD, target },
  ],
  exec,
});

export const options = {
  insecureSkipTLSVerify: true,
  scenarios: {
    visitors: ramp(Number(__ENV.LOAD_VISITORS || 1000), 'visitor'),
    admins: ramp(20, 'admin'),
  },
  thresholds: {
    ...LATENCY_REPORT,
    http_req_failed: ['rate<0.05'],
    'http_req_duration{kind:snapshot}': ['p(95)<5000'],
    'http_req_duration{kind:api}': ['p(95)<2000'],
  },
};

export function setup() {
  return { ...signIn(), ...setupVisitor() };
}
