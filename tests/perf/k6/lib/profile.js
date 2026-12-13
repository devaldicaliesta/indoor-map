// Bentuk beban dan ambang bersama profil uji (16-test-case.md §15.14).

/** Naik ke `target` VU dalam `rampUp`, lalu ditahan selama `hold`. */
export function ramp(exec, target, rampUp, hold, extra = {}) {
  return {
    executor: 'ramping-vus',
    exec,
    stages: [
      { duration: rampUp, target },
      { duration: hold, target },
    ],
    gracefulRampDown: '30s',
    ...extra,
  };
}

/** Target TC-LOAD-02 (NFR-CAP-01) untuk beban normal. */
export const NORMAL_THRESHOLDS = {
  http_req_failed: ['rate<0.01'],
  unexpected_failures: ['rate<0.01'],
  'http_req_duration{kind:api}': ['p(95)<1000'],
  'http_req_duration{kind:page}': ['p(95)<1000'],
  'http_req_duration{kind:snapshot}': ['p(95)<2000'],
  'http_req_duration{kind:graph}': ['p(95)<5000'],
  'http_req_duration{kind:table}': ['p(95)<500'],
};

// Tanpa verifikasi TLS hanya untuk instalasi uji dengan TLS_MODE=internal.
export const base = { insecureSkipTLSVerify: __ENV.LOAD_INSECURE_TLS === '1' };
