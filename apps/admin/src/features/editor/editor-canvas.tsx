import type { FloorFeatures } from '@indoor/data';
import type { ClosureTarget, FacilityType, FloorId, VenueId } from '@indoor/domain';
import {
  buildSnapIndex,
  type Corners,
  createFeatureEditor,
  createMap,
  createSelectionInteractions,
  type FeatureEditor,
  featureBounds,
  focusFeature,
  type LngLat,
  type MapDisplay,
  type MapInstance,
  type SnapIndex,
  setFacilityIcons,
  setFloorData,
  setFloorPlanImage,
  setHiddenFeatures,
  setHoverHighlight,
  setMapDisplay,
  setSelectionHighlight,
  setViewMode,
} from '@indoor/map-core';
import { type MapControlLabels, MapControls } from '@indoor/ui';
import { useEffect, useMemo, useRef, useState } from 'react';
import { data } from '../../app/data-client';
import { useClosureDialog } from '../closures/closure-dialog-store';
import { facilityIconSpecs } from '../facilities/icons';
import { ScanPreviewLayer } from '../floor-plans/scan/scan-preview-layer';
import { useFeature } from '../license/queries';
import { closureTargetAt, interceptCanvasClick } from './canvas-clicks';
import { useConnectorDialog } from './connectors/connector-dialog-store';
import { useConnectors } from './connectors/queries';
import { toolAllowed } from './editor-access';
import { EntranceLayer } from './graph/entrance-layer';
import { GraphLayer } from './graph/graph-layer';
import { GraphLegend } from './graph/graph-legend';
import { useGraphStatus } from './graph/graph-status';
import { graphSnapFeatures } from './graph/graph-views';
import { ReferenceLayer } from './reference-layer';
import { featureList, singleSelected, useEditorStore } from './store/editor-store';
import { RouteLayer } from './test-route/route-layer';
import type { EditorSession } from './use-editor-session';
import { ValidationOverlay } from './validation-overlay';

export interface PlanBackground {
  imageUrl: string;
  corners: Corners;
  opacity: number;
}

interface ClosureMenu {
  x: number;
  y: number;
  target: ClosureTarget;
}

const FALLBACK_CENTER: LngLat = [106.8272, -6.1754];

const CONTROL_LABELS: MapControlLabels = {
  zoomIn: 'Perbesar',
  zoomOut: 'Perkecil',
  resetNorth: 'Arahkan ke utara',
  viewMode: 'Mode tampilan',
  mode2d: '2D',
  mode3d: '3D',
};

function toCollection(features: ReturnType<typeof featureList>): FloorFeatures {
  return { type: 'FeatureCollection', features };
}

/** Kanvas editor: fitur lantai (layer style), denah latar, lantai acuan, dan lapisan sunting. */
export function EditorCanvas({
  venueId,
  session,
  canEdit,
  canEditGraph,
  plan,
  center,
  referenceFloorId,
  facilityTypes,
  issueFeatureIds,
  display,
  canManageClosures,
  onCursor,
}: {
  venueId: VenueId;
  session: EditorSession;
  facilityTypes: readonly FacilityType[];
  issueFeatureIds: readonly string[];
  /** Tinggi dan warna venue agar pratinjau 3D sesuai pengaturan. */
  display: MapDisplay;
  canEdit: boolean;
  canEditGraph: boolean;
  /** Klik kanan elemen membuka "Tutup sementara" (Admin dan Operator). */
  canManageClosures: boolean;
  plan: PlanBackground | null;
  center: LngLat | null;
  referenceFloorId: FloorId | null;
  onCursor: (lngLat: LngLat | null) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const editor = useRef<FeatureEditor | null>(null);
  const [map, setMap] = useState<MapInstance | null>(null);
  const features = useEditorStore((s) => s.features);
  const floorId = useEditorStore((s) => s.floorId);
  const selectedIds = useEditorStore((s) => s.selectedIds);
  const selected = useEditorStore(singleSelected);
  const snapIndex = useRef<SnapIndex>(buildSnapIndex([]));
  const graphSnapIndex = useRef<SnapIndex>(buildSnapIndex([]));
  const graph = useEditorStore((s) => s.graph);
  const canEditRef = useRef(canEdit);
  canEditRef.current = canEdit;
  const tool = useEditorStore((s) => s.tool);
  const allow3d = useFeature('3d');
  const hoveredId = useEditorStore((s) => s.hoveredId);
  const viewMode = useEditorStore((s) => s.viewMode);
  // Paket tanpa 3D: editor tidak tertahan di mode 3D.
  useEffect(() => {
    if (!allow3d && viewMode === '3d') useEditorStore.getState().setViewMode('2d');
  }, [allow3d, viewMode]);
  const [bearing, setBearing] = useState(0);
  const focusRequest = useEditorStore((s) => s.focusRequest);
  const sessionRef = useRef(session);
  sessionRef.current = session;
  const onCursorRef = useRef(onCursor);
  onCursorRef.current = onCursor;
  const initialCenter = useRef(center ?? FALLBACK_CENTER);
  const graphStatus = useGraphStatus(venueId);
  const connectors = useConnectors(venueId).data;
  const connectorsRef = useRef(connectors ?? []);
  connectorsRef.current = connectors ?? [];
  const canCloseRef = useRef(canManageClosures);
  canCloseRef.current = canManageClosures;
  const [menu, setMenu] = useState<ClosureMenu | null>(null);

  useEffect(() => {
    if (!container.current) return;
    const element = container.current;
    const instance = createMap(element, {
      center: initialCenter.current,
      zoom: 18,
      fadeDuration: 0,
      modelUrl: data.models3d.url,
    });
    // terra-draw mencegah fokus pindah ke peta; kolom yang masih fokus disimpan dan dilepas
    // agar pintasan (Delete, Ctrl+Z) langsung berlaku setelah mengklik peta.
    const releaseFocus = () => {
      const active = document.activeElement;
      if (
        active instanceof HTMLElement &&
        active.matches('input, textarea, select, [contenteditable]')
      ) {
        active.blur();
      }
    };
    element.addEventListener('pointerdown', releaseFocus, { capture: true });
    let selection: { destroy(): void } | null = null;
    let frame = 0;
    instance.on('mousemove', (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => onCursorRef.current([e.lngLat.lng, e.lngLat.lat]));
    });
    instance.on('mouseout', () => onCursorRef.current(null));
    instance.on('rotate', () => setBearing(instance.getBearing()));
    instance.on('contextmenu', (e) => {
      if (!canCloseRef.current) return;
      e.preventDefault();
      const target = closureTargetAt(instance, e.point, connectorsRef.current);
      setMenu(target ? { x: e.point.x, y: e.point.y, target } : null);
    });
    instance.on('movestart', () => setMenu(null));
    instance.on('click', () => setMenu(null));
    instance.once('load', () => {
      editor.current = createFeatureEditor(instance, {
        onDraw: (geometry) => sessionRef.current.draw(geometry),
        onEdit: (id, geometry) => sessionRef.current.editGeometry(id, geometry),
        onPick: (id, additive) => {
          const store = useEditorStore.getState();
          if (additive && id) store.toggleSelect(id);
          else if (!additive) store.select(id);
        },
        onDrawPath: (coordinates) => sessionRef.current.graph.drawPath(coordinates),
        onPlaceConnector: (at) => useConnectorDialog.getState().openNew(at),
        onPickGraph: (element) => useEditorStore.getState().selectGraph(element),
        interceptClick: (at, point) =>
          interceptCanvasClick(instance, sessionRef.current, at, point),
        snap: {
          enabled: () => useEditorStore.getState().snapEnabled,
          // Jalur menempel ke node dan edge graf; alat lain ke fitur lantai.
          candidates: (bbox, excludeId) =>
            (useEditorStore.getState().tool === 'path' ? graphSnapIndex : snapIndex).current.query(
              bbox,
              excludeId,
            ),
        },
      });
      selection = createSelectionInteractions(instance, {
        enabled: () => {
          const state = useEditorStore.getState();
          return canEditRef.current && state.tool === 'select' && state.viewMode === '2d';
        },
        selectedIds: () => useEditorStore.getState().selectedIds,
        geometryOf: (id) => useEditorStore.getState().features[id]?.geometry,
        onBoxSelect: (ids) => useEditorStore.getState().selectMany(ids),
        onGroupMove: (from, to) =>
          sessionRef.current.moveMany(useEditorStore.getState().selectedIds, from, to),
      });
      setMap(instance);
    });
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener('pointerdown', releaseFocus, { capture: true });
      selection?.destroy();
      editor.current?.destroy();
      editor.current = null;
      instance.remove();
    };
  }, []);

  useEffect(() => {
    const list = featureList(features);
    snapIndex.current = buildSnapIndex(list);
    if (map) setFloorData(map, toCollection(list));
  }, [map, features]);

  useEffect(() => {
    graphSnapIndex.current = buildSnapIndex(graphSnapFeatures(graph));
  }, [graph]);

  // Kamera diarahkan ke isi lantai setiap kali lantai berganti.
  const framedFloor = useRef<string | null>(null);
  useEffect(() => {
    if (!map || !floorId || framedFloor.current === floorId) return;
    framedFloor.current = floorId;
    const all = featureList(useEditorStore.getState().features);
    const bounds =
      featureBounds(toCollection(all)) ??
      (plan
        ? featureBounds({
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                geometry: { type: 'MultiPoint', coordinates: plan.corners },
                properties: { id: 'plan', kind: 'unit', floorId },
              },
            ],
          })
        : null);
    if (bounds) map.fitBounds(bounds, { padding: 64, duration: 0, maxZoom: 21 });
    else if (center) map.jumpTo({ center });
  }, [map, floorId, plan, center]);

  useEffect(() => {
    if (map) setFloorPlanImage(map, plan);
  }, [map, plan]);

  useEffect(() => {
    if (map) setHoverHighlight(map, hoveredId);
  }, [map, hoveredId]);

  useEffect(() => {
    if (!map || !focusRequest) return;
    const geometry = useEditorStore.getState().features[focusRequest.id]?.geometry;
    if (geometry) focusFeature(map, geometry);
  }, [map, focusRequest]);

  // Sprite dibangun ulang hanya bila ikon atau tanda keselamatan berubah.
  const iconSpecs = useMemo(() => facilityIconSpecs(facilityTypes), [facilityTypes]);
  const iconKey = JSON.stringify(iconSpecs);
  const iconBackground = display.colors?.facility;
  useEffect(() => {
    if (map) void setFacilityIcons(map, iconSpecs, { background: iconBackground });
  }, [map, iconKey, iconBackground]);

  const displayKey = JSON.stringify(display);
  useEffect(() => {
    if (map) setMapDisplay(map, display);
  }, [map, displayKey]);

  // Beralih 2D/3D hanya mengganti tampilan; isi store dan riwayat tidak tersentuh.
  useEffect(() => {
    if (map) setViewMode(map, viewMode);
  }, [map, viewMode]);

  useEffect(() => {
    editor.current?.setTool(
      toolAllowed(tool, { map: canEdit, routes: canEditGraph }) ? tool : 'select',
    );
  }, [map, tool, canEdit, canEditGraph]);

  useEffect(() => {
    if (!map) return;
    // Satu fitur: disunting di terra-draw. Lebih dari satu (atau mode baca): hanya disorot.
    const editing = canEdit && selected && tool === 'select' && viewMode === '2d' ? selected : null;
    // Titik (ikon fasilitas, pintu) tetap tampil dan disorot agar jelas mana yang terpilih;
    // pegangan terra-draw untuk menggeser ada di atasnya.
    const editingPoint = editing?.geometry.type === 'Point' ? editing.properties.id : null;
    setHiddenFeatures(map, editing && !editingPoint ? [editing.properties.id] : []);
    setSelectionHighlight(map, editing ? (editingPoint ? [editingPoint] : []) : selectedIds);
    editor.current?.edit(
      editing ? { id: editing.properties.id, geometry: editing.geometry } : null,
    );
  }, [map, selected, selectedIds, tool, canEdit, viewMode]);

  return (
    <>
      <div
        ref={container}
        className="size-full"
        data-testid="editor-map"
        data-ready={map && session.ready ? 'true' : 'false'}
      />
      <ReferenceLayer map={map} floorId={referenceFloorId} />
      {floorId ? <ScanPreviewLayer map={map} floorId={floorId} /> : null}
      <GraphLayer map={map} session={session} canEdit={canEditGraph} status={graphStatus} />
      <EntranceLayer map={map} />
      <RouteLayer map={map} />
      <ValidationOverlay map={map} featureIds={issueFeatureIds} />
      {menu ? (
        <div
          role="menu"
          className="absolute z-10 rounded-sm bg-surface p-1 shadow-(--shadow-float)"
          style={{ left: menu.x, top: menu.y }}
        >
          <button
            type="button"
            role="menuitem"
            ref={(button) => button?.focus()}
            className="rounded-sm px-3 py-1.5 text-left cursor-pointer hover:bg-canvas focus-visible:bg-canvas"
            onKeyDown={(e) => (e.key === 'Escape' ? setMenu(null) : null)}
            onClick={() => {
              useClosureDialog.getState().open(menu.target);
              setMenu(null);
            }}
          >
            Tutup sementara
          </button>
        </div>
      ) : null}
      <MapControls
        className="absolute right-3 bottom-3"
        labels={CONTROL_LABELS}
        bearing={bearing}
        mode={viewMode}
        allow3d={allow3d}
        onModeChange={(mode) => useEditorStore.getState().setViewMode(mode)}
        onZoomIn={() => map?.zoomIn()}
        onZoomOut={() => map?.zoomOut()}
        onResetNorth={() => map?.easeTo({ bearing: 0 })}
      />
      <div className="pointer-events-none absolute bottom-3 left-3 flex flex-col items-start gap-2 *:pointer-events-auto">
        {viewMode === '3d' ? (
          <p className="rounded-sm bg-surface px-3 py-1.5 text-sm shadow-(--shadow-float)">
            Mode 3D untuk memeriksa hasil. Pilih alat gambar untuk kembali ke 2D.
          </p>
        ) : null}
        <GraphLegend status={graphStatus} />
      </div>
    </>
  );
}
