// Ketahanan (TC-LOAD-05): beban normal selama 4 jam (LOAD_HOLD). Bandingkan memori container dan
// latensi awal dengan akhir (catatan stats.sh).
import { base, NORMAL_THRESHOLDS, ramp } from '../lib/profile.js';

export { setupAdmin as setup } from '../lib/http.js';
export { admin, tables } from '../scenarios/admin.js';
export { infoPoint } from '../scenarios/info-point.js';
export { visitor } from '../scenarios/visitor.js';

const HOLD = __ENV.LOAD_HOLD || '4h';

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
