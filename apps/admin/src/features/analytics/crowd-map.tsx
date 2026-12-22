import type { CrowdEdgeMark, CrowdPlaceMark, Snapshot } from '@indoor/domain';
import {
  createMap,
  type FloorFeatureCollection,
  featureBounds,
  HEAT_LAYER_IDS,
  type LngLat,
  type MapInstance,
  setFloorData,
  setHeatMarks,
} from '@indoor/map-core';
import { type FloorOption, FloorSwitcher } from '@indoor/ui';
import { useEffect, useMemo, useRef, useState } from 'react';

const FALLBACK_CENTER: LngLat = [106.8272, -6.1754];
const HOVER_SLOP = 6;

/** Ujung terang, --route, dan ujung gelap: sama dengan `HEAT_RAMP` di peta. */
const LEGEND =
  'linear-gradient(to right, color-mix(in srgb, var(--route) 40%, var(--surface)), var(--route), color-mix(in srgb, var(--route) 60%, var(--ink)))';

function floorFeatures(snapshot: Snapshot, floorIds: readonly string[]): FloorFeatureCollection {
  const visible = new Set(floorIds);
  return {
    type: 'FeatureCollection',
    features: snapshot.features.features.filter((f) => visible.has(f.properties.floorId)),
  };
}

export function CrowdMap({
  snapshot,
  floorIds,
  floors,
  floorId,
  markedFloors,
  onFloor,
  edges,
  places,
  describe,
}: {
  snapshot: Snapshot;
  /** Lantai yang digambar: lantai terpilih, plus Area Luar di lantai dasar. */
  floorIds: readonly string[];
  floors: readonly FloorOption[];
  floorId: string | null;
  markedFloors: readonly string[];
  onFloor: (floorId: string) => void;
  edges: readonly CrowdEdgeMark[];
  places: readonly CrowdPlaceMark[];
  /** Keterangan tempat (`kind:id`) atau ruas (id) di bawah kursor. */
  describe: (key: string) => string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const framed = useRef<string | null>(null);
  const [map, setMap] = useState<MapInstance | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const center: LngLat = snapshot.venue.camera?.center ?? FALLBACK_CENTER;
    const instance = createMap(element, { center, zoom: 18 });
    // Status gambar untuk test E2E; ditulis langsung ke elemen agar tidak memicu render.
    // `idle` pertama datang saat peta masih kosong, sebelum data lantai dipasang.
    instance.on('dataloading', () => {
      element.dataset.map = 'loading';
    });
    instance.on('idle', () => {
      if (framed.current) element.dataset.map = 'idle';
    });
    instance.on('mousemove', (e) => {
      const { x, y } = e.point;
      const hit = instance.queryRenderedFeatures(
        [
          [x - HOVER_SLOP, y - HOVER_SLOP],
          [x + HOVER_SLOP, y + HOVER_SLOP],
        ],
        { layers: [HEAT_LAYER_IDS.spot, HEAT_LAYER_IDS.path] },
      )[0];
      const key = hit?.properties?.key;
      setHovered(typeof key === 'string' ? key : null);
    });
    instance.on('mouseout', () => setHovered(null));
    instance.once('load', () => setMap(instance));
    return () => instance.remove();
  }, [snapshot]);

  const features = useMemo(() => floorFeatures(snapshot, floorIds), [snapshot, floorIds]);
  useEffect(() => {
    if (!map) return;
    setFloorData(map, features);
    if (framed.current === floorId) return;
    framed.current = floorId;
    const bounds = featureBounds(features);
    if (bounds) map.fitBounds(bounds, { padding: 32, duration: 0, maxZoom: 21 });
  }, [map, features, floorId]);

  useEffect(() => {
    if (!map) return;
    const visible = new Set(floorIds);
    setHeatMarks(map, {
      paths: edges
        .filter((e) => visible.has(e.floorId))
        .map((e) => ({
          key: e.edgeId,
          count: e.count,
          intensity: e.intensity,
          coordinates: e.coordinates,
        })),
      spots: places
        .filter((p) => visible.has(p.floorId))
        .map((p) => ({
          key: `${p.kind}:${p.id}`,
          count: p.total,
          intensity: p.intensity,
          position: p.position,
        })),
    });
  }, [map, features, floorIds, edges, places]);

  return (
    <div className="grid gap-2">
      <div className="relative h-[28rem] overflow-hidden rounded-md border border-line">
        <div ref={container} className="size-full" data-testid="crowd-map" />
        {floors.length > 1 ? (
          <FloorSwitcher
            label="Lantai"
            className="absolute top-3 right-3"
            floors={floors}
            value={floorId}
            onChange={onFloor}
            marked={markedFloors}
            markedLabel="ada data"
          />
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <p className="min-h-5 tabular-nums" aria-live="polite" data-testid="crowd-hover">
          {hovered ? describe(hovered) : 'Arahkan kursor ke garis atau lingkaran untuk angkanya.'}
        </p>
        <div className="ml-auto flex items-center gap-2 text-ink-muted">
          <span>Garis: rute melewati ruas · Lingkaran: minat ke tempat</span>
          <span>Sedikit</span>
          <span
            aria-hidden="true"
            className="h-2 w-24 rounded-full"
            style={{ background: LEGEND }}
          />
          <span>Banyak</span>
        </div>
      </div>
    </div>
  );
}
