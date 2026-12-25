import { ANALYTICS_KINDS, type AnalyticsFact, type AnalyticsKind } from './analytics';
import { neutralizeCsvFormula, toCsv } from './csv';
import type { SnapshotCategory, SnapshotLocation } from './snapshot';

/** Rentang yang sama panjang tepat sebelum `from`..`to`, untuk perbandingan periode. */
export function previousPeriod(from: string, to: string): { from: string; to: string } {
  const day = 86_400_000;
  const start = Date.parse(`${from}T00:00:00Z`);
  const length = Date.parse(`${to}T00:00:00Z`) - start + day;
  const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
  return { from: iso(start - length), to: iso(start - day) };
}

/** Perubahan relatif; `null` bila periode sebelumnya nol, karena persentasenya tidak bermakna. */
export function percentChange(current: number, previous: number): number | null {
  return previous > 0 ? (current - previous) / previous : null;
}

export interface PeriodComparison {
  current: number;
  previous: number;
  change: number | null;
}

export function compareKindTotals(
  facts: readonly AnalyticsFact[],
  current: { from: string; to: string },
): Record<AnalyticsKind, PeriodComparison> {
  const before = previousPeriod(current.from, current.to);
  const result = Object.fromEntries(
    ANALYTICS_KINDS.map((kind) => [kind, { current: 0, previous: 0, change: null }]),
  ) as Record<AnalyticsKind, PeriodComparison>;
  for (const fact of facts) {
    if (fact.metric !== 'kind') continue;
    const row = result[fact.key as AnalyticsKind];
    if (!row) continue;
    if (fact.day >= current.from && fact.day <= current.to) row.current += fact.count;
    else if (fact.day >= before.from && fact.day <= before.to) row.previous += fact.count;
  }
  for (const row of Object.values(result)) row.change = percentChange(row.current, row.previous);
  return result;
}

export interface LocationPerformanceRow {
  id: string;
  name: string;
  categories: string;
  opened: number;
  routed: number;
  total: number;
  previousTotal: number;
  change: number | null;
}

interface Counts {
  opened: number;
  routed: number;
}

function countsByLocation(facts: readonly AnalyticsFact[], from: string, to: string) {
  const counts = new Map<string, Counts>();
  const add = (id: string, field: keyof Counts, count: number) => {
    const row = counts.get(id) ?? { opened: 0, routed: 0 };
    row[field] += count;
    counts.set(id, row);
  };
  for (const fact of facts) {
    if (fact.day < from || fact.day > to) continue;
    if (fact.metric === 'location') add(fact.key, 'opened', fact.count);
    else if (fact.metric === 'route_to' && fact.key.startsWith('location:')) {
      add(fact.key.slice('location:'.length), 'routed', fact.count);
    }
  }
  return counts;
}

/**
 * Minat pengunjung per lokasi di peta terbit: dibuka dan rute ke lokasi itu, dibandingkan periode
 * sebelumnya yang sama panjang. Lokasi tanpa aktivitas tetap ikut agar pengelola melihat lokasi
 * yang tidak pernah dicari. Hitungan untuk lokasi yang sudah dihapus tidak dilaporkan.
 */
export function locationPerformance(
  facts: readonly AnalyticsFact[],
  current: { from: string; to: string },
  snapshot: { locations: readonly SnapshotLocation[]; categories: readonly SnapshotCategory[] },
): LocationPerformanceRow[] {
  const before = previousPeriod(current.from, current.to);
  const now = countsByLocation(facts, current.from, current.to);
  const then = countsByLocation(facts, before.from, before.to);
  const categoryNames = new Map(snapshot.categories.map((c) => [c.id, c.name]));
  return snapshot.locations
    .map((location) => {
      const { opened = 0, routed = 0 } = now.get(location.id) ?? {};
      const past = then.get(location.id);
      const previousTotal = past ? past.opened + past.routed : 0;
      const total = opened + routed;
      return {
        id: location.id,
        name: location.name,
        categories: location.categoryIds.flatMap((id) => categoryNames.get(id) ?? []).join(', '),
        opened,
        routed,
        total,
        previousTotal,
        change: percentChange(total, previousTotal),
      };
    })
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name, 'id'));
}

export function formatChange(change: number | null): string {
  if (change === null) return 'baru';
  const percent = Math.round(change * 100);
  return `${percent > 0 ? '+' : ''}${percent}%`;
}

/** Perubahan dalam persen bulat untuk spreadsheet; kosong bila tidak bisa dihitung. */
const percentCell = (change: number | null) =>
  change === null ? '' : String(Math.round(change * 100));

export function locationPerformanceCsv(
  rows: readonly LocationPerformanceRow[],
  current: { from: string; to: string },
): string {
  const before = previousPeriod(current.from, current.to);
  return toCsv([
    ['Periode', current.from, current.to],
    ['Periode pembanding', before.from, before.to],
    [],
    ['Lokasi', 'Kategori', 'Dibuka', 'Rute ke sini', 'Total', 'Total sebelumnya', 'Perubahan (%)'],
    ...rows.map((r) => [
      neutralizeCsvFormula(r.name),
      neutralizeCsvFormula(r.categories),
      String(r.opened),
      String(r.routed),
      String(r.total),
      String(r.previousTotal),
      percentCell(r.change),
    ]),
  ]);
}
