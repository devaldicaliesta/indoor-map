import {
  type AdminModule,
  type ModuleAccess,
  moduleAccessFor,
  visibleModulesFor,
} from '@indoor/domain';
import { Badge, EmptyState } from '@indoor/ui';
import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import { MODULE_TERMS } from '../features/help/glossary';
import { HelpLink } from '../features/help/help-link';
import { helpSlugFor } from '../features/help/slugs';
import { TermHint } from '../features/help/term-hint';
import { useCurrentProfile } from './auth/current-profile';
import { useModuleLabel } from './module-label';
import { MODULE_NAV } from './navigation';
import { MODULE_TOURS } from './page-tours';
import { AdminTourButton } from './tour';
import { useSelectedVenue } from './venue-store';

/** Menolak modul yang tidak boleh dibuka role ini; server tetap menegakkan lewat RLS. */
export function ModuleRoute({
  module,
  children,
}: {
  module: AdminModule;
  children: (access: ModuleAccess) => ReactNode;
}) {
  const profile = useCurrentProfile().data;
  const label = useModuleLabel(module);
  const access = profile ? moduleAccessFor(profile, module) : null;
  if (!access) {
    return (
      <div className="p-6">
        <EmptyState
          title="Tidak punya akses"
          description={`Menu ${label} tidak tersedia untuk role Anda. Hubungi Super Admin jika Anda membutuhkannya.`}
        />
      </div>
    );
  }
  return children(access);
}

// Modul yang berlaku untuk seluruh instalasi, bukan per venue.
const INSTALLATION_MODULES: ReadonlySet<AdminModule> = new Set([
  'users',
  'license',
  'system_health',
]);

export function ModulePage({
  module,
  access,
  actions,
  children,
}: {
  module: AdminModule;
  access: ModuleAccess;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const { venue } = useSelectedVenue();
  const label = useModuleLabel(module);
  const term = MODULE_TERMS[module];
  return (
    <div className="grid gap-4 p-(--panel-padding)">
      <div className="flex items-baseline gap-3">
        <h1 className="font-bold text-xl">{label}</h1>
        {term ? <TermHint term={term} /> : null}
        {venue && !INSTALLATION_MODULES.has(module) ? (
          <span className="text-ink-muted">{venue.name}</span>
        ) : null}
        {access === 'read' && !MODULE_NAV[module].readOnlyByDesign ? (
          <Badge>Mode baca</Badge>
        ) : null}
        {/* Tur halaman: mulai sendiri pertama kali, diulang lewat tombol "Tur halaman". */}
        <div className="ml-auto flex gap-2">
          <HelpLink slug={helpSlugFor(module)} />
          <AdminTourButton tour={MODULE_TOURS[module]} />
          {actions}
        </div>
      </div>
      {children}
    </div>
  );
}

/** Beranda: menu pertama yang boleh diubah role ini (Operator → Penutupan), atau dibaca. */
export function HomeRedirect() {
  const profile = useCurrentProfile().data;
  const modules = profile ? visibleModulesFor(profile) : [];
  const target = modules.find((m) => m.access === 'edit') ?? modules[0];
  return <Navigate to={target ? MODULE_NAV[target.module].path : '/login'} replace />;
}
