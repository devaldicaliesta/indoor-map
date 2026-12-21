import { localizedText, type Placement } from '@indoor/domain';
import { AdLabel, Button } from '@indoor/ui';
import { ExternalLinkIcon } from 'lucide-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ListRow } from '../../components/list-row';
import { data } from '../../data/client';
import { placementClicked, placementViewed } from '../analytics/placement-events';
import { useExplore, useExploreStore } from '../search/explore-context';
import { usePlacementLabel } from './use-live-placements';

function useText(placement: Placement) {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? 'id';
  return {
    title: localizedText(placement.title, language),
    summary: localizedText(placement.summary, language),
  };
}

/** Lokasi tujuan iklan bila ada di peta yang sedang tampil. */
function useTargetLocation(placement: Placement): string | null {
  const { index } = useExplore();
  const id = placement.locationId;
  return id && index.locations.has(id) ? id : null;
}

/** Tayang dicatat saat iklan tampil; `placementViewed` sendiri yang menjaga sekali per sesi tab. */
function useViewed(placement: Placement) {
  useEffect(() => placementViewed(placement.id), [placement.id]);
}

/** Membuka lokasi sasaran iklan juga dihitung sebagai klik. */
function useOpenTarget(placement: Placement) {
  const openDetail = useExploreStore((s) => s.openDetail);
  return (locationId: string) => {
    placementClicked(placement.id);
    openDetail({ kind: 'location', id: locationId });
  };
}

// Tautan luar hanya dibuka oleh ketukan pengunjung, di tab baru, tanpa perujuk.
function VisitLink({ placement, url }: { placement: Placement; url: string }) {
  const { t } = useTranslation();
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer sponsored"
      onClick={() => placementClicked(placement.id)}
      className="inline-flex min-h-(--control-height) items-center gap-1 font-bold underline"
    >
      <ExternalLinkIcon aria-hidden="true" strokeWidth={1.75} className="size-4" />
      {t('placements.visit')}
    </a>
  );
}

function Header({ placement }: { placement: Placement }) {
  const { t } = useTranslation();
  const label = usePlacementLabel();
  return (
    <div className="flex min-w-0 items-center gap-2">
      <AdLabel>{label(placement.kind)}</AdLabel>
      <span className="truncate text-ink-muted text-sm">
        {t('placements.advertiser', { name: placement.advertiserName })}
      </span>
    </div>
  );
}

/** Banner di panel jelajah (bukan di atas peta), hanya saat tidak ada daftar atau rute terbuka. */
export function PlacementBanner() {
  const placement = useExploreStore((s) => s.placements.banner);
  return placement ? <Banner placement={placement} /> : null;
}

function Banner({ placement }: { placement: Placement }) {
  const { t } = useTranslation();
  const openTarget = useOpenTarget(placement);
  const { title, summary } = useText(placement);
  const locationId = useTargetLocation(placement);
  useViewed(placement);
  return (
    <aside
      aria-label={t('placements.banner')}
      data-placement-id={placement.id}
      data-placement-slot={placement.slot}
      className="grid gap-2 rounded-md border border-line p-3 [overflow-wrap:anywhere]"
    >
      <Header placement={placement} />
      {placement.imagePath ? (
        <img
          src={data.placements.imageUrl(placement.imagePath)}
          alt=""
          loading="lazy"
          className="aspect-[3/1] w-full rounded-sm object-cover"
        />
      ) : null}
      <p className="font-bold">{title}</p>
      {summary ? <p className="text-ink-muted text-sm">{summary}</p> : null}
      {locationId || placement.linkUrl ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {locationId ? (
            <Button onClick={() => openTarget(locationId)}>{t('placements.viewLocation')}</Button>
          ) : null}
          {placement.linkUrl ? <VisitLink placement={placement} url={placement.linkUrl} /> : null}
        </div>
      ) : null}
    </aside>
  );
}

/**
 * Satu sponsor di atas hasil pencarian, terpisah dari daftar hasil: urutan dan jumlah hasil
 * organik tidak berubah.
 */
export function SearchSponsor() {
  const placement = useExploreStore((s) => s.placements.searchFeatured);
  return placement ? <SponsorRow placement={placement} /> : null;
}

function SponsorRow({ placement }: { placement: Placement }) {
  const { t } = useTranslation();
  const openTarget = useOpenTarget(placement);
  const label = usePlacementLabel();
  const { title } = useText(placement);
  const locationId = useTargetLocation(placement);
  useViewed(placement);
  return (
    <aside
      aria-label={t('placements.searchFeatured')}
      data-placement-id={placement.id}
      data-placement-slot={placement.slot}
      className="grid border-line border-b pb-1 [overflow-wrap:anywhere]"
    >
      {locationId ? (
        <ListRow
          title={title}
          badge={<AdLabel>{label(placement.kind)}</AdLabel>}
          subtitle={t('placements.advertiser', { name: placement.advertiserName })}
          onClick={() => openTarget(locationId)}
        />
      ) : (
        <div className="grid gap-1 py-2">
          <Header placement={placement} />
          <p className="font-bold">{title}</p>
        </div>
      )}
      {placement.linkUrl ? <VisitLink placement={placement} url={placement.linkUrl} /> : null}
    </aside>
  );
}

/** Lencana lokasi unggulan di daftar dan profil lokasi; kosong bila lokasi tidak diunggulkan. */
export function FeaturedBadge({ locationId }: { locationId: string }) {
  const kind = useExploreStore((s) => s.placements.featuredLocations.get(locationId));
  const owner = useExploreStore((s) => s.placements.featuredPlacementIds.get(locationId));
  const label = usePlacementLabel();
  useEffect(() => {
    if (owner) placementViewed(owner);
  }, [owner]);
  if (!kind) return null;
  return <AdLabel>{label(kind)}</AdLabel>;
}
