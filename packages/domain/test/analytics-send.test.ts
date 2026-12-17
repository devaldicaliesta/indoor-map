import { describe, expect, it } from 'vitest';
import {
  ANALYTICS_BATCH_MAX,
  ANALYTICS_BODY_MAX_BYTES,
  ANALYTICS_ROUTE_EDGES_MAX,
  type AnalyticsEvent,
  sanitizeAnalyticsEvents,
} from '../src/analytics';
import { analyticsBatches, analyticsRouteEdges } from '../src/analytics-send';

const VENUE = '0a9b3f6e-1c2d-4e5f-8a9b-0c1d2e3f4a0a';
const context = { source: 'direct', sourceRef: null, language: 'id', device: 'mobile' } as const;
const edge = (n: number) => `0a9b3f6e-1c2d-4e5f-8a9b-${n.toString(16).padStart(12, '0')}`;
const edges = (count: number) => Array.from({ length: count }, (_, i) => edge(i));
const visit: AnalyticsEvent = { ...context, kind: 'visit' };
const route = (count: number): AnalyticsEvent => ({
  ...context,
  kind: 'route',
  targetKind: 'location',
  targetId: VENUE,
  originKind: 'point',
  originRef: null,
  routeEdges: edges(count),
  snapshotVersion: 1,
});
const bodyBytes = (events: AnalyticsEvent[]) =>
  new TextEncoder().encode(JSON.stringify({ venueId: VENUE, events })).length;

describe('analyticsRouteEdges', () => {
  it('ruas rute ikut bersama versi snapshot dan lolos validasi server', () => {
    const picked = analyticsRouteEdges([edge(1), edge(2)], 7);
    expect(picked).toEqual({ routeEdges: [edge(1), edge(2)], snapshotVersion: 7 });
    const [sent] = sanitizeAnalyticsEvents([{ ...route(0), ...picked }]);
    expect(sent).toMatchObject({ routeEdges: [edge(1), edge(2)], snapshotVersion: 7 });
  });

  it('rute tanpa ruas atau lebih panjang dari batas dikirim tanpa ruas', () => {
    expect(analyticsRouteEdges([], 7)).toBeNull();
    expect(analyticsRouteEdges(edges(ANALYTICS_ROUTE_EDGES_MAX + 1), 7)).toBeNull();
    expect(analyticsRouteEdges(edges(ANALYTICS_ROUTE_EDGES_MAX), 7)?.routeEdges).toHaveLength(
      ANALYTICS_ROUTE_EDGES_MAX,
    );
  });

  it('tidak berbagi array dengan hasil rute', () => {
    const source = [edge(1)];
    const picked = analyticsRouteEdges(source, 1);
    source.push(edge(2));
    expect(picked?.routeEdges).toEqual([edge(1)]);
  });
});

describe('analyticsBatches', () => {
  it('antrean kecil tetap satu kiriman dengan urutan yang sama', () => {
    const events = [visit, route(3), visit];
    expect(analyticsBatches(VENUE, events)).toEqual([events]);
    expect(analyticsBatches(VENUE, [])).toEqual([]);
  });

  it('dipecah menurut ukuran: rute 300 ruas tidak pernah membuat kiriman lewat 64 KiB', () => {
    const events = Array.from({ length: 20 }, () => route(ANALYTICS_ROUTE_EDGES_MAX));
    expect(bodyBytes(events)).toBeGreaterThan(ANALYTICS_BODY_MAX_BYTES);
    const batches = analyticsBatches(VENUE, events);
    expect(batches.length).toBeGreaterThan(1);
    expect(batches.flat()).toEqual(events);
    for (const batch of batches)
      expect(bodyBytes(batch)).toBeLessThanOrEqual(ANALYTICS_BODY_MAX_BYTES);
  });

  it('kiriman diisi sampai tepat di batas byte, tidak lebih', () => {
    const big = route(ANALYTICS_ROUTE_EDGES_MAX);
    const perBatch =
      analyticsBatches(
        VENUE,
        Array.from({ length: 20 }, () => big),
      )[0] ?? [];
    expect(bodyBytes(perBatch)).toBeLessThanOrEqual(ANALYTICS_BODY_MAX_BYTES);
    expect(bodyBytes([...perBatch, big])).toBeGreaterThan(ANALYTICS_BODY_MAX_BYTES);
  });

  it('dipecah menurut jumlah: paling banyak ANALYTICS_BATCH_MAX event per kiriman', () => {
    const events = Array.from({ length: ANALYTICS_BATCH_MAX + 1 }, () => visit);
    expect(analyticsBatches(VENUE, events).map((batch) => batch.length)).toEqual([
      ANALYTICS_BATCH_MAX,
      1,
    ]);
  });

  it('teks multibyte dihitung dalam byte, bukan karakter', () => {
    const search: AnalyticsEvent = {
      ...context,
      kind: 'search',
      query: '中'.repeat(100),
      resultCount: 0,
    };
    const events = Array.from({ length: 5 }, () => route(ANALYTICS_ROUTE_EDGES_MAX));
    while (bodyBytes(events) <= ANALYTICS_BODY_MAX_BYTES) events.push(search);
    const characters = JSON.stringify({ venueId: VENUE, events }).length;
    expect(characters).toBeLessThanOrEqual(ANALYTICS_BODY_MAX_BYTES);
    const batches = analyticsBatches(VENUE, events);
    expect(batches).toHaveLength(2);
    for (const batch of batches) {
      expect(bodyBytes(batch)).toBeLessThanOrEqual(ANALYTICS_BODY_MAX_BYTES);
    }
  });

  it('event yang sendirian lewat batas dibuang, sisanya tetap dikirim', () => {
    const huge = {
      ...route(0),
      routeEdges: Array.from({ length: 2_000 }, (_, i) => edge(i)),
    } as AnalyticsEvent;
    expect(analyticsBatches(VENUE, [visit, huge, visit])).toEqual([[visit, visit]]);
  });
});
