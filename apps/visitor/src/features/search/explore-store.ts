import type { Closure, LivePlacements, VenueEvent } from '@indoor/domain';
import {
  type DirectoryFilter,
  type ExploreSelection,
  type ExploreTarget,
  NO_DIRECTORY_FILTER,
} from '@indoor/domain';
import type { ConnectorPreferences, RoutePlace } from '@indoor/routing';
import { createStore } from 'zustand';
import type { SheetSnap } from '../../components/sheet-snap';

/** Daftar yang dibuka lewat chip atau hasil cari. */
export type ExploreList =
  | { kind: 'category'; id: string }
  | { kind: 'facility_type'; id: string }
  | { kind: 'safety' }
  | { kind: 'directory' }
  | { kind: 'events' };

/** Daftar yang punya tombol rute terdekat: satu jenis fasilitas, atau pintu keluar (keselamatan). */
export type NearestList = Extract<ExploreList, { kind: 'facility_type' | 'safety' }>;

/**
 * `fit`: kamera membingkai pilihan (dipilih dari daftar); `pan`: hanya digeser agar tidak
 * tertutup panel (diketuk di peta, sudah terlihat di layar).
 */
export type FocusMode = 'fit' | 'pan';

/**
 * Menentukan titik asal: `choose` = cari tempat lalu "Saya di sini" (atau beralih ke ketuk peta),
 * `tap` = ketukan peta berikutnya menjadi titik asal.
 */
export type OriginMode = 'off' | 'choose' | 'tap';

export interface ExploreState {
  /** Kueri setelah jeda ketik; kosong berarti tidak sedang mencari. */
  query: string;
  list: ExploreList | null;
  detail: ExploreTarget | null;
  directoryFilter: DirectoryFilter;
  /** Tinggi bottom sheet di HP, juga dipakai peta sebagai ruang tepi kamera. */
  sheetSnap: SheetSnap;
  /** Naik setiap kali pengunjung memilih sesuatu, agar kamera bergerak sekali per pilihan. */
  focus: { seq: number; mode: FocusMode };
  /** Titik asal rute; dari QR (`?o=`), "Saya di sini", atau ketuk peta. */
  origin: RoutePlace | null;
  /** Naik setiap titik asal berganti, agar peta berpusat di sana sekali. */
  originSeq: number;
  originMode: OriginMode;
  /** Tujuan "Rute ke sini"; panel rute tampil bila titik asal sudah ada. */
  destination: ExploreTarget | null;
  stops: readonly ExploreTarget[];
  /** Rute terdekat yang menunggu dihitung (menunggu titik asal bila belum ada). */
  nearestFor: NearestList | null;
  /** Rute terdekat tidak ditemukan; pesannya tampil di daftar yang memintanya. */
  nearestMissing: NearestList | null;
  /** Rute kursi roda: hanya jalur dan konektor yang aksesibel. */
  accessible: boolean;
  /** Preferensi konektor (utamakan eskalator, hindari tangga); objek baru setiap berubah. */
  preferences: ConnectorPreferences;
  /** Pengguna yang login memakai jalur terbatas kelompoknya bila ada ("Rute staf"). */
  staffRoute: boolean;
  /** Langkah yang sedang dilihat di mode langkah; `null` = daftar langkah. */
  activeStep: number | null;
  /** Naik setiap rute baru dihitung untuk asal/tujuan/mode baru, agar kamera membingkainya sekali. */
  routeSeq: number;
  /** Penutupan yang sedang berlaku dan sasarannya ada di snapshot; dibaca ulang tiap menit. */
  closures: readonly Closure[];
  /**
   * Saat penilaian jam buka edge terakhir yang mengubah himpunan edge yang tutup; `null` = jam
   * buka belum dinilai (graf belum termuat atau venue tanpa edge berjam).
   */
  hoursAt: number | null;
  events: readonly VenueEvent[];
  eventId: string | null;
  /** Iklan dan sponsor yang sedang tayang menurut jam di perangkat. */
  placements: LivePlacements;
  mapReady: boolean;

  search(query: string): void;
  /** Membuka daftar dan mengosongkan pencarian (hasil cari berupa kategori atau jenis fasilitas). */
  openList(list: ExploreList): void;
  /** Chip bersifat sakelar: membuka daftar yang sama lagi menutupnya. */
  toggleList(list: ExploreList): void;
  closeList(): void;
  openDetail(target: ExploreTarget, mode?: FocusMode): void;
  closeDetail(): void;
  setDirectoryFilter(filter: DirectoryFilter): void;
  setSheetSnap(snap: SheetSnap): void;
  /** "Rute ke sini": tanpa titik asal, pengunjung diminta menentukannya lebih dulu. */
  requestRoute(target: ExploreTarget): void;
  requestNearest(list: NearestList): void;
  resolveNearest(target: ExploreTarget | null): void;
  addStop(target: ExploreTarget): void;
  removeDestination(index: number): void;
  /** Ganti titik asal dari panel rute atau penanda "Anda di sini". */
  chooseOrigin(): void;
  tapOrigin(): void;
  setOrigin(place: RoutePlace): void;
  cancelOrigin(): void;
  closeRoute(): void;
  setAccessible(accessible: boolean): void;
  setPreferences(preferences: ConnectorPreferences): void;
  setStaffRoute(staffRoute: boolean): void;
  /** Tukar asal dan tujuan; hanya untuk asal berupa tempat (bukan QR atau titik di peta). */
  swap(origin: RoutePlace, destination: ExploreTarget): void;
  showStep(step: number | null): void;
  setClosures(closures: readonly Closure[]): void;
  setHoursAt(at: number): void;
  setEvents(events: readonly VenueEvent[]): void;
  setPlacements(placements: LivePlacements): void;
  openEvent(id: string): void;
  closeEvent(): void;
  setMapReady(): void;
}

export const NO_PLACEMENTS: LivePlacements = {
  banner: null,
  searchFeatured: null,
  featuredLocations: new Map(),
  featuredPlacementIds: new Map(),
};

const INITIAL = {
  query: '',
  list: null,
  detail: null,
  directoryFilter: NO_DIRECTORY_FILTER,
  sheetSnap: 'peek' as SheetSnap,
  focus: { seq: 0, mode: 'fit' as FocusMode },
  originSeq: 0,
  originMode: 'off' as OriginMode,
  destination: null,
  stops: [] as readonly ExploreTarget[],
  nearestFor: null as NearestList | null,
  nearestMissing: null as NearestList | null,
  accessible: false,
  preferences: {} as ConnectorPreferences,
  // Staf masuk justru untuk jalur khususnya; bisa dimatikan untuk menunjukkan rute pengunjung.
  staffRoute: true,
  activeStep: null,
  routeSeq: 0,
  closures: [] as readonly Closure[],
  hoursAt: null as number | null,
  events: [] as readonly VenueEvent[],
  eventId: null as string | null,
  placements: NO_PLACEMENTS,
  mapReady: false,
};

export const MAX_ROUTE_STOPS = 4;

export const listKey = (list: ExploreList) =>
  'id' in list ? `${list.kind}:${list.id}` : list.kind;
const sameList = (a: ExploreList | null, b: ExploreList) => a !== null && listKey(a) === listKey(b);

/** Satu store per venue yang dibuka (dibuat ExploreProvider), jadi pilihan tidak terbawa ke venue lain. */
/** Isi sama (dibaca ulang tiap menit): rute tidak dihitung ulang dan mode langkah tidak direset. */
export function sameClosures(a: readonly Closure[], b: readonly Closure[]): boolean {
  const key = (c: Closure) =>
    [c.id, c.featureId, c.edgeId, c.connectorId, c.reason, c.startsAt, c.endsAt].join('|');
  return a.length === b.length && a.every((c, i) => key(c) === key(b[i] as Closure));
}

export function sameEvents(a: readonly VenueEvent[], b: readonly VenueEvent[]): boolean {
  return a.length === b.length && JSON.stringify(a) === JSON.stringify(b);
}

/** Isi sama (dihitung ulang tiap 30 detik): tidak ada render ulang di daftar lokasi. */
export function samePlacements(a: LivePlacements, b: LivePlacements): boolean {
  const key = (p: LivePlacements) =>
    JSON.stringify([
      p.banner,
      p.searchFeatured,
      [...p.featuredLocations],
      [...p.featuredPlacementIds],
    ]);
  return key(a) === key(b);
}

/** Keadaan awal dari tautan bagikan atau QR; tanpa tautan semuanya kosong. */
export interface InitialExplore {
  detail?: ExploreTarget | null;
  origin?: RoutePlace | null;
  destination?: ExploreTarget | null;
  accessible?: boolean;
  eventId?: string | null;
}

function initialState({
  detail = null,
  origin = null,
  destination = null,
  accessible = false,
  eventId = null,
}: InitialExplore) {
  if (destination) {
    return {
      origin,
      destination,
      accessible,
      // Tautan rute tanpa asal yang masih berlaku meminta pengunjung menentukan asalnya.
      originMode: (origin ? 'off' : 'choose') as OriginMode,
      sheetSnap: 'half' as SheetSnap,
      routeSeq: origin ? 1 : 0,
    };
  }
  if (eventId && !detail) {
    return {
      origin,
      accessible,
      list: { kind: 'events' } as ExploreList,
      eventId,
      sheetSnap: 'half' as SheetSnap,
    };
  }
  return {
    origin,
    accessible,
    detail,
    sheetSnap: (detail ? 'half' : 'peek') as SheetSnap,
    focus: { seq: detail ? 1 : 0, mode: 'fit' as FocusMode },
  };
}

export const createExploreStore = (initial: InitialExplore = {}) =>
  createStore<ExploreState>()((set, get) => ({
    ...INITIAL,
    ...initialState(initial),

    search: (query) =>
      set((s) => ({
        query,
        detail: null,
        eventId: null,
        sheetSnap: query ? 'full' : s.list ? 'half' : 'peek',
      })),

    openList: (list) =>
      set((s) => ({
        list,
        detail: null,
        eventId: null,
        query: '',
        sheetSnap: list.kind === 'directory' ? 'full' : 'half',
        focus: { seq: s.focus.seq + 1, mode: 'fit' },
      })),

    toggleList: (list) => {
      if (sameList(get().list, list)) {
        set({ list: null, detail: null, eventId: null, sheetSnap: 'peek' });
      } else get().openList(list);
    },

    closeList: () => set({ list: null, sheetSnap: 'peek' }),

    openDetail: (detail, mode = 'fit') =>
      set((s) => ({
        detail,
        eventId: null,
        sheetSnap: 'half',
        focus: { seq: s.focus.seq + 1, mode },
      })),

    closeDetail: () =>
      set((s) => ({
        detail: null,
        sheetSnap: s.query ? 'full' : s.list ? 'half' : 'peek',
      })),

    setDirectoryFilter: (directoryFilter) => set({ directoryFilter }),
    setSheetSnap: (sheetSnap) => set({ sheetSnap }),

    requestRoute: (destination) =>
      set((s) =>
        s.origin
          ? {
              destination,
              stops: [],
              nearestFor: null,
              nearestMissing: null,
              originMode: 'off',
              detail: null,
              eventId: null,
              // Sorotan daftar atau hasil cari sebelumnya tidak ikut tampil di atas rute.
              query: '',
              list: null,
              sheetSnap: 'half',
              activeStep: null,
              routeSeq: s.routeSeq + 1,
            }
          : {
              destination,
              stops: [],
              nearestFor: null,
              nearestMissing: null,
              originMode: 'choose',
              detail: null,
              eventId: null,
              query: '',
              list: null,
              sheetSnap: 'half',
            },
      ),

    requestNearest: (nearestFor) =>
      set((s) =>
        s.origin
          ? { nearestFor, nearestMissing: null }
          : {
              nearestFor,
              nearestMissing: null,
              destination: null,
              stops: [],
              originMode: 'choose',
              detail: null,
              eventId: null,
              query: '',
              list: null,
              sheetSnap: 'half',
            },
      ),

    resolveNearest: (target) => {
      const { nearestFor, requestRoute } = get();
      if (!nearestFor) return;
      if (target) requestRoute(target);
      else set({ nearestFor: null, nearestMissing: nearestFor, list: nearestFor });
    },

    addStop: (target) =>
      set((s) =>
        s.destination && s.stops.length < MAX_ROUTE_STOPS
          ? {
              stops: [...s.stops, target],
              activeStep: null,
              routeSeq: s.routeSeq + 1,
            }
          : {},
      ),

    removeDestination: (index) =>
      set((s) => {
        const all = [...(s.destination ? [s.destination] : []), ...s.stops];
        if (all.length < 2) return {};
        const rest = all.filter((_, i) => i !== index);
        return {
          destination: rest[0] ?? null,
          stops: rest.slice(1),
          activeStep: null,
          routeSeq: s.routeSeq + 1,
        };
      }),

    chooseOrigin: () =>
      set({
        originMode: 'choose',
        detail: null,
        eventId: null,
        query: '',
        list: null,
        sheetSnap: 'half',
      }),

    tapOrigin: () => set({ originMode: 'tap', detail: null, sheetSnap: 'peek' }),

    setOrigin: (origin) =>
      set((s) => ({
        origin,
        originSeq: s.originSeq + 1,
        originMode: 'off',
        detail: null,
        query: '',
        list: null,
        sheetSnap: s.destination ? 'half' : 'peek',
        activeStep: null,
        routeSeq: s.routeSeq + 1,
      })),

    cancelOrigin: () =>
      set((s) => ({
        originMode: 'off',
        // Tanpa titik asal, permintaan rute yang menunggunya ikut batal.
        destination: s.origin ? s.destination : null,
        nearestFor: null,
        sheetSnap: s.origin && s.destination ? 'half' : 'peek',
      })),

    closeRoute: () => set({ destination: null, stops: [], activeStep: null, sheetSnap: 'peek' }),

    setAccessible: (accessible) =>
      set((s) => ({ accessible, activeStep: null, routeSeq: s.routeSeq + 1 })),
    setPreferences: (preferences) =>
      set((s) => ({ preferences, activeStep: null, routeSeq: s.routeSeq + 1 })),
    setStaffRoute: (staffRoute) =>
      set((s) => ({ staffRoute, activeStep: null, routeSeq: s.routeSeq + 1 })),

    swap: (origin, destination) =>
      set((s) => ({
        origin,
        destination,
        stops: [],
        originSeq: s.originSeq + 1,
        activeStep: null,
        routeSeq: s.routeSeq + 1,
      })),

    showStep: (activeStep) => set({ activeStep }),
    setClosures: (closures) => {
      if (sameClosures(get().closures, closures)) return;
      // Rute bisa memutar dengan jumlah langkah lain; mode langkah kembali ke daftar.
      set({ closures, activeStep: null });
    },
    // Rute bisa berubah karena jalur buka/tutup; mode langkah kembali ke daftar.
    setHoursAt: (hoursAt) => set({ hoursAt, activeStep: null }),
    setEvents: (events) => {
      if (sameEvents(get().events, events)) return;
      set({ events });
    },
    setPlacements: (placements) => {
      if (samePlacements(get().placements, placements)) return;
      set({ placements });
    },
    openEvent: (id) =>
      set((s) => ({
        list: { kind: 'events' },
        eventId: id,
        detail: null,
        query: '',
        sheetSnap: 'half',
        focus: { seq: s.focus.seq + 1, mode: 'fit' },
      })),
    closeEvent: () => set({ eventId: null }),
    setMapReady: () => {
      if (!get().mapReady) set({ mapReady: true });
    },
  }));

/** Yang disorot di peta: detail yang terbuka, atau daftar kategori/jenis fasilitas saat tidak mencari. */
let eventSelection: { kind: 'location'; id: string } | null = null;

export function selectionOf(
  state: Pick<ExploreState, 'detail' | 'query' | 'list'> &
    Partial<Pick<ExploreState, 'eventId' | 'events'>>,
): ExploreSelection | null {
  if (state.detail) return state.detail;
  if (!state.query && state.list?.kind === 'events' && state.eventId) {
    const locationId = state.events?.find((e) => e.id === state.eventId)?.locationIds[0];
    if (!locationId) return null;
    if (eventSelection?.id !== locationId) eventSelection = { kind: 'location', id: locationId };
    return eventSelection;
  }
  if (state.query || !state.list) return null;
  if (state.list.kind === 'directory' || state.list.kind === 'events') return null;
  return state.list;
}
