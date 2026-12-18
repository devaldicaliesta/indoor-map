import {
  ANALYTICS_KINDS,
  ANALYTICS_TARGET_KINDS,
  type AnalyticsKind,
  type AnalyticsTargetKind,
} from './analytics';

/** Baris `crowd_facts`: sudah dijumlahkan atas rentang tanggal dan disaring ambang anonimitas. */
export interface CrowdFact {
  metric: string;
  key: string;
  count: number;
}

/** Wajib menyertai setiap tampilan dan ekspor data keramaian. */
export const CROWD_DISCLAIMER = 'Berdasarkan pencarian dan rute di peta, bukan jumlah orang.';

export interface CrowdPlace {
  kind: AnalyticsTargetKind;
  id: string;
  /** Lokasi dibuka (hanya untuk lokasi). */
  opened: number;
  /** Rute dihitung ke tempat ini. */
  routed: number;
  total: number;
  /** 0–1, relatif terhadap tempat dengan total terbanyak. */
  intensity: number;
}

export interface CrowdEdge {
  edgeId: string;
  count: number;
  /** 0–1, relatif terhadap ruas terbanyak dalam versi snapshot yang sama. */
  intensity: number;
}

export interface CrowdPeak {
  /** 0 = Senin … 6 = Minggu. */
  day: number;
  hour: number;
  count: number;
}

export interface CrowdSummary {
  places: CrowdPlace[];
  /** Versi snapshot yang punya data ruas, terbaru dulu. */
  edgeVersions: number[];
  edges(version: number): CrowdEdge[];
  /** `[hari 0–6, Senin dulu][jam 0–23]`. */
  hourGrid(kind: AnalyticsKind): number[][];
  peak(kind: AnalyticsKind): CrowdPeak | null;
}

const isKind = <T extends string>(values: readonly T[], value: string | undefined): value is T =>
  value !== undefined && (values as readonly string[]).includes(value);

function integerIn(text: string | undefined, min: number, max: number): number | null {
  if (!text || !/^\d+$/.test(text)) return null;
  const value = Number(text);
  return value >= min && value <= max ? value : null;
}

const byCountThenId =
  <T extends { count: number }>(key: (item: T) => string) =>
  (a: T, b: T) =>
    b.count - a.count || key(a).localeCompare(key(b));

function placesOf(facts: readonly CrowdFact[]): CrowdPlace[] {
  const places = new Map<string, Omit<CrowdPlace, 'total' | 'intensity'>>();
  const place = (kind: AnalyticsTargetKind, id: string) => {
    const key = `${kind}:${id}`;
    const found = places.get(key) ?? { kind, id, opened: 0, routed: 0 };
    places.set(key, found);
    return found;
  };
  for (const fact of facts) {
    if (fact.metric === 'location') place('location', fact.key).opened += fact.count;
    if (fact.metric !== 'route_to') continue;
    const [kind, id] = fact.key.split(':');
    if (isKind(ANALYTICS_TARGET_KINDS, kind) && id) place(kind, id).routed += fact.count;
  }
  const totals = [...places.values()].map((p) => ({ ...p, count: p.opened + p.routed }));
  const max = Math.max(0, ...totals.map((p) => p.count));
  return totals
    .sort(byCountThenId((p) => `${p.kind}:${p.id}`))
    .map(({ count, ...p }) => ({ ...p, total: count, intensity: max ? count / max : 0 }));
}

function edgesOf(facts: readonly CrowdFact[]): Map<number, CrowdEdge[]> {
  const versions = new Map<number, { edgeId: string; count: number }[]>();
  for (const fact of facts) {
    if (fact.metric !== 'edge') continue;
    const [versionText, edgeId] = fact.key.split(':');
    const version = integerIn(versionText, 1, Number.MAX_SAFE_INTEGER);
    if (version === null || !edgeId) continue;
    versions.set(version, [...(versions.get(version) ?? []), { edgeId, count: fact.count }]);
  }
  return new Map(
    [...versions].map(([version, edges]) => {
      const max = Math.max(0, ...edges.map((e) => e.count));
      const sorted = edges.sort(byCountThenId((e) => e.edgeId));
      return [version, sorted.map((e) => ({ ...e, intensity: max ? e.count / max : 0 }))];
    }),
  );
}

function hourGridsOf(facts: readonly CrowdFact[]): Map<AnalyticsKind, number[][]> {
  const grids = new Map<AnalyticsKind, number[][]>();
  for (const fact of facts) {
    if (fact.metric !== 'dow_hour') continue;
    const [kind, dayText, hourText] = fact.key.split(':');
    const isoDay = integerIn(dayText, 1, 7);
    const hour = integerIn(hourText, 0, 23);
    if (!isKind(ANALYTICS_KINDS, kind) || isoDay === null || hour === null) continue;
    const grid = grids.get(kind) ?? emptyGrid();
    const row = grid[isoDay - 1];
    if (row) row[hour] = (row[hour] ?? 0) + fact.count;
    grids.set(kind, grid);
  }
  return grids;
}

const emptyGrid = () => Array.from({ length: 7 }, () => Array<number>(24).fill(0));

export function summarizeCrowd(facts: readonly CrowdFact[]): CrowdSummary {
  const edges = edgesOf(facts);
  const grids = hourGridsOf(facts);
  const hourGrid = (kind: AnalyticsKind) => (grids.get(kind) ?? emptyGrid()).map((r) => [...r]);
  return {
    places: placesOf(facts),
    edgeVersions: [...edges.keys()].sort((a, b) => b - a),
    edges: (version) => edges.get(version) ?? [],
    hourGrid,
    peak(kind) {
      let best: CrowdPeak | null = null;
      hourGrid(kind).forEach((row, day) => {
        row.forEach((count, hour) => {
          if (count > 0 && (!best || count > best.count)) best = { day, hour, count };
        });
      });
      return best;
    },
  };
}
