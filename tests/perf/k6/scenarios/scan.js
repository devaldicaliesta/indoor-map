// Admin menjalankan scan denah (T-548) di tengah beban lain (TC-LOAD-14). run.sh memasang gambar
// denah dari LOAD_SCAN_IMAGE di /scan/denah.png.
import { check } from 'k6';
import http from 'k6/http';
import { API, adminToken } from '../lib/common.js';

const IMAGE = Number(__ENV.LOAD_SCANS || 0) > 0 ? open('/scan/denah.png', 'b') : null;

export function scan(data) {
  const res = http.post(`${API}/cad/scan?sensitivity=medium`, IMAGE, {
    headers: { Authorization: `Bearer ${adminToken(data)}`, 'Content-Type': 'image/png' },
    tags: { kind: 'scan' },
    timeout: '120s',
  });
  check(res, { 'scan 200': (r) => r.status === 200 });
}
