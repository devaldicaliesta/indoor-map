import type { ConnectorPreferences } from '@indoor/routing';
import { cn } from '@indoor/ui';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useExplore, useExploreStore } from '../search/explore-context';

const OPTIONS = [
  { key: 'preferEscalator', kind: 'escalator' },
  { key: 'avoidStairs', kind: 'stairs' },
] as const satisfies readonly { key: keyof ConnectorPreferences; kind: string }[];

/**
 * Preferensi konektor di panel rute; hanya pilihan yang konektornya ada di venue. Tidak berlaku
 * di rute aksesibel karena rute itu hanya memakai konektor aksesibel.
 */
export function RoutePreferences() {
  const { t } = useTranslation();
  const { routeSnapshot, store } = useExplore();
  const accessible = useExploreStore((s) => s.accessible);
  const preferences = useExploreStore((s) => s.preferences);
  const kinds = useMemo(
    () => new Set(routeSnapshot?.graph.connectors.map((connector) => connector.kind)),
    [routeSnapshot],
  );
  const labels: Record<keyof ConnectorPreferences, string> = {
    preferEscalator: t('route.preferEscalator'),
    avoidStairs: t('route.avoidStairs'),
  };
  const options = OPTIONS.filter((option) => kinds.has(option.kind));
  if (!options.length) return null;
  return (
    <fieldset
      disabled={accessible}
      className={cn('flex flex-wrap gap-x-4 gap-y-2', accessible && 'text-ink-muted')}
    >
      <legend className="sr-only">{t('route.preferences')}</legend>
      {options.map(({ key }) => (
        <label key={key} className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            className="size-4 accent-ink"
            checked={preferences[key] ?? false}
            onChange={(e) =>
              store.getState().setPreferences({ ...preferences, [key]: e.target.checked })
            }
          />
          {labels[key]}
        </label>
      ))}
    </fieldset>
  );
}

/** "Rute staf": hanya bila pengguna yang login punya jalur terbatas di venue ini. */
export function StaffRouteToggle() {
  const { t } = useTranslation();
  const { staff, store } = useExplore();
  const staffRoute = useExploreStore((s) => s.staffRoute);
  if (!staff) return null;
  return (
    <label className="flex cursor-pointer items-start gap-2">
      <input
        type="checkbox"
        className="mt-0.5 size-4 accent-ink"
        checked={staffRoute}
        onChange={(e) => store.getState().setStaffRoute(e.target.checked)}
      />
      <span>
        <span className="font-bold">{t('route.staffRoute')}</span>
        <span className="block text-ink-muted text-sm">{t('route.staffRouteHint')}</span>
      </span>
    </label>
  );
}
