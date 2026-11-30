import { exitFacilities, featurePlace, safetyGroups } from '@indoor/domain';
import { Button } from '@indoor/ui';
import { NavigationIcon } from 'lucide-react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { EntityIcon } from '../../components/entity-icon';
import { ListRow } from '../../components/list-row';
import { placeText } from '../location/location-text';
import { useExplore, useExploreStore } from '../search/explore-context';
import { ListHeader } from '../search/member-lists';

const SAFETY = { kind: 'safety' } as const;

/**
 * Lapisan keselamatan: semua APAR, pintu darurat, titik kumpul, dan fasilitas keselamatan lain
 * disorot di peta, dengan rute ke pintu keluar darurat terdekat sebagai aksi utama.
 */
export function SafetyList() {
  const { t, i18n } = useTranslation();
  const { snapshot, index } = useExplore();
  const openDetail = useExploreStore((s) => s.openDetail);
  const requestNearest = useExploreStore((s) => s.requestNearest);
  const pending = useExploreStore((s) => s.nearestFor?.kind === 'safety');
  const missing = useExploreStore((s) => s.nearestMissing?.kind === 'safety');
  const groups = useMemo(
    () => safetyGroups(snapshot, index, i18n.resolvedLanguage),
    [snapshot, index, i18n.resolvedLanguage],
  );
  const hasExit = useMemo(() => exitFacilities(snapshot, index).length > 0, [snapshot, index]);
  const total = groups.reduce((sum, g) => sum + g.facilities.length, 0);

  return (
    <section className="grid gap-3" aria-label={t('safety.title')}>
      <ListHeader
        icon={<EntityIcon icon={groups[0]?.type.icon ?? null} safety />}
        title={t('safety.title')}
        count={t('explore.facilityCount', { count: total })}
      >
        {hasExit ? (
          <Button
            variant="primary"
            className="justify-self-start"
            disabled={pending}
            onClick={() => requestNearest(SAFETY)}
          >
            <NavigationIcon aria-hidden="true" strokeWidth={1.75} />
            {t('safety.nearestExit')}
          </Button>
        ) : (
          <p className="text-ink-muted text-sm">{t('safety.noExit')}</p>
        )}
        {missing ? (
          <p role="status" className="text-ink-muted text-sm">
            {t('safety.nearestExitMissing')}
          </p>
        ) : null}
      </ListHeader>
      {groups.map(({ type, facilities }) => (
        <section key={type.id} aria-labelledby={`safety-${type.id}`} className="grid gap-1">
          <h3 id={`safety-${type.id}`} className="flex items-center gap-2 font-bold">
            <EntityIcon icon={type.icon} safety className="size-6" />
            {type.name}
            <span className="font-normal text-ink-muted text-sm">({facilities.length})</span>
          </h3>
          <ul className="divide-y divide-line">
            {facilities.map((facility) => (
              <li key={facility.id}>
                <ListRow
                  title={facility.properties.name ?? type.name}
                  subtitle={placeText(featurePlace(index, facility.id))}
                  onClick={() => openDetail({ kind: 'facility', id: facility.id })}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
