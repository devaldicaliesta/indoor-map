import type { AdminModule } from '@indoor/domain';
import { ANALYTICS_TOUR } from '../features/analytics/tour';
import { CLOSURES_TOUR } from '../features/closures/tour';
import { DASHBOARD_TOUR } from '../features/dashboard/tour';
import { EDITOR_TOUR } from '../features/editor/tour';
import { EVENTS_TOUR } from '../features/events/tour';
import { GEOREFERENCE_TOUR } from '../features/floor-plans/tour';
import { HELP_TOUR } from '../features/help/tour';
import { INTEGRATIONS_TOUR } from '../features/integrations/tour';
import { ACTIVATION_TOUR, LICENSE_TOUR } from '../features/license/tour';
import { LOCATIONS_TOUR } from '../features/locations/tour';
import { MEDIA_TOUR } from '../features/media/tour';
import { ORIGIN_POINTS_TOUR } from '../features/origin-points/tour';
import { PLACEMENTS_TOUR } from '../features/placements/tour';
import { PUBLISH_TOUR } from '../features/publish/tour';
import { SETTINGS_TOUR } from '../features/settings/tour';
import { SYSTEM_HEALTH_TOUR } from '../features/system-health/tour';
import { USERS_TOUR } from '../features/users/tour';
import { VENUES_TOUR } from '../features/venues/tour';
import type { AdminTour } from './tour';

/** Tur setiap menu; `ModulePage` memakainya, jadi menu baru tanpa tur gagal typecheck. */
export const MODULE_TOURS: Record<AdminModule, AdminTour> = {
  dashboard: DASHBOARD_TOUR,
  venues: VENUES_TOUR,
  map_editor: EDITOR_TOUR,
  locations: LOCATIONS_TOUR,
  media: MEDIA_TOUR,
  closures: CLOSURES_TOUR,
  events: EVENTS_TOUR,
  placements: PLACEMENTS_TOUR,
  origin_points: ORIGIN_POINTS_TOUR,
  publish: PUBLISH_TOUR,
  analytics: ANALYTICS_TOUR,
  settings: SETTINGS_TOUR,
  users: USERS_TOUR,
  integrations: INTEGRATIONS_TOUR,
  license: LICENSE_TOUR,
  system_health: SYSTEM_HEALTH_TOUR,
};

/** Tur halaman di luar menu, berkunci path rute di `router.tsx`. */
export const PAGE_TOURS: Record<string, AdminTour> = {
  '/aktivasi': ACTIVATION_TOUR,
  'venues/floors/:floorId/plan': GEOREFERENCE_TOUR,
  'help/:slug?': HELP_TOUR,
};

/** Rute tanpa tur beserta alasannya; test registri menolak rute lain yang tidak terdaftar. */
export const ROUTES_WITHOUT_TOUR: Record<string, string> = {
  '/login': 'formulir masuk satu langkah',
  '/forgot-password': 'formulir satu isian dari tautan halaman masuk',
  '/reset-password': 'formulir satu isian dari tautan email',
  '/berhenti-langganan': 'konfirmasi satu tombol dari tautan email, tanpa login',
  '*': 'halaman tidak ditemukan',
  '/_ui': 'galeri komponen, hanya saat pengembangan',
  '/_map': 'pratinjau peta, hanya saat pengembangan',
};
