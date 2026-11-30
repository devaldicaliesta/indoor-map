import { facilityMembers, type SnapshotIndex } from './explore';
import type { Snapshot, SnapshotFacilityType, SnapshotFeature } from './snapshot';

/**
 * Piktogram yang menandai pintu keluar darurat. Jenis fasilitas tidak punya kolom "jenis
 * keselamatan", jadi tujuan "pintu keluar terdekat" dikenali dari piktogram bawaannya; ikon
 * unggahan tidak bisa dibaca maknanya.
 */
const EXIT_ICON = 'builtin:emergency-exit';

export interface SafetyGroup {
  type: SnapshotFacilityType;
  facilities: SnapshotFeature[];
}

/** Jenis fasilitas keselamatan yang ada di peta, urut Admin, masing-masing dengan anggotanya. */
export function safetyGroups(
  snapshot: Pick<Snapshot, 'facilityTypes' | 'features'>,
  index: SnapshotIndex,
  locale = 'id',
): SafetyGroup[] {
  return snapshot.facilityTypes.flatMap((type) => {
    if (!type.isSafety) return [];
    const facilities = facilityMembers(snapshot, index, type.id, locale);
    return facilities.length ? [{ type, facilities }] : [];
  });
}

export function isExitType(type: Pick<SnapshotFacilityType, 'icon' | 'isSafety'>): boolean {
  return type.isSafety && type.icon === EXIT_ICON;
}

/** Fasilitas pintu keluar darurat, kandidat rute "pintu keluar terdekat". */
export function exitFacilities(
  snapshot: Pick<Snapshot, 'facilityTypes' | 'features'>,
  index: SnapshotIndex,
): SnapshotFeature[] {
  return safetyGroups(snapshot, index).flatMap((group) =>
    isExitType(group.type) ? group.facilities : [],
  );
}
