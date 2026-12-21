import {
  type AnalyticsContext,
  type AnalyticsEvent,
  analyticsDevice,
  analyticsRouteEdges,
  analyticsSource,
  type ExploreTarget,
  normalizeAnalyticsQuery,
  type SnapshotIndex,
  type VenueId,
} from '@indoor/domain';
import type { RoutePlace } from '@indoor/routing';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { data } from '../../data/client';
import { useInfoPointMode } from '../../infopoint/info-point-mode';
import { routePlanFor } from '../route/use-route-plan';
import { useExplore } from '../search/explore-context';
import type { ExploreState } from '../search/explore-store';
import { setPlacementSink } from './placement-events';
import { createRouteRecorder } from './route-recorder';
import { onBeforeHide, privacyChoice, subscribePrivacy, track } from './tracker';

export const SEARCH_SETTLE_MS = 1_200;

type Payload = AnalyticsEvent extends infer E
  ? E extends AnalyticsEvent
    ? Omit<E, keyof AnalyticsContext>
    : never
  : never;
type RoutePayload = Extract<Payload, { kind: 'route' }>;

export const analyticsConfigQuery = {
  queryKey: ['analytics-config'] as const,
  queryFn: () => data.analytics.config(),
  staleTime: 10 * 60_000,
};

export function usePrivacyChoice() {
  return useSyncExternalStore(subscribePrivacy, privacyChoice, privacyChoice);
}

export function useAnalyticsConfig(enabled = true) {
  return useQuery({ ...analyticsConfigQuery, enabled }).data ?? null;
}

function embedded(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function targetEvent(target: ExploreTarget) {
  return { targetKind: target.kind, targetId: target.id };
}

function originEvent(index: SnapshotIndex, origin: RoutePlace) {
  switch (origin.kind) {
    case 'origin_point':
      return { originKind: 'origin_point' as const, originRef: origin.code };
    case 'info_point':
      return { originKind: 'info_point' as const, originRef: origin.code };
    case 'location':
      return { originKind: 'location' as const, originRef: origin.locationId };
    case 'feature': {
      const kind = index.features.get(origin.featureId)?.properties.kind;
      return {
        originKind: kind === 'facility' ? ('facility' as const) : ('unit' as const),
        originRef: origin.featureId,
      };
    }
    default:
      return { originKind: 'point' as const, originRef: null };
  }
}

export function useAnalytics(enabled: boolean) {
  const explore = useExplore();
  const { snapshot, index, store, search, link, routeStatus } = explore;
  const { i18n } = useTranslation();
  const infoPoint = useInfoPointMode();
  const config = useAnalyticsConfig(enabled);
  const { optedOut } = usePrivacyChoice();
  const active = enabled && config?.enabled === true && (infoPoint !== null || !optedOut);
  const kioskCode = infoPoint?.code ?? null;
  const latest = useRef({ search, index, i18n, link, explore });
  latest.current = { search, index, i18n, link, explore };
  const routeGraphChanged = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!active) return;
    const venueId = snapshot.venue.id as VenueId;
    const origin = analyticsSource(latest.current.link, {
      infoPointCode: kioskCode,
      embedded: embedded(),
    });
    const device = analyticsDevice({
      kiosk: kioskCode !== null,
      width: window.innerWidth,
      coarsePointer: window.matchMedia?.('(pointer: coarse)').matches ?? false,
    });
    const context = (): AnalyticsContext => ({
      ...origin,
      device,
      language: latest.current.i18n.resolvedLanguage === 'en' ? 'en' : 'id',
    });
    const send = (event: Payload) => {
      // Pembersihan efek berjalan setelah pengunjung menolak; sisa antrean tidak boleh terkirim.
      if (kioskCode === null && privacyChoice().optedOut) return;
      track(venueId, { ...context(), ...event } as AnalyticsEvent);
    };
    const routes = createRouteRecorder<RoutePayload>({
      send,
      loading: () => latest.current.explore.routeStatus === 'loading',
      edges: (seq) => {
        const state = store.getState();
        if (state.routeSeq !== seq) return null;
        try {
          const choosing = state.originMode !== 'off';
          const plan = routePlanFor(latest.current.explore, { ...state, choosing });
          return plan?.ok ? analyticsRouteEdges(plan.route.edgeIds, snapshot.version) : null;
        } catch {
          // Dipanggil dari dalam `set` store: galat di sini tidak boleh menahan pembaruan tampilan.
          return null;
        }
      },
    });
    routeGraphChanged.current = routes.graphChanged;
    // Halaman bisa ditutup sebelum graf selesai dimuat: rute yang menunggu dicatat tanpa ruas.
    const stopHide = onBeforeHide(routes.close);
    const sendRoute = (state: ExploreState) => {
      const target = state.stops.at(-1) ?? state.destination;
      routes.request(
        state.routeSeq,
        state.origin && target
          ? {
              kind: 'route',
              ...targetEvent(target),
              ...originEvent(latest.current.index, state.origin),
            }
          : null,
      );
    };

    send({ kind: 'visit' });
    setPlacementSink(send);
    const initial = store.getState();
    if (initial.detail?.kind === 'location') {
      send({ kind: 'location', targetKind: 'location', targetId: initial.detail.id });
    }
    if (initial.routeSeq > 0) sendRoute(initial);

    let lastQuery = '';
    let pending: { query: string; raw: string; timer: number } | null = null;
    const commit = () => {
      if (!pending) return;
      window.clearTimeout(pending.timer);
      const { query, raw } = pending;
      pending = null;
      if (query === lastQuery) return;
      lastQuery = query;
      send({ kind: 'search', query, resultCount: latest.current.search(raw).length });
    };
    const unsubscribe = store.subscribe((state, previous) => {
      if (state.query !== previous.query) {
        const query = normalizeAnalyticsQuery(state.query);
        if (!query) commit();
        else if (pending?.query !== query) {
          if (pending) window.clearTimeout(pending.timer);
          pending = { query, raw: state.query, timer: window.setTimeout(commit, SEARCH_SETTLE_MS) };
        }
      }
      if (state.detail !== previous.detail || state.routeSeq !== previous.routeSeq) commit();
      if (state.detail !== previous.detail && state.detail?.kind === 'location') {
        send({ kind: 'location', targetKind: 'location', targetId: state.detail.id });
        // Membuka lokasi unggulan adalah klik iklan yang mengunggulkannya.
        const placementId = state.placements.featuredPlacementIds.get(state.detail.id);
        if (placementId) send({ kind: 'placement_click', placementId });
      }
      if (state.routeSeq !== previous.routeSeq) sendRoute(state);
    });
    return () => {
      setPlacementSink(null);
      commit();
      routes.close();
      stopHide();
      routeGraphChanged.current = null;
      unsubscribe();
    };
  }, [active, snapshot, kioskCode, store]);

  useEffect(() => {
    if (routeStatus !== 'loading') routeGraphChanged.current?.();
  }, [routeStatus]);
}
