// Kode TOTP (RFC 6238: HMAC-SHA1, 30 detik, 6 digit) seperti aplikasi autentikator.
import crypto from 'k6/crypto';

const BASE32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function base32Decode(secret) {
  let bits = '';
  for (const char of secret.replace(/=+$/, '')) {
    bits += BASE32.indexOf(char).toString(2).padStart(5, '0');
  }
  return new Uint8Array((bits.match(/.{8}/g) ?? []).map((byte) => parseInt(byte, 2))).buffer;
}

export function totpCode(secret) {
  const counter = new DataView(new ArrayBuffer(8));
  counter.setUint32(4, Math.floor(Date.now() / 30000));
  const digest = crypto.hmac('sha1', base32Decode(secret), counter.buffer, 'hex');
  const offset = parseInt(digest.slice(-1), 16) * 2;
  const binary = parseInt(digest.slice(offset, offset + 8), 16) & 0x7fffffff;
  return String(binary % 1000000).padStart(6, '0');
}
