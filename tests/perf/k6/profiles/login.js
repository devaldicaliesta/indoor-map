// Awal jam kerja (TC-LOAD-13, tanpa SSO/2FA): 20 Admin masuk bersamaan, semua < 5 detik.
import { base } from '../lib/profile.js';

export { adminLogin } from '../scenarios/login.js';

export const options = {
  ...base,
  scenarios: {
    morning: { executor: 'per-vu-iterations', exec: 'adminLogin', vus: 20, iterations: 1 },
  },
  thresholds: { 'http_req_duration{kind:login}': ['max<5000'], unexpected_failures: ['rate==0'] },
};
