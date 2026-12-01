import type { AccessGroupId, VenueId } from './ids';

/**
 * Kelompok akses jalur terbatas di satu venue (mis. "Staf", "Keamanan"). Anggotanya akun klien
 * yang punya akses ke venue itu; hanya mereka yang menerima graf jalur kelompok.
 */
export interface AccessGroup {
  id: AccessGroupId;
  venueId: VenueId;
  name: string;
}

export const ACCESS_GROUP_NAME_MAX = 60;

/** Nama kelompok yang dirapikan, atau pesan galat bila tidak sah. */
export function accessGroupName(input: string): { name: string } | { error: string } {
  const name = input.trim().replace(/\s+/g, ' ');
  if (!name) return { error: 'Nama kelompok wajib diisi.' };
  if (name.length > ACCESS_GROUP_NAME_MAX) {
    return { error: `Nama kelompok paling banyak ${ACCESS_GROUP_NAME_MAX} karakter.` };
  }
  return { name };
}
