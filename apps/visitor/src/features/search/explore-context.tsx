import {
  createSnapshotSearchFromPrepared,
  type DeepLink,
  type ExploreChip,
  type ExploreTarget,
  exploreChips,
  indexSnapshot,
  prepareSnapshotSearch,
  type RestrictedGraph,
  type Snapshot,
  type SnapshotIndex,
  type SnapshotSearch,
  withRestricted,
} from '@indoor/domain';
import {
  buildRouteGraph,
  type ConnectorPreferences,
  type RouteClosure,
  type RouteGraph,
  type RoutePlace,
  type RoutePlan,
} from '@indoor/routing';
import { createContext, type ReactNode, use, useEffect, useMemo, useState } from 'react';
import { type StoreApi, useStore } from 'zustand';
import type { RouteGraphStatus } from '../../data/loadSnapshot';
import { nearestTarget, visitorRoute } from '../route/route-model';
import { sharedState } from '../share/share-model';
import { createExploreStore, type ExploreState } from './explore-store';
import { getCachedSearchIndex, setCachedSearchIndex } from './search-cache';

export interface ExploreData {
  snapshot: Snapshot;
  index: SnapshotIndex;
  search: SnapshotSearch;
  chips: ExploreChip[];
  store: StoreApi<ExploreState>;
  /** Tautan pembuka kunjungan ini (gedung dan lantai awal peta). */
  link: DeepLink | null;
  /** Snapshot dengan graf jalur; `null` selama graf masih dimuat (lihat `useRouteSnapshot`). */
  routeSnapshot: Snapshot | null;
  routeStatus: RouteGraphStatus;
  retryRoute: () => void;
  /**
   * Rute untuk asal, tujuan, dan mode; graf dibangun saat rute pertama diminta dan hasil terakhir
   * diingat, sehingga panel dan peta memakai hitungan yang sama. `null` selama graf dimuat.
   */
  route(
    origin: RoutePlace,
    destination: ExploreTarget,
    accessible: boolean,
    closures: readonly RouteClosure[],
    stops?: readonly ExploreTarget[],
    hoursAt?: number | null,
    preferences?: ConnectorPreferences,
  ): RoutePlan | null;
  nearest(
    origin: RoutePlace,
    candidates: readonly ExploreTarget[],
    accessible: boolean,
    closures: readonly RouteClosure[],
    hoursAt?: number | null,
    preferences?: ConnectorPreferences,
  ): ExploreTarget | null | undefined;
  /**
   * Rute lewat jalur publik dan jalur terbatas kelompok pengguna yang login ("Rute staf");
   * `null` bila pengguna tidak punya jalur terbatas di venue ini.
   */
  staff: Pick<ExploreData, 'route' | 'nearest'> | null;
}

const NO_STOPS: readonly ExploreTarget[] = [];
const NO_PREFERENCES: ConnectorPreferences = {};

function routeCache(snapshot: Snapshot | null): Pick<ExploreData, 'route' | 'nearest'> {
  let graph: RouteGraph | null = null;
  let last: { key: unknown[]; plan: RoutePlan } | null = null;
  // Jam buka edge dinilai pada jam dinding venue, bukan zona perangkat pengunjung.
  const openAt = (hoursAt: number | null | undefined) =>
    snapshot && hoursAt != null ? { at: hoursAt, timeZone: snapshot.venue.timezone } : undefined;
  return {
    route: (
      origin,
      destination,
      accessible,
      closures,
      stops = NO_STOPS,
      hoursAt = null,
      preferences = NO_PREFERENCES,
    ) => {
      if (!snapshot) return null;
      const key = [origin, destination, accessible, closures, stops, hoursAt, preferences];
      if (last && key.every((part, i) => part === last?.key[i])) return last.plan;
      graph ??= buildRouteGraph(snapshot);
      const plan = visitorRoute(graph, snapshot, origin, destination, {
        accessible,
        closures,
        stops,
        openAt: openAt(hoursAt),
        preferences,
      });
      last = { key, plan };
      return plan;
    },
    nearest: (
      origin,
      candidates,
      accessible,
      closures,
      hoursAt = null,
      preferences = NO_PREFERENCES,
    ) => {
      if (!snapshot) return undefined;
      graph ??= buildRouteGraph(snapshot);
      return nearestTarget(graph, snapshot, origin, candidates, {
        accessible,
        closures,
        openAt: openAt(hoursAt),
        preferences,
      });
    },
  };
}

const ExploreContext = createContext<ExploreData | null>(null);

/**
 * Indeks dan pencarian dibangun sekali per snapshot. Pasang dengan `key` venue agar pilihan
 * pengunjung dimulai ulang saat venue berganti.
 */
const READY = (): undefined => undefined;
const NO_RESTRICTED: readonly RestrictedGraph[] = [];

export function ExploreProvider({
  snapshot,
  route,
  link = null,
  restricted = NO_RESTRICTED,
  children,
}: {
  snapshot: Snapshot;
  /** Graf jalur yang dimuat terpisah; tanpa nilai ini `snapshot` dianggap sudah lengkap. */
  route?: { snapshot: Snapshot | null; status: RouteGraphStatus; retry: () => void };
  /** Tautan bagikan atau QR yang membuka Visitor; hanya dibaca saat provider dibuat. */
  link?: DeepLink | null;
  /** Jalur terbatas kelompok pengguna yang login; kosong untuk pengunjung umum dan Info Point. */
  restricted?: readonly RestrictedGraph[];
  children: ReactNode;
}) {
  const index = useMemo(() => indexSnapshot(snapshot), [snapshot]);
  const [search, setSearch] = useState<SnapshotSearch>(() => () => []);
  const [chips, setChips] = useState<ExploreChip[]>([]);
  const [store] = useState(() =>
    createExploreStore({ ...sharedState(snapshot, index, link), eventId: link?.eventId ?? null }),
  );

  useEffect(() => {
    let active = true;
    async function loadSearch() {
      const venueId = snapshot.venue.id;
      const version = snapshot.version;
      let prepared = await getCachedSearchIndex(venueId, version);
      if (!prepared) {
        prepared = prepareSnapshotSearch(snapshot);
        await setCachedSearchIndex(venueId, version, prepared);
      }
      if (active) {
        setSearch(() => createSnapshotSearchFromPrepared(prepared!));
        setChips(exploreChips(snapshot));
      }
    }
    // Tunda pembuatan daftar A-Z dan chip sampai peta tampil (memberi ruang untuk render utama)
    const timer = setTimeout(loadSearch, 100);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [snapshot]);
  const routeSnapshot = route ? route.snapshot : snapshot;
  const routeStatus = route?.status ?? 'ready';
  const retryRoute = route?.retry ?? READY;
  const staffSnapshot = useMemo(
    () => (routeSnapshot && restricted.length ? withRestricted(routeSnapshot, restricted) : null),
    [routeSnapshot, restricted],
  );
  const value = useMemo(
    () => ({
      snapshot,
      index,
      search,
      chips,
      store,
      link,
      routeSnapshot,
      routeStatus,
      retryRoute,
      ...routeCache(routeSnapshot),
      staff: staffSnapshot ? routeCache(staffSnapshot) : null,
    }),
    [
      snapshot,
      index,
      search,
      chips,
      store,
      link,
      routeSnapshot,
      routeStatus,
      retryRoute,
      staffSnapshot,
    ],
  );
  return <ExploreContext value={value}>{children}</ExploreContext>;
}

export function useExplore(): ExploreData {
  const value = use(ExploreContext);
  if (!value) throw new Error('useExplore dipakai di luar ExploreProvider.');
  return value;
}

export function useExploreStore<T>(selector: (state: ExploreState) => T): T {
  return useStore(useExplore().store, selector);
}
