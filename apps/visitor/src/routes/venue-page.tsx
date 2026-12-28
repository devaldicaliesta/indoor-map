import { DataError, SERVICE_INACTIVE, TRIAL_ENDED } from '@indoor/data';
import {
  type DeepLink,
  decodeDeepLink,
  type LanguageCode,
  parseVenueRef,
  type Snapshot,
  type VenueId,
  type VenueSlug,
} from '@indoor/domain';
import { Button, Skeleton } from '@indoor/ui';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useParams } from 'react-router';
import { PanelMessage } from '../app/panel-message';
import { useMediaQuery } from '../app/use-media-query';
import { DESKTOP_QUERY, VisitorShell } from '../app/visitor-shell';
import { data } from '../data/client';
import { useRouteSnapshot, useSnapshot } from '../data/loadSnapshot';
import { takeSlugPrefetch } from '../data/prefetch';
import { useRestrictedGraphs } from '../data/restricted-graphs';
import { PrivacyNotice } from '../features/analytics/privacy-notice';
import { useAnalytics } from '../features/analytics/use-analytics';
import { closuresQuery, useLiveClosures } from '../features/closures/use-live-closures';
import { useLiveEvents } from '../features/events/use-live-events';
import { VenueMap } from '../features/map/venue-map';
import { PlacementsSync } from '../features/placements/use-live-placements';
import { PrivateGate, privateReason } from '../features/private/private-access';
import { useEdgeHours } from '../features/route/use-edge-hours';
import { ExploreProvider, useExplore, useExploreStore } from '../features/search/explore-context';
import { DetailBackBar, ExplorePanel } from '../features/search/explore-panel';
import { VenueSearch } from '../features/search/venue-search';
import { useTextMode } from '../features/text-mode/text-mode';
import { ShowMapButton, TextModeSkipLink } from '../features/text-mode/text-mode-controls';
import { useTextModeFocus } from '../features/text-mode/use-text-mode-focus';
import { useExplorerTour } from '../features/venue/use-explorer-tour';
import { useVenueBranding } from '../features/venue/use-venue-branding';
import { useVenueLabels } from '../features/venue/use-venue-labels';
import { VenueInfo } from '../features/venue/venue-info';
import { applyVenueLanguage, showLanguage } from '../i18n';
import { useInfoPointMode } from '../infopoint/info-point-mode';

type UnavailableReason = 'unavailable' | 'serviceInactive' | 'trialEnded';

/** Judul dan penjelasan per alasan peta tidak bisa dibuka; kunci ditulis utuh (uji i18n). */
export function useUnavailableText(reason: UnavailableReason) {
  const { t } = useTranslation();
  switch (reason) {
    case 'serviceInactive':
      return {
        title: t('venue.serviceInactiveTitle'),
        description: t('venue.serviceInactiveDescription'),
      };
    case 'trialEnded':
      return { title: t('venue.trialEndedTitle'), description: t('venue.trialEndedDescription') };
    default:
      return { title: t('venue.unavailableTitle'), description: t('venue.unavailableDescription') };
  }
}

/** Belum ada peta terbit, layanan dihentikan karena lisensi, atau trial ter-hosting berakhir. */
function Unavailable({ reason = 'unavailable' }: { reason?: UnavailableReason }) {
  const message = useUnavailableText(reason);
  return (
    <VisitorShell>
      <PanelMessage title={message.title} description={message.description} />
    </VisitorShell>
  );
}

/** Penanda di `latest.json` (lisensi, trial) menjadi alasan yang ditampilkan; selain itu null. */
export function markerReason(error: unknown): 'serviceInactive' | 'trialEnded' | null {
  if (!(error instanceof DataError)) return null;
  if (error.code === SERVICE_INACTIVE) return 'serviceInactive';
  if (error.code === TRIAL_ENDED) return 'trialEnded';
  return null;
}

function Loading() {
  return (
    <VisitorShell>
      <div className="grid gap-2" aria-busy="true">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </VisitorShell>
  );
}

function LoadFailed({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  const { t } = useTranslation();
  const busy = error instanceof DataError && error.kind === 'busy';
  return (
    <VisitorShell>
      <div className="grid justify-items-start gap-3">
        <PanelMessage
          title={busy ? t('venue.busyTitle') : t('venue.loadFailedTitle')}
          description={busy ? t('venue.busyDescription') : t('venue.loadFailedDescription')}
        />
        <Button onClick={onRetry}>{t('venue.retry')}</Button>
      </div>
    </VisitorShell>
  );
}

function VenueView({ venueId }: { venueId: VenueId }) {
  const snapshot = useSnapshot(venueId);
  // Penutupan hanya butuh id venue: diminta bersamaan dengan snapshot, bukan sesudahnya.
  const queryClient = useQueryClient();
  useEffect(() => {
    void queryClient.prefetchQuery(closuresQuery(venueId));
  }, [queryClient, venueId]);
  const location = useLocation();
  // Dibaca sekali per pembukaan: berpindah keadaan di dalam Visitor tidak mengubah URL. Path
  // ditulis ulang dengan id venue agar parameter tautan juga berlaku untuk alamat slug.
  const [link] = useState(() => decodeDeepLink(`/v/${venueId}${location.search}`));
  useVisitLanguage(link, snapshot.data?.venue.defaultLanguage);

  if (snapshot.isPending) return <Loading />;
  if (snapshot.error) {
    if (snapshot.error instanceof DataError && snapshot.error.kind === 'not_found') {
      return <Unavailable />;
    }
    const marker = markerReason(snapshot.error);
    if (marker) return <Unavailable reason={marker} />;
    const gate = privateReason(snapshot.error);
    if (gate) {
      return (
        <VisitorShell>
          <PrivateGate reason={gate} onChange={() => void queryClient.invalidateQueries()} sso />
        </VisitorShell>
      );
    }
    return <LoadFailed error={snapshot.error} onRetry={() => void snapshot.refetch()} />;
  }

  return <SnapshotExplorer key={venueId} snapshot={snapshot.data} link={link} />;
}

/** Bahasa kunjungan: dari tautan bila ada, selain itu bahasa bawaan venue. */
export function useVisitLanguage(link: DeepLink | null, defaultLanguage: LanguageCode | undefined) {
  useEffect(() => {
    // Bahasa di tautan bagikan berlaku untuk kunjungan ini tanpa mengganti pilihan tersimpan.
    if (link?.language) showLanguage(link.language);
    else if (defaultLanguage) applyVenueLanguage(defaultLanguage);
  }, [defaultLanguage, link]);
}

/** Visitor untuk satu snapshot: published (`/v/:venueId`) atau draft dari preview Admin. */
export function SnapshotExplorer({
  snapshot,
  link,
  autoTour = true,
  analytics = true,
  placements = true,
}: {
  snapshot: Snapshot;
  link: DeepLink | null;
  /** Pratinjau Admin mematikan tur otomatis. */
  autoTour?: boolean;
  analytics?: boolean;
  /** Pratinjau Admin menilai peta draft, bukan iklan. */
  placements?: boolean;
}) {
  const route = useRouteSnapshot(snapshot);
  // Info Point selalu memakai rute publik, walau perangkatnya pernah dipakai login.
  const infoPoint = useInfoPointMode();
  const restricted = useRestrictedGraphs(snapshot, !infoPoint);
  return (
    <ExploreProvider snapshot={snapshot} route={route} link={link} restricted={restricted}>
      <VenueExplorer
        snapshot={snapshot}
        autoTour={autoTour}
        analytics={analytics}
        placements={placements && !infoPoint}
      />
    </ExploreProvider>
  );
}

/** Peta dengan pencarian, chip, daftar, dan detail; semuanya dari snapshot di perangkat. */
function VenueExplorer({
  snapshot,
  autoTour,
  analytics,
  placements,
}: {
  snapshot: Snapshot;
  autoTour: boolean;
  analytics: boolean;
  /** Info Point hanya menayangkan iklan di slide idle, tidak saat pengunjung memakai peta. */
  placements: boolean;
}) {
  const { t } = useTranslation();
  const brand = useVenueBranding(snapshot);
  useVenueLabels(snapshot);
  const tour = useExplorerTour(brand.name, autoTour);
  useLiveClosures(snapshot);
  useEdgeHours();
  useLiveEvents(snapshot);
  useAnalytics(analytics);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const sheetSnap = useExploreStore((s) => s.sheetSnap);
  const setSheetSnap = useExploreStore((s) => s.setSheetSnap);
  const hasDetail = useExploreStore((s) => s.detail !== null);
  const textMode = useTextMode();
  useTextModeFocus(textMode);
  const { store } = useExplore();
  useEffect(() => {
    // Event menunggu peta siap; tanpa peta tidak ada yang ditunggu.
    if (textMode) store.getState().setMapReady();
  }, [textMode, store]);
  // Mode teks memakai susunan panel desktop (tombol kembali di panel, petunjuk daftar).
  const panelDesktop = isDesktop || textMode;
  return (
    <>
      <TextModeSkipLink />
      {placements ? <PlacementsSync snapshot={snapshot} /> : null}
      <PrivacyNotice enabled={analytics} />
      <VisitorShell
        title={brand.name}
        logoUrl={brand.logoUrl}
        actions={
          <>
            {textMode ? <ShowMapButton /> : null}
            {tour.infoPointButton}
            <VenueInfo snapshot={snapshot} onTour={tour.start} />
          </>
        }
        map={textMode ? undefined : <VenueMap snapshot={snapshot} />}
        search={
          // Di HP kolom cari terlalu sempit untuk nama venue; logo yang menandai venue.
          <VenueSearch
            placeholder={panelDesktop ? t('search.placeholderIn', { name: brand.name }) : undefined}
          />
        }
        mobileHeader={hasDetail && !textMode ? <DetailBackBar /> : undefined}
        sheet={{ snap: sheetSnap, onSnapChange: setSheetSnap }}
        textMode={textMode}
      >
        <ExplorePanel desktop={panelDesktop} />
      </VisitorShell>
    </>
  );
}

/** `/v/<slug>`: penunjuk slug dibaca dari Storage, lalu sama dengan `/v/<id>`. */
function SlugVenueView({ slug }: { slug: VenueSlug }) {
  const venue = useQuery({
    queryKey: ['venue-slug', slug],
    queryFn: () =>
      data.snapshots.venueIdForSlug(slug, takeSlugPrefetch(data.snapshots.slugPointerUrl(slug))),
    staleTime: Number.POSITIVE_INFINITY,
  });
  if (venue.isPending) return <Loading />;
  if (venue.error) {
    if (venue.error instanceof DataError && venue.error.kind === 'not_found') {
      return <Unavailable />;
    }
    return <LoadFailed error={venue.error} onRetry={() => void venue.refetch()} />;
  }
  return <VenueView venueId={venue.data} />;
}

export function VenuePage() {
  const ref = parseVenueRef(useParams().venue);
  if (!ref) return <Unavailable />;
  return ref.kind === 'id' ? (
    <VenueView venueId={ref.venueId} />
  ) : (
    <SlugVenueView slug={ref.slug} />
  );
}
