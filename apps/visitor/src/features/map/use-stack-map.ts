import { type Snapshot, type SnapshotDisplayMode, stackedFloors } from '@indoor/domain';
import { type FloorFeatureCollection, type MapInstance, setStackedFloors } from '@indoor/map-core';
import { useEffect } from 'react';

/**
 * Lantai di atas lantai aktif digambar tembus pandang di mode 3D bila venue menyalakannya.
 * `shown` sudah menyaring area temporer yang belum atau tidak lagi aktif; `collect` adalah
 * pembentuk fitur lantai peta utama agar warna dan alas lantainya sama.
 */
export function useStackMap(
  map: MapInstance | null,
  shown: Snapshot,
  floorId: string | null,
  mode: SnapshotDisplayMode,
  collect: (snapshot: Snapshot, floorIds: readonly string[]) => FloorFeatureCollection,
) {
  const stack = shown.venue.display.stack;
  useEffect(() => {
    if (!map) return;
    const floors =
      stack && floorId && mode === '3d'
        ? stackedFloors(shown.floors, floorId, stack.gapM).map(({ floorId: id, base }) => ({
            features: collect(shown, [id]),
            base,
          }))
        : [];
    setStackedFloors(map, floors);
    // Jumlah lantai bertumpuk untuk test E2E; ditulis ke elemen agar tidak memicu render.
    map.getContainer().dataset.stack = String(floors.length);
  }, [map, shown, floorId, mode, stack, collect]);
}
