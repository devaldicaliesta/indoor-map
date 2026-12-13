import {
  type AdminModule,
  type AdminUser,
  lockedFeatureMessage,
  type ModuleAccess,
  type PaidFeature,
  visibleModulesFor,
} from '@indoor/domain';
import { BrandLogo, BrandSymbol, cn, Tooltip, TooltipContent, TooltipTrigger } from '@indoor/ui';
import {
  BookOpenIcon,
  EyeIcon,
  LockIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
} from 'lucide-react';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { NavLink, useMatch } from 'react-router';
import { useFeature } from '../../features/license/queries';
import { useModuleLabel } from '../module-label';
import { MODULE_NAV } from '../navigation';
import { useSidebar } from './sidebar-store';

/** Saat diciutkan, nama menu tetap dibacakan pembaca layar dan muncul sebagai tooltip. */
function WithTooltip({
  show,
  label,
  children,
}: {
  show: boolean;
  label: string;
  children: ReactElement;
}) {
  if (!show) return children;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
}

/**
 * Status aktif dihitung di sini, bukan lewat `className` fungsi NavLink: pembungkus tooltip
 * (Radix Slot) hanya bisa menggabungkan `className` berupa string.
 */
function NavItem({
  path,
  collapsed,
  children,
  ...props
}: { path: string; collapsed: boolean; children: ReactNode } & Omit<
  ComponentProps<typeof NavLink>,
  'to' | 'className' | 'children'
>) {
  const active = useMatch({ path, end: false }) !== null;
  return (
    <NavLink
      to={path}
      {...props}
      className={cn(
        'flex h-9 items-center gap-3 rounded-sm text-ink hover:bg-canvas',
        collapsed ? 'justify-center' : 'px-3',
        active && 'bg-signal-soft font-bold hover:bg-signal-soft',
      )}
    >
      {children}
    </NavLink>
  );
}

function ModuleItem({
  module,
  access,
  collapsed,
}: {
  module: AdminModule;
  access: ModuleAccess;
  collapsed: boolean;
}) {
  const { path, icon: Icon, feature, readOnlyByDesign } = MODULE_NAV[module];
  const label = useModuleLabel(module);
  const readOnly = access === 'read' && !readOnlyByDesign;
  return feature ? (
    <FeatureItem feature={feature}>
      {(locked) => (
        <ItemBody
          path={path}
          label={label}
          Icon={Icon}
          collapsed={collapsed}
          readOnly={readOnly}
          locked={locked ? lockedFeatureMessage(feature) : null}
          tour={module}
        />
      )}
    </FeatureItem>
  ) : (
    <ItemBody
      path={path}
      label={label}
      Icon={Icon}
      collapsed={collapsed}
      readOnly={readOnly}
      locked={null}
      tour={module}
    />
  );
}

function FeatureItem({
  feature,
  children,
}: {
  feature: PaidFeature;
  children: (locked: boolean) => ReactElement;
}) {
  return children(!useFeature(feature));
}

function ItemBody({
  path,
  label,
  Icon,
  collapsed,
  readOnly,
  locked,
  tour,
}: {
  path: string;
  label: string;
  Icon: (typeof MODULE_NAV)[AdminModule]['icon'];
  collapsed: boolean;
  readOnly: boolean;
  locked: string | null;
  tour: string;
}) {
  const tooltip = locked ?? (readOnly ? `${label} (baca)` : label);
  return (
    <WithTooltip show={collapsed || locked !== null} label={tooltip}>
      <NavItem
        path={path}
        collapsed={collapsed}
        aria-description={locked ?? undefined}
        data-tour={`nav-${tour}`}
      >
        <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span className={collapsed ? 'sr-only' : 'flex-1 truncate'}>{label}</span>
        {locked ? (
          <span className={cn('flex items-center text-ink-muted', collapsed && 'sr-only')}>
            <LockIcon className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only">terkunci</span>
          </span>
        ) : readOnly ? (
          <span
            className={cn('flex items-center gap-1 text-ink-muted text-xs', collapsed && 'sr-only')}
          >
            <EyeIcon className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            baca
          </span>
        ) : null}
      </NavItem>
    </WithTooltip>
  );
}

export function Sidebar({ user }: { user: AdminUser }) {
  const collapsed = useSidebar((s) => s.collapsed);
  const toggle = useSidebar((s) => s.toggle);
  const ToggleIcon = collapsed ? PanelLeftOpenIcon : PanelLeftCloseIcon;
  const toggleLabel = collapsed ? 'Lebarkan menu' : 'Ciutkan menu';

  return (
    <aside
      data-collapsed={collapsed}
      className="row-span-2 flex min-w-0 flex-col overflow-hidden border-line border-r bg-surface"
    >
      <div
        className={cn(
          'flex h-14 shrink-0 items-center gap-2 border-line border-b',
          collapsed ? 'justify-center' : 'px-4',
        )}
      >
        {collapsed ? (
          <BrandSymbol label="PanduArah Admin" className="h-8" />
        ) : (
          <>
            <BrandLogo className="h-9" />
            <span className="pt-1 text-ink-muted text-xs">Admin</span>
          </>
        )}
      </div>
      <nav aria-label="Menu utama" className="flex flex-1 flex-col gap-0.5 p-2">
        {visibleModulesFor(user).map(({ module, access }) => (
          <ModuleItem key={module} module={module} access={access} collapsed={collapsed} />
        ))}
      </nav>
      <div className="grid gap-0.5 border-line border-t p-2">
        <WithTooltip show={collapsed} label="Bantuan">
          <NavItem path="/help" collapsed={collapsed} data-tour="nav-help">
            <BookOpenIcon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span className={collapsed ? 'sr-only' : 'flex-1 truncate'}>Bantuan</span>
          </NavItem>
        </WithTooltip>
        <WithTooltip show={collapsed} label={toggleLabel}>
          <button
            type="button"
            onClick={toggle}
            aria-label={toggleLabel}
            aria-expanded={!collapsed}
            className={cn(
              'flex h-9 w-full cursor-pointer items-center gap-3 rounded-sm text-ink-muted hover:bg-canvas hover:text-ink',
              collapsed ? 'justify-center' : 'px-3',
            )}
          >
            <ToggleIcon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            {collapsed ? null : <span className="text-sm">Ciutkan</span>}
          </button>
        </WithTooltip>
      </div>
    </aside>
  );
}
