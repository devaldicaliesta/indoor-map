// Integrasi (TC-LOAD-11, 12, 13): 20 Admin di tabel server, upsert lokasi lewat API, dan
// 20 Admin masuk bersamaan. Skenario API hanya berjalan bila LOAD_API_KEY diisi.
import { API_KEY, NORMAL_THRESHOLDS, signIn } from '../lib/common.js';

export { integration } from '../scenarios/integration.js';
export { login } from '../scenarios/login.js';
export { tables } from '../scenarios/tables.js';

const scenarios = {
  tables: { executor: 'constant-vus', vus: 20, duration: '3m', exec: 'tables' },
  logins: { executor: 'per-vu-iterations', vus: 20, iterations: 1, exec: 'login' },
};
if (API_KEY) {
  scenarios.api = { executor: 'per-vu-iterations', vus: 1, iterations: 10, exec: 'integration' };
}

export const options = {
  insecureSkipTLSVerify: true,
  scenarios,
  thresholds: {
    ...NORMAL_THRESHOLDS,
    'http_req_duration{kind:login}': ['p(95)<5000'],
  },
};

export function setup() {
  return signIn();
}
