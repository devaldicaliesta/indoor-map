import {
  type DeepLink,
  type FloorId,
  infoPointSnapshot,
  type LocationId,
  type VenueId,
  VenueIdSchema,
} from '@indoor/domain';
import { Skeleton } from '@indoor/ui';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useSearchParams } from 'react-router';
import { PanelMessage } from '../app/panel-message';
import { VisitorShell } from '../app/visitor-shell';
import { useSnapshot } from '../data/loadSnapshot';
import { placementClicked } from '../features/analytics/placement-events';
import { PrivateGate, privateReason } from '../features/private/private-access';
import { showLanguage } from '../i18n';
import { InfoPointModeContext } from '../infopoint/info-point-mode';
import { OfflineBadge } from '../infopoint/offline-badge';
import { useOfflineCache, useReconnect } from '../infopoint/offline-ready';
import { PairingScreen } from '../infopoint/pairing-screen';
import { placementLocation } from '../infopoint/placement-slide';
import { type PlaylistSlide, PromoPlaylist, usePlaylistSlides } from '../infopoint/promo-playlist';
import { useIdle } from '../infopoint/use-idle';
import { useInfoPointDevice } from '../infopoint/use-info-point-device';
import { usePendingUpdate } from '../infopoint/use-pending-update';
import { markerReason, SnapshotExplorer, useUnavailableText } from './venue-page';

/** Permukaan Info Point (huruf 20 px, target sentuh 60 px) selama halaman ini terbuka. */
function useInfoPointSurface() {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.dataset.surface;
    root.dataset.surface = 'info-point';
    // Layar umum: tanpa seleksi teks, klik kanan, atau zoom browser di luar peta.
    const block = (event: Event) => event.preventDefault();
    document.addEventListener('contextmenu', block);
    document.addEventListener('gesturestart', block);
    return () => {
      root.dataset.surface = previous;
      document.removeEventListener('contextmenu', block);
      document.removeEventListener('gesturestart', block);
    };
  }, []);
}

/** Kontras tinggi dan huruf besar (token di `[data-a11y]`) selama mode aksesibilitas aktif. */
function useAccessibleSurface(on: boolean) {
  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    root.dataset.a11y = 'on';
    return () => {
      delete root.dataset.a11y;
    };
  }, [on]);
}

/** Layar penuh pada sentuhan pertama (browser hanya mengizinkannya setelah interaksi). */
function useFullscreenOnTouch() {
  useEffect(() => {
    const enter = () => {
      if (!document.fullscreenElement && document.fullscreenEnabled) {
        void document.documentElement.requestFullscreen().catch(() => undefined);
      }
    };
    window.addEventListener('pointerdown', enter);
    return () => window.removeEventListener('pointerdown', enter);
  }, []);
}

function Message({ title, description }: { title: string; description: string }) {
  return (
    <VisitorShell>
      <PanelMessage title={title} description={description} />
    </VisitorShell>
  );
}

/** Penanda di `latest.json`: layanan dihentikan lisensi atau trial ter-hosting berakhir. */
function MarkerMessage({ reason }: { reason: 'serviceInactive' | 'trialEnded' }) {
  const message = useUnavailableText(reason);
  return <Message title={message.title} description={message.description} />;
}

/**
 * Mode Info Point (`/ip/:code?venue=…`): Visitor yang sama dengan titik asal tetap di posisi
 * layar, peta diputar sesuai arah hadap, keyboard di layar, dan kembali ke tampilan awal serta
 * bahasa bawaan setelah idle.
 */
export function InfoPointPage() {
  const { t } = useTranslation();
  const code = useParams().code ?? '';
  const venue = VenueIdSchema.safeParse(useSearchParams()[0].get('venue'));
  useInfoPointSurface();
  useFullscreenOnTouch();
  if (!venue.success) {
    return (
      <Message
        title={t('infoPoint.notFoundTitle')}
        description={t('infoPoint.notFoundDescription')}
      />
    );
  }
  return <InfoPointScreen key={`${venue.data}/${code}`} venueId={venue.data} code={code} />;
}

function InfoPointScreen({ venueId, code }: { venueId: VenueId; code: string }) {
  const { t } = useTranslation();
  const snapshot = useSnapshot(venueId);
  const reconnecting = useReconnect(snapshot);
  useOfflineCache();
  const device = useInfoPointDevice(venueId, code, snapshot.data?.version ?? null);
  const queryClient = useQueryClient();
  const view = useMemo(
    () => (snapshot.data ? infoPointSnapshot(snapshot.data, code) : null),
    [snapshot.data, code],
  );
  // Setiap sesi pengunjung baru (setelah idle) memasang ulang Visitor dari awal.
  const [session, setSession] = useState(0);
  const [attract, setAttract] = useState(false);
  const [accessible, setAccessible] = useState(false);
  useAccessibleSurface(accessible);
  const [entry, setEntry] = useState<Pick<DeepLink, 'to' | 'eventId'>>({});
  const playlist = view?.infoPoint.playlist ?? null;
  const slides = usePlaylistSlides(view?.snapshot ?? null, playlist);
  const language = view?.infoPoint.defaultLanguage;
  useEffect(() => {
    if (language) showLanguage(language);
  }, [language, session]);
  const applyUpdate = usePendingUpdate(venueId, snapshot.data);
  useIdle(view?.infoPoint.idleSeconds ?? 60, () => {
    if (window.getSelection) window.getSelection()?.removeAllRanges();
    // Versi baru hanya dipasang di sini, saat tidak ada yang memakai layar.
    applyUpdate();
    setEntry({});
    setAccessible(false);
    setSession((s) => s + 1);
    if (playlist) setAttract(true);
  });
  const leavePlaylist = useCallback(
    (slide: PlaylistSlide | null) => {
      setAttract(false);
      if (!slide || !view) return;
      if (slide.kind === 'placement') {
        // Iklan tanpa lokasi tujuan di peta: sentuhan hanya menutup playlist.
        const location = placementLocation(slide.placement, view.snapshot);
        if (!location) return;
        placementClicked(slide.placement.id);
        setEntry({ to: { kind: 'location', locationId: location.id as LocationId } });
        setSession((s) => s + 1);
        return;
      }
      const { event } = slide.listing;
      const locationId = event.locationIds.find((id) =>
        view.snapshot.locations.some((l) => l.id === id),
      );
      setEntry(
        locationId
          ? { to: { kind: 'location', locationId: locationId as LocationId } }
          : { eventId: event.id },
      );
      setSession((s) => s + 1);
    },
    [view],
  );
  const link = useMemo<DeepLink | null>(
    () =>
      view
        ? { venueId, infoPointCode: code, floorId: view.infoPoint.floorId as FloorId, ...entry }
        : null,
    [view, venueId, code, entry],
  );

  if (reconnecting) {
    return (
      <Message
        title={t('infoPoint.connectingTitle')}
        description={t('infoPoint.connectingDescription')}
      />
    );
  }
  if (snapshot.isPending) {
    return (
      <VisitorShell>
        <Skeleton className="h-24" />
      </VisitorShell>
    );
  }
  const marker = markerReason(snapshot.error);
  if (marker) return <MarkerMessage reason={marker} />;
  const gate = privateReason(snapshot.error);
  if (gate) {
    return (
      <VisitorShell>
        <PrivateGate reason={gate} onChange={() => void queryClient.invalidateQueries()} />
      </VisitorShell>
    );
  }
  if (!view || !link) {
    return (
      <Message
        title={t('infoPoint.notFoundTitle')}
        description={t('infoPoint.notFoundDescription')}
      />
    );
  }
  if (device.access === 'pairing') {
    return <PairingScreen venueId={venueId} code={code} onPaired={device.paired} />;
  }
  if (device.access === 'checking') {
    return (
      <VisitorShell>
        <Skeleton className="h-24" />
      </VisitorShell>
    );
  }
  return (
    <InfoPointModeContext.Provider value={{ code, accessible, setAccessible }}>
      <div
        data-info-point-code={code}
        data-session={session}
        data-version={view.snapshot.version}
        className="contents select-none"
      >
        <SnapshotExplorer key={session} snapshot={view.snapshot} link={link} />
      </div>
      {attract && playlist ? (
        <PromoPlaylist
          snapshot={view.snapshot}
          slides={slides}
          slideSeconds={playlist.slideSeconds}
          onTouch={leavePlaylist}
        />
      ) : null}
      <OfflineBadge />
    </InfoPointModeContext.Provider>
  );
}
