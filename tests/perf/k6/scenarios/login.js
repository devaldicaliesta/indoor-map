// Awal jam kerja: Admin masuk bersamaan (password). SSO dan 2FA butuh IdP uji; lihat README.
import { sleep } from 'k6';
import { login } from '../lib/http.js';

export function adminLogin() {
  login(__ENV.LOAD_EMAIL, __ENV.LOAD_PASSWORD);
  sleep(20 + Math.random() * 20);
}
