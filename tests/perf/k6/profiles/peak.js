// Puncak (TC-LOAD-03): 1.000 pengunjung (5× normal) + 20 Admin selama 10 menit (LOAD_HOLD).
import { base, ramp } from '../lib/profile.js';

export { setupAdmin as setup } from '../lib/http.js';
export { admin, tables } from '../scenarios/admin.js';
export { visitor } from '../scenarios/visitor.js';

const HOLD = __ENV.LOAD_HOLD || '10m';

export const options = {
  ...base,
  scenarios: {
    visitors: ramp('visitor', 1000, '2m', HOLD),
    admins: ramp('admin', 10, '1m', HOLD),
    tables: ramp('tables', 10, '1m', HOLD),
  },
  thresholds: { http_req_failed: ['rate<0.05'], unexpected_failures: ['rate<0.05'] },
};
