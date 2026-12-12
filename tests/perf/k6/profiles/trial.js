// Landing page dan form trial diserbu (TC-LOAD-16). Situs vendor, bukan paket klien, jadi profil
// ini dijalankan langsung dengan k6 (lihat tests/perf/README.md), bukan lewat run.sh.
// Bot mengirim form tanpa henti dari satu alamat sambil memalsukan X-Forwarded-For, bot lain
// mengisi honeypot, dan pengunjung biasa terus membuka landing page.
import { check } from 'k6';
import http from 'k6/http';
import { Counter } from 'k6/metrics';

const FORM = __ENV.LOAD_TRIAL_URL;
const LANDING = __ENV.LOAD_LANDING_URL;
const HOLD = __ENV.LOAD_HOLD || '2m';

const accepted = new Counter('trial_accepted');
const limited = new Counter('trial_rate_limited');
const rejected = new Counter('trial_honeypot_rejected');

export const options = {
  scenarios: {
    pages: { executor: 'constant-vus', vus: 50, duration: HOLD, exec: 'page' },
    flood: { executor: 'constant-vus', vus: 20, duration: HOLD, exec: 'flood' },
    honeypot: { executor: 'constant-vus', vus: 10, duration: HOLD, exec: 'honeypot' },
  },
  thresholds: {
    'http_req_failed{kind:page}': ['rate<0.01'],
    'http_req_duration{kind:page}': ['p(95)<1000'],
    'http_req_duration{kind:form}': ['p(95)<2000'],
  },
};

function form(extra) {
  return JSON.stringify({
    name: 'Bot Uji',
    institution: 'Uji Beban',
    title: 'Penguji',
    email: `bot-${__VU}-${__ITER}-${Date.now()}@uji.test`,
    phone: '+62 812 0000 0000',
    buildingType: 'office',
    buildingSize: 'lt5k',
    consent: true,
    language: 'id',
    ...extra,
  });
}

function post(body, headers) {
  return http.post(FORM, body, {
    headers: { 'Content-Type': 'application/json', ...headers },
    tags: { kind: 'form' },
    responseCallback: http.expectedStatuses(200, 400, 429),
  });
}

export function page() {
  const res = http.get(LANDING, { tags: { kind: 'page' } });
  check(res, { 'landing 200': (r) => r.status === 200 });
}

/** Alamat palsu di X-Forwarded-For tidak boleh membuka batas 5 kiriman per menit per IP. */
export function flood() {
  const fake = `10.${__VU}.${__ITER % 250}.${Math.floor(Math.random() * 250)}`;
  const res = post(form({ website: '' }), { 'X-Forwarded-For': fake });
  if (res.status === 200) accepted.add(1);
  if (res.status === 429) limited.add(1);
  check(res, { 'form dijawab 200 atau 429': (r) => r.status === 200 || r.status === 429 });
}

export function honeypot() {
  const res = post(form({ website: 'https://spam.example' }));
  if (res.status === 200) accepted.add(1);
  if (res.status === 400) rejected.add(1);
  if (res.status === 429) limited.add(1);
  check(res, { 'honeypot tidak diterima': (r) => r.status !== 200 });
}
