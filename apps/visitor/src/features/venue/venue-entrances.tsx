import { googleMapsDirectionsUrl, type SnapshotEntrance } from '@indoor/domain';
import { ExternalLinkIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/** Pintu masuk dan titik drop-off venue, masing-masing membuka arah di Google Maps. */
export function VenueEntrances({ entrances }: { entrances: readonly SnapshotEntrance[] }) {
  const { t } = useTranslation();
  if (entrances.length === 0) return null;
  return (
    <section aria-labelledby="venue-entrances" className="grid gap-2">
      <h3 id="venue-entrances" className="font-bold">
        {t('info.entrances')}
      </h3>
      <ul className="grid gap-1">
        {entrances.map((e) => (
          <li key={`${e.kind}-${e.name}-${e.coordinates.join(',')}`}>
            <a
              href={googleMapsDirectionsUrl(e.coordinates)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('info.directions', { name: e.name })}
              className="flex min-h-(--control-height) items-center gap-3 rounded-sm border border-line px-3 hover:bg-canvas"
            >
              <span className="grid flex-1">
                <span className="font-bold">{e.name}</span>
                <span className="text-ink-muted text-sm">
                  {e.kind === 'entrance' ? t('info.entrance') : t('info.dropoff')}
                </span>
              </span>
              <ExternalLinkIcon aria-hidden="true" className="size-4 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
