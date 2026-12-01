import type { GraphPatch } from './graph-draft';
import { isTimeOfDay, localMinuteOfDay, minuteOfTime } from './hours';
import type { EdgeHours, NavEdge, NavGraph } from './nav-graph';

export type EdgeHoursProblem = 'time_format' | 'same_time';

/** Jam buka edge yang sah: dua jam `HH:MM` yang berbeda (sama = tidak jelas buka atau tutup). */
export function checkEdgeHours(hours: EdgeHours): EdgeHoursProblem | null {
  if (!isTimeOfDay(hours.open) || !isTimeOfDay(hours.close)) return 'time_format';
  return hours.open === hours.close ? 'same_time' : null;
}

/** Edge terbuka pada menit ke-`minute` hari itu (jam dinding venue); tanpa jam = selalu. */
export function edgeOpenAtMinute(hours: EdgeHours | null | undefined, minute: number): boolean {
  if (!hours) return true;
  const open = minuteOfTime(hours.open);
  const close = minuteOfTime(hours.close);
  return open < close ? minute >= open && minute < close : minute >= open || minute < close;
}

/** Edge berjam yang tutup pada `instant` di zona waktu venue, urut id agar mudah dibandingkan. */
export function edgesClosedAt(
  edges: readonly Pick<NavEdge, 'id' | 'hours'>[],
  instant: Date,
  timezone: string,
): string[] {
  const minute = localMinuteOfDay(instant, timezone);
  return edges
    .filter((edge) => edge.hours && !edgeOpenAtMinute(edge.hours, minute))
    .map((edge) => edge.id)
    .sort();
}

function changeEdge(
  graph: NavGraph,
  edgeId: string,
  update: (edge: NavEdge) => NavEdge,
): GraphPatch {
  const before = graph.edges[edgeId];
  if (!before) return { nodes: [], edges: [] };
  return { nodes: [], edges: [{ id: edgeId, before, after: update(before) }] };
}

export function setEdgeOneWay(graph: NavGraph, edgeId: string, oneWay: boolean): GraphPatch {
  if (Boolean(graph.edges[edgeId]?.oneWay) === oneWay) return { nodes: [], edges: [] };
  return changeEdge(graph, edgeId, (edge) => ({ ...edge, oneWay }));
}

/** Tukar ujung edge, membalik arah edge satu arah. */
export function reverseEdge(graph: NavGraph, edgeId: string): GraphPatch {
  return changeEdge(graph, edgeId, (edge) => ({ ...edge, from: edge.to, to: edge.from }));
}

export function setEdgeHours(graph: NavGraph, edgeId: string, hours: EdgeHours | null): GraphPatch {
  return changeEdge(graph, edgeId, (edge) => ({ ...edge, hours }));
}

/** Tandai edge sebagai jalur terbatas kelompok `groupId`, atau publik (`null`). */
export function setEdgeAccessGroup(
  graph: NavGraph,
  edgeId: string,
  groupId: string | null,
): GraphPatch {
  if ((graph.edges[edgeId]?.accessGroupId ?? null) === groupId) return { nodes: [], edges: [] };
  return changeEdge(graph, edgeId, (edge) => ({ ...edge, accessGroupId: groupId }));
}

const sameHours = (a: EdgeHours | null | undefined, b: EdgeHours | null | undefined) =>
  (a ?? null) === (b ?? null) || (!!a && !!b && a.open === b.open && a.close === b.close);

/**
 * Dua edge antar-node yang sama menjadi satu saat node digabung: aturannya yang paling longgar,
 * karena dulu ada dua jalan dan salah satunya cukup untuk lewat. Dua arah bila salah satunya dua
 * arah atau arahnya berlawanan; tanpa jam bila salah satunya tanpa jam; publik bila salah satunya
 * publik (dua kelompok berbeda: kelompok edge yang dipertahankan).
 */
export function mergeParallelEdges(kept: NavEdge, other: NavEdge): NavEdge {
  const sameDirection = kept.from === other.from;
  const oneWay = Boolean(kept.oneWay && other.oneWay && sameDirection);
  const hours = kept.hours && other.hours ? kept.hours : null;
  const accessGroupId = kept.accessGroupId && other.accessGroupId ? kept.accessGroupId : null;
  return { ...kept, accessible: kept.accessible || other.accessible, oneWay, hours, accessGroupId };
}

/**
 * Edge pengganti `left — node — right` saat node di tengah dihapus: aturannya yang paling ketat,
 * karena jalannya tetap melewati kedua ruas. `null` bila keduanya tidak bisa disatukan tanpa
 * mengubah arti: arah satu arah yang berlawanan, dua jam buka yang berbeda, atau kelompok akses
 * yang berbeda (termasuk publik dengan terbatas, agar ruas publik tidak ikut menjadi terbatas).
 */
export function joinEdges(
  first: NavEdge,
  second: NavEdge,
  left: string,
  right: string,
): NavEdge | null {
  // Arah ruas dari sudut pandang perjalanan left → right; `null` = dua arah.
  const forward = (edge: NavEdge, start: string) => (edge.oneWay ? edge.from === start : null);
  const node = first.from === left ? first.to : first.from;
  const a = forward(first, left);
  const b = forward(second, node);
  if (a !== null && b !== null && a !== b) return null;
  if (first.hours && second.hours && !sameHours(first.hours, second.hours)) return null;
  if ((first.accessGroupId ?? null) !== (second.accessGroupId ?? null)) return null;
  const direction = a ?? b;
  return {
    ...first,
    from: direction === false ? right : left,
    to: direction === false ? left : right,
    accessible: first.accessible && second.accessible,
    oneWay: direction !== null,
    hours: first.hours ?? second.hours ?? null,
  };
}
