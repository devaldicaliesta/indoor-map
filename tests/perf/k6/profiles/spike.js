// Lonjakan (TC-LOAD-04): 0 → 500 pengunjung dalam 10 detik di atas 20 pengunjung tetap. Pemulihan
// dibaca dari kelompok `probe` (20 pengunjung yang terus berjalan) per menit di output CSV/JSON.
import { base } from '../lib/profile.js';

export { visitor } from '../scenarios/visitor.js';

export const options = {
  ...base,
  scenarios: {
    probe: {
      executor: 'constant-vus',
      exec: 'visitor',
      vus: 20,
      duration: '6m',
      env: { LOAD_VISITOR_STAY: '0' },
      tags: { group: 'probe' },
    },
    spike: {
      executor: 'ramping-vus',
      exec: 'visitor',
      startTime: '1m',
      stages: [
        { duration: '10s', target: 500 },
        { duration: '2m', target: 500 },
        { duration: '10s', target: 0 },
      ],
      gracefulRampDown: '30s',
      tags: { group: 'spike' },
    },
  },
  thresholds: { unexpected_failures: ['rate<0.05'] },
};
