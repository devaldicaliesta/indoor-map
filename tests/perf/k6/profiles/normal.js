// Beban normal (TC-LOAD-02): 200 pengunjung + 20 Admin + 10 Info Point, 10 menit (LOAD_HOLD).
import { base, NORMAL_THRESHOLDS, ramp } from '../lib/profile.js';

export { setupAdmin as setup } from '../lib/http.js';
export { admin, tables } from '../scenarios/admin.js';
export { infoPoint } from '../scenarios/info-point.js';
export { visitor } from '../scenarios/visitor.js';

const HOLD = __ENV.LOAD_HOLD || '10m';

export const options = {
  ...base,
  scenarios: {
    visitors: ramp('visitor', 200, '1m', HOLD),
    admins: ramp('admin', 10, '1m', HOLD),
    tables: ramp('tables', 10, '1m', HOLD),
    infoPoints: ramp('infoPoint', 10, '30s', HOLD),
  },
  thresholds: NORMAL_THRESHOLDS,
};
