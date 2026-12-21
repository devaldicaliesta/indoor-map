import {
  deepLinkUrl,
  type LocationId,
  localizedText,
  type Placement,
  type Snapshot,
  type VenueId,
} from '@indoor/domain';
import { AdLabel } from '@indoor/ui';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { data } from '../data/client';
import { placementViewed } from '../features/analytics/placement-events';
import { usePlacementLabel } from '../features/placements/use-live-placements';
import { useInfoPointMode } from './info-point-mode';
import { QrCode } from './qr-code';

/** Lokasi tujuan iklan bila ada di peta yang tampil; tanpa itu slide hanya informasi. */
export function placementLocation(placement: Placement, snapshot: Snapshot) {
  const id = placement.locationId;
  return id ? (snapshot.locations.find((l) => l.id === id) ?? null) : null;
}

/**
 * Slide iklan di playlist idle. Tautan luar iklan sengaja tidak ditampilkan (layar umum): QR
 * hanya untuk rute dari Info Point ini ke lokasi tujuan iklan.
 */
export function PlacementSlide({
  placement,
  snapshot,
  active,
}: {
  placement: Placement;
  snapshot: Snapshot;
  active: boolean;
}) {
  const { t, i18n } = useTranslation();
  const label = usePlacementLabel();
  const code = useInfoPointMode()?.code;
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'id';
  const title = localizedText(placement.title, language);
  const summary = localizedText(placement.summary, language);
  const location = placementLocation(placement, snapshot);
  useEffect(() => {
    if (active) placementViewed(placement.id);
  }, [active, placement.id]);
  const url = location
    ? deepLinkUrl(window.location.origin, {
        venueId: snapshot.venue.id as VenueId,
        ...(code ? { infoPointCode: code } : {}),
        to: { kind: 'location', locationId: location.id as LocationId },
        language,
      })
    : null;
  return (
    <article
      aria-label={title}
      aria-hidden={!active}
      data-placement-id={placement.id}
      className={active ? 'grid h-full grid-rows-[minmax(0,1fr)_auto] gap-8 p-12' : 'hidden'}
    >
      {placement.imagePath ? (
        <img
          src={data.placements.imageUrl(placement.imagePath)}
          alt=""
          className="h-full min-h-0 w-full rounded-md object-cover"
        />
      ) : (
        <div className="h-full rounded-md bg-canvas" />
      )}
      <div className="grid grid-cols-[1fr_auto] items-end gap-8 [overflow-wrap:anywhere]">
        <div className="grid min-w-0 gap-3">
          <span className="flex flex-wrap items-center gap-3">
            <AdLabel className="px-3 py-1 text-lg">{label(placement.kind)}</AdLabel>
            <span className="text-ink-muted text-xl">
              {t('placements.advertiser', { name: placement.advertiserName })}
            </span>
          </span>
          <h2 className="font-bold text-2xl leading-tight">{title}</h2>
          {summary ? <p className="text-ink-muted text-xl">{summary}</p> : null}
          {location ? <p className="font-bold text-xl">{location.name}</p> : null}
        </div>
        {url ? (
          <figure className="grid justify-items-center gap-2">
            <QrCode url={url} label={t('placements.idleQr')} className="size-[220px] bg-white" />
            <figcaption className="text-ink-muted">{t('placements.idleScan')}</figcaption>
          </figure>
        ) : null}
      </div>
    </article>
  );
}
