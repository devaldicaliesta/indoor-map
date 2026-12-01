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

/** Jenis fitur yang bisa dijadikan area terbatas (sama dengan `features_access_group_kind`). */
export const RESTRICTABLE_FEATURE_KINDS = ['corridor', 'door'] as const;

export function isRestrictableKind(kind: string): boolean {
  return (RESTRICTABLE_FEATURE_KINDS as readonly string[]).includes(kind);
}
