// Smoke (TC-LOAD-01): 10 pengunjung + 2 Admin selama 1 menit. Gerbang cepat setiap rilis.
import { signIn } from '../lib/common.js';
import { setupVisitor } from '../scenarios/visitor.js';

export { admin } from '../scenarios/admin.js';
export { infoPoint } from '../scenarios/info-point.js';
export { tables } from '../scenarios/tables.js';
export { visitor } from '../scenarios/visitor.js';

export const options = {
  insecureSkipTLSVerify: true,
  scenarios: {
    visitors: { executor: 'constant-vus', vus: 10, duration: '1m', exec: 'visitor' },
    admins: { executor: 'constant-vus', vus: 2, duration: '1m', exec: 'admin' },
    tables: { executor: 'constant-vus', vus: 1, duration: '1m', exec: 'tables' },
    infoPoints: { executor: 'constant-vus', vus: 1, duration: '1m', exec: 'infoPoint' },
  },
  thresholds: { http_req_failed: ['rate==0'], checks: ['rate==1'] },
};

export function setup() {
  return { ...signIn(), ...setupVisitor() };
}
