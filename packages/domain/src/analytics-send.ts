import {
  ANALYTICS_BATCH_MAX,
  ANALYTICS_BODY_MAX_BYTES,
  ANALYTICS_ROUTE_EDGES_MAX,
  type AnalyticsEvent,
  type AnalyticsRouteEdges,
} from './analytics';

/**
 * Ruas yang ikut event `route`. Rute yang lebih panjang dari batas server dikirim tanpa ruas,
 * bukan dipotong: potongan sembarang akan membuat heatmap jalur berat sebelah.
 */
export function analyticsRouteEdges(
  edgeIds: readonly string[],
  snapshotVersion: number,
): AnalyticsRouteEdges | null {
  if (!edgeIds.length || edgeIds.length > ANALYTICS_ROUTE_EDGES_MAX) return null;
  return { routeEdges: [...edgeIds], snapshotVersion };
}

// Paket domain tanpa lib DOM (TextEncoder), sama seperti `sso.ts`.
function utf8Length(text: string): number {
  let length = 0;
  for (const char of text) {
    const code = char.codePointAt(0) ?? 0;
    length += code < 0x80 ? 1 : code < 0x800 ? 2 : code < 0x10000 ? 3 : 4;
  }
  return length;
}

const bytes = (value: unknown) => utf8Length(JSON.stringify(value));

/**
 * Pecah event menjadi kiriman yang masing-masing diterima Edge Function `analytics`: paling banyak
 * `ANALYTICS_BATCH_MAX` event dan badan `{ venueId, events }` (bentuk `data.analytics.send`) tidak
 * lewat `ANALYTICS_BODY_MAX_BYTES`. Event yang sendirian pun lewat batas dibuang, karena server
 * menolak kirimannya utuh.
 */
export function analyticsBatches(
  venueId: string,
  events: readonly AnalyticsEvent[],
): AnalyticsEvent[][] {
  const envelope = bytes({ venueId, events: [] });
  const batches: AnalyticsEvent[][] = [];
  let batch: AnalyticsEvent[] = [];
  let size = envelope;
  for (const event of events) {
    const eventSize = bytes(event);
    if (envelope + eventSize > ANALYTICS_BODY_MAX_BYTES) continue;
    const full =
      batch.length >= ANALYTICS_BATCH_MAX || size + 1 + eventSize > ANALYTICS_BODY_MAX_BYTES;
    if (batch.length && full) {
      batches.push(batch);
      batch = [];
      size = envelope;
    }
    size += (batch.length ? 1 : 0) + eventSize;
    batch.push(event);
  }
  if (batch.length) batches.push(batch);
  return batches;
}
