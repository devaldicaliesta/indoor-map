import {
  deepLinkUrl,
  indexSnapshot,
  initialMapView,
  type LocationId,
  LocationIdSchema,
  mapLabels,
  parseVenueRef,
  type Snapshot,
  selectionHighlight,
  type VenueId,
  type VenueSlug,
  viewShowing,
  visibleFloorIds,
} from '@indoor/domain';
import {
  createMap,
  type MapInstance,
  setBasemap,
  setFacilityIcons,
  setFloorData,
  setHighlight,
  setLabels,
} from '@indoor/map-core';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useParams } from 'react-router';
import { data } from '../../data/client';
import { useSnapshot } from '../../data/loadSnapshot';
import { highlightBounds } from '../map/explore-map';
import { categoryIconSpecs, facilityIconSpecs } from '../map/facility-icons';
import { LABEL_FONT } from '../map/label-font';
import { useMapAvailable } from '../map/map-support';
import { useShownSnapshot } from '../map/use-shown-snapshot';
import { floorCollection } from '../map/venue-map';
import { privateReason } from '../private/private-access';

const PADDING_PX = 40;
const MAX_ZOOM = 19;

const INTERACTIONS = [
  'scrollZoom',
  'boxZoom',
  'dragRotate',
  'dragPan',
  'keyboard',
  'doubleClickZoom',
  'touchZoomRotate',
  'touchPitch',
] as const;

function disableInteractions(map: MapInstance) {
  for (const handler of INTERACTIONS) map[handler].disable();
}

function useMinimapScene(published: Snapshot, locationId: LocationId) {
  const snapshot = useShownSnapshot(published);
  return useMemo(() => {
    const index = indexSnapshot(snapshot);
    const location = index.locations.get(locationId);
    if (!location) return null;
    const highlight = selectionHighlight(snapshot, index, { kind: 'location', id: locationId });
    const view = viewShowing(
      snapshot,
      index,
      initialMapView(snapshot),
      highlight.featureIds,
      highlight.preferredFloorId,
    );
    const floorIds = view?.floorId ? visibleFloorIds(snapshot, view.floorId) : [];
    const bounds = highlightBounds(index, highlight.featureIds, floorIds);
    return {
      name: location.name,
      featureIds: highlight.featureIds,
      features: floorCollection(snapshot, floorIds),
      labels: mapLabels(snapshot, floorIds, [locationId]),
      bounds,
    };
  }, [snapshot, locationId]);
}

type Scene = NonNullable<ReturnType<typeof useMinimapScene>>;

function MinimapCanvas({ snapshot, scene }: { snapshot: Snapshot; scene: Scene }) {
  const { t } = useTranslation();
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const { bounds } = scene;

  useEffect(() => {
    if (!container || !bounds) return;
    const [[minX, minY], [maxX, maxY]] = bounds;
    let map: MapInstance;
    try {
      map = createMap(container, {
        center: [(minX + maxX) / 2, (minY + maxY) / 2],
        zoom: 18,
        display: { heights: snapshot.venue.display.heights, colors: snapshot.venue.display.colors },
        labelFont: LABEL_FONT,
        modelUrl: data.snapshots.assetUrl,
      });
    } catch {
      return;
    }
    disableInteractions(map);
    map.getCanvas().setAttribute('aria-label', t('minimap.canvas', { name: scene.name }));
    map.once('load', () => {
      if (snapshot.basemap) setBasemap(map, snapshot.basemap);
      void setFacilityIcons(
        map,
        [
          ...facilityIconSpecs(snapshot.facilityTypes),
          ...categoryIconSpecs(snapshot.categories, snapshot.locationTypes),
        ],
        { background: snapshot.venue.display.colors.facility },
      );
      setFloorData(map, scene.features);
      setLabels(map, scene.labels);
      setHighlight(map, scene.featureIds);
      map.fitBounds(bounds, { padding: PADDING_PX, maxZoom: MAX_ZOOM, duration: 0 });
      map.once('idle', () => setReady(true));
    });
    return () => map.remove();
  }, [container, snapshot, scene, bounds, t]);

  return (
    <div
      ref={setContainer}
      className="h-full w-full"
      data-testid="minimap-map"
      data-ready={ready ? 'true' : 'false'}
    />
  );
}

function MinimapFrame({
  href,
  name,
  children,
}: {
  href: string | null;
  name: string | null;
  children?: React.ReactNode;
}) {
  const { t } = useTranslation();
  const body = (
    <>
      {children ? <div className="absolute inset-0">{children}</div> : null}
      {name ? (
        <span className="absolute top-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-sm bg-surface px-2 py-1 font-bold text-sm shadow-float">
          {name}
        </span>
      ) : null}
      {href ? (
        <span className="absolute right-2 bottom-2 rounded-sm bg-ink px-2 py-1 font-bold text-sm text-surface shadow-float">
          {t('minimap.open')} ↗
        </span>
      ) : null}
    </>
  );
  const className = 'relative block h-dvh w-full overflow-hidden bg-canvas text-ink';
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={className}
      aria-label={name ? t('minimap.openLocation', { name }) : t('minimap.open')}
    >
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}

function MinimapMessage({ text }: { text: string }) {
  return (
    <div className="grid h-dvh place-items-center bg-canvas p-4 text-center text-ink-muted text-sm">
      {text}
    </div>
  );
}

function MinimapVenue({ venueId, locationId }: { venueId: VenueId; locationId: LocationId }) {
  const { t } = useTranslation();
  const snapshot = useSnapshot(venueId);
  if (snapshot.isPending) return <MinimapMessage text={t('minimap.loading')} />;
  if (snapshot.error) {
    return (
      <MinimapMessage
        text={privateReason(snapshot.error) ? t('private.minimap') : t('minimap.unavailable')}
      />
    );
  }
  return <MinimapContent snapshot={snapshot.data} locationId={locationId} />;
}

function MinimapContent({ snapshot, locationId }: { snapshot: Snapshot; locationId: LocationId }) {
  const { t } = useTranslation();
  const available = useMapAvailable();
  const scene = useMinimapScene(snapshot, locationId);
  if (!scene) return <MinimapMessage text={t('minimap.locationMissing')} />;
  const href = deepLinkUrl(window.location.origin, {
    venueId: snapshot.venue.id as VenueId,
    locationId,
  });
  return (
    <MinimapFrame href={href} name={scene.name}>
      {available && scene.bounds ? <MinimapCanvas snapshot={snapshot} scene={scene} /> : null}
    </MinimapFrame>
  );
}

function MinimapSlug({ slug, locationId }: { slug: VenueSlug; locationId: LocationId }) {
  const { t } = useTranslation();
  const venue = useQuery({
    queryKey: ['venue-slug', slug],
    queryFn: () => data.snapshots.venueIdForSlug(slug),
    staleTime: Number.POSITIVE_INFINITY,
  });
  if (venue.isPending) return <MinimapMessage text={t('minimap.loading')} />;
  if (venue.error) return <MinimapMessage text={t('minimap.unavailable')} />;
  return <MinimapVenue venueId={venue.data} locationId={locationId} />;
}

export function MinimapPage() {
  const { t } = useTranslation();
  const ref = parseVenueRef(useParams().venue);
  const { search } = useLocation();
  const location = LocationIdSchema.safeParse(new URLSearchParams(search).get('loc'));
  const locationId = location.success ? location.data : null;
  if (!ref || !locationId) return <MinimapMessage text={t('minimap.locationMissing')} />;
  return ref.kind === 'id' ? (
    <MinimapVenue venueId={ref.venueId} locationId={locationId} />
  ) : (
    <MinimapSlug slug={ref.slug} locationId={locationId} />
  );
}
