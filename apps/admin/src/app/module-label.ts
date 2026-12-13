import { type AdminModule, type LabelTerm, termLabel } from '@indoor/domain';
import { useDisplaySettings } from '../features/settings/display/queries';
import { MODULE_NAV } from './navigation';
import { useSelectedVenue } from './venue-store';

/** Menu yang namanya bisa diganti per venue (Pengaturan → Label istilah). */
const MODULE_TERMS: Partial<Record<AdminModule, LabelTerm>> = {
  locations: 'location',
  events: 'event',
};

/** Nama menu untuk venue terpilih; istilah bawaan selama pengaturan venue belum termuat. */
export function useModuleLabel(module: AdminModule): string {
  const { venue } = useSelectedVenue();
  const term = MODULE_TERMS[module];
  const settings = useDisplaySettings(term && venue ? venue.id : null);
  return term ? termLabel(settings.data?.labels, term, 'id') : MODULE_NAV[module].label;
}
