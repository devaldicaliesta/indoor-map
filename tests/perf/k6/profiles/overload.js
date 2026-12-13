// Kelebihan beban (TC-LOAD-15): di atas titik batas selama 3 menit, lalu turun ke beban ringan.
// Lulus bila semua kegagalan adalah penolakan rapi 503 "server sedang sibuk" (bukan putus atau
// habis waktu) dan beban ringan sesudahnya kembali normal tanpa restart.
import { base } from '../lib/profile.js';

export { visitor } from '../scenarios/visitor.js';

const VUS = Number(__ENV.LOAD_MAX_VUS || 3000);

export const options = {
  ...base,
  scenarios: {
    flood: {
      executor: 'ramping-vus',
      exec: 'visitor',
      stages: [
        { duration: '30s', target: VUS },
        { duration: '3m', target: VUS },
        { duration: '10s', target: 0 },
      ],
      env: { LOAD_VISITOR_STAY: '0' },
      tags: { group: 'flood' },
    },
    after: {
      executor: 'constant-vus',
      exec: 'visitor',
      vus: 20,
      startTime: '4m',
      duration: '2m',
      env: { LOAD_VISITOR_STAY: '0' },
      tags: { group: 'after' },
    },
  },
  thresholds: {
    unexpected_failures: ['rate<0.01'],
    'http_req_failed{group:after}': ['rate<0.01'],
  },
};
