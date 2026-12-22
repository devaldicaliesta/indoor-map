// Login bersamaan dengan 2FA (TC-LOAD-13): 20 Admin sekaligus lewat password, lalu lewat SSO,
// lalu campuran. Semua harus masuk dalam 5 detik.
import { enrollAccounts } from '../scenarios/login-2fa.js';

export { mixedLogin, passwordLogin, ssoLogin } from '../scenarios/login-2fa.js';

const atOnce = (exec, startTime) => ({
  executor: 'per-vu-iterations',
  vus: 20,
  iterations: 1,
  exec,
  startTime,
});

export const options = {
  insecureSkipTLSVerify: true,
  setupTimeout: '5m',
  scenarios: {
    password: atOnce('passwordLogin', '0s'),
    sso: atOnce('ssoLogin', '20s'),
    mixed: atOnce('mixedLogin', '40s'),
  },
  thresholds: {
    checks: ['rate==1'],
    http_req_failed: ['rate==0'],
    'login_total{scenario:password}': ['max<5000'],
    'login_total{scenario:sso}': ['max<5000'],
    'login_total{scenario:mixed}': ['max<5000'],
    // Ambang longgar: hanya agar k6 mencetak bagian server per skenario di ringkasan.
    'login_server{scenario:password}': ['max<600000'],
    'login_server{scenario:sso}': ['max<600000'],
    'login_server{scenario:mixed}': ['max<600000'],
  },
};

export const setup = enrollAccounts;
