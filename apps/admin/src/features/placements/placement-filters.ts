import type { PlacementPageFilters } from '@indoor/data';
import {
  PLACEMENT_KIND_LABELS,
  PLACEMENT_KINDS,
  PLACEMENT_SLOT_LABELS,
  PLACEMENT_SLOTS,
  PLACEMENT_STATUS_LABELS,
  PLACEMENT_STATUSES,
} from '@indoor/domain';
import { dateRangeOf, type FilterDef } from '@indoor/ui';

export const PLACEMENT_FILTERS: FilterDef[] = [
  {
    kind: 'multi',
    key: 'jenis',
    label: 'Jenis',
    options: PLACEMENT_KINDS.map((value) => ({ value, label: PLACEMENT_KIND_LABELS[value] })),
  },
  {
    kind: 'multi',
    key: 'tempat',
    label: 'Tempat tayang',
    options: PLACEMENT_SLOTS.map((value) => ({ value, label: PLACEMENT_SLOT_LABELS[value] })),
  },
  {
    kind: 'multi',
    key: 'status',
    label: 'Status',
    options: PLACEMENT_STATUSES.map((value) => ({ value, label: PLACEMENT_STATUS_LABELS[value] })),
  },
  { kind: 'dateRange', key: 'tanggal', label: 'Tanggal' },
];

const among =
  <T extends string>(values: readonly T[]) =>
  (value: string): value is T =>
    (values as readonly string[]).includes(value);

/** Filter tabel dari URL; tanggal dibaca di zona waktu venue. */
export function placementPageFilters(
  filters: Readonly<Record<string, readonly string[]>>,
  timeZone: string,
): PlacementPageFilters {
  const range = dateRangeOf(filters.tanggal);
  return {
    kinds: (filters.jenis ?? []).filter(among(PLACEMENT_KINDS)),
    slots: (filters.tempat ?? []).filter(among(PLACEMENT_SLOTS)),
    statuses: (filters.status ?? []).filter(among(PLACEMENT_STATUSES)),
    from: range.from || null,
    to: range.to || null,
    timeZone,
  };
}
