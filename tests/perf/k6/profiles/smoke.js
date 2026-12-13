// Smoke (TC-LOAD-01): 10 pengunjung + 2 Admin selama 1 menit. Cek cepat setiap rilis.
import { base, ramp } from '../lib/profile.js';

export { setupAdmin as setup } from '../lib/http.js';
export { admin, tables } from '../scenarios/admin.js';
export { visitor } from '../scenarios/visitor.js';

export const options = {
  ...base,
  scenarios: {
    visitors: ramp('visitor', 10, '10s', '1m', { env: { LOAD_VISITOR_STAY: '0' } }),
    admins: ramp('admin', 1, '10s', '1m'),
    tables: ramp('tables', 1, '10s', '1m'),
  },
  thresholds: { http_req_failed: ['rate==0'], unexpected_failures: ['rate==0'] },
};
