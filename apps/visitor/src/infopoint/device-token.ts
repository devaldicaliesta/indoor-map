import type { VenueId } from '@indoor/domain';
import { type DurableStore, indexedDbStore } from './durable-store';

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

export async function restoreDeviceToken(
  venueId: VenueId,
  code: string,
  store: DurableStore = indexedDbStore,
): Promise<string | null> {
  return (
    readDeviceToken(venueId, code) ?? (await store.get(keyOf(venueId, code)).catch(() => null))
  );
}

export function saveDeviceToken(
  venueId: VenueId,
  code: string,
  token: string | null,
  store: DurableStore = indexedDbStore,
) {
  void store.set(keyOf(venueId, code), token).catch(() => undefined);
  try {
    if (token) localStorage.setItem(keyOf(venueId, code), token);
    else localStorage.removeItem(keyOf(venueId, code));
  } catch {
    // Tanpa penyimpanan, pairing berlaku sampai halaman ditutup.
  }
}
