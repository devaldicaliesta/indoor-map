// Beban normal (TC-LOAD-02, NFR-CAP-01): 200 pengunjung + 20 Admin + 10 Info Point dengan semua
// pembacaan berkala F2, ditambah Admin di tabel server. LOAD_HOLD mengatur lama tahan (bawaan 10m).
import { NORMAL_THRESHOLDS, signIn } from '../lib/common.js';
import { setupVisitor } from '../scenarios/visitor.js';

export { admin } from '../scenarios/admin.js';
export { infoPoint } from '../scenarios/info-point.js';
export { tables } from '../scenarios/tables.js';
export { visitor } from '../scenarios/visitor.js';

const HOLD = __ENV.LOAD_HOLD || '10m';
const ramp = (target, exec) => ({
  executor: 'ramping-vus',
  stages: [
    { duration: '1m', target },
    { duration: HOLD, target },
  ],
  exec,
});

export const options = {
  insecureSkipTLSVerify: true,
  scenarios: {
    visitors: ramp(Number(__ENV.LOAD_VISITORS || 200), 'visitor'),
    admins: ramp(20, 'admin'),
    tables: ramp(Number(__ENV.LOAD_TABLE_USERS || 10), 'tables'),
    infoPoints: ramp(Number(__ENV.LOAD_INFO_POINTS || 10), 'infoPoint'),
  },
  thresholds: NORMAL_THRESHOLDS,
};

export function setup() {
  return { ...signIn(), ...setupVisitor() };
}
