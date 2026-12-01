import type { VenueId } from '@indoor/domain';

/** Token perangkat Info Point hasil pairing, per venue dan kode Info Point. */
const keyOf = (venueId: VenueId, code: string) => `indoor.infoPointDevice.v1:${venueId}:${code}`;

export function readDeviceToken(venueId: VenueId, code: string): string | null {
  try {
    return localStorage.getItem(keyOf(venueId, code));
  } catch {
    // Penyimpanan diblokir (mode privat): perangkat diperlakukan belum di-pairing.
    return null;
  }
}

export function saveDeviceToken(venueId: VenueId, code: string, token: string | null) {
  try {
    if (token) localStorage.setItem(keyOf(venueId, code), token);
    else localStorage.removeItem(keyOf(venueId, code));
  } catch {
    // Tanpa penyimpanan, pairing berlaku sampai halaman ditutup.
  }
}
