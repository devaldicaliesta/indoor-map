import type { CadLayer } from '@indoor/data';
import { type FloorId, scanCandidates, suggestWallLayers } from '@indoor/domain';
import { Button, Skeleton } from '@indoor/ui';
import { useMutation, useQuery } from '@tanstack/react-query';
import { SplineIcon } from 'lucide-react';
import { useState } from 'react';
import { data } from '../../../app/data-client';
import type { FloorPlanVersion } from '../queries';
import { useScanStore } from './scan-store';

/** DXF asli denah aktif dan daftar layernya; diunduh sekali per denah. */
function useDxfLayers(plan: FloorPlanVersion) {
  return useQuery({
    queryKey: ['floor-plan-dxf-layers', plan.id],
    queryFn: async () => {
      const file = await data.floorPlans.downloadSource(plan);
      const inspection = await data.cadConverter.inspect(file);
      return { file, layers: inspection.layers.filter((l) => l.entities > 0) };
    },
    staleTime: Number.POSITIVE_INFINITY,
  });
}

function LayerChoice({
  legend,
  name,
  layers,
  chosen,
  onChange,
}: {
  legend: string;
  name: string;
  layers: readonly CadLayer[];
  chosen: readonly string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <fieldset className="grid gap-1">
      <legend className="mb-1 font-medium text-sm">{legend}</legend>
      <ul className="grid max-h-32 gap-0.5 overflow-y-auto pr-1">
        {layers.map((layer) => (
          <li key={layer.name}>
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                name={name}
                className="size-4 accent-ink"
                checked={chosen.includes(layer.name)}
                onChange={(e) =>
                  onChange(
                    e.target.checked
                      ? [...chosen, layer.name]
                      : chosen.filter((n) => n !== layer.name),
                  )
                }
              />
              <span className="flex-1 truncate font-mono">{layer.name}</span>
              <span className="text-ink-muted text-xs tabular-nums">{layer.entities}</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

/**
 * Impor vektor dari DXF denah aktif: dinding dari layer dinding, ruang dari polyline tertutup
 * di layer ruang atau dari daerah tertutup di antara dinding. Hasilnya masuk daftar yang sama
 * dengan scan gambar.
 */
export function VectorSource({ floorId, plan }: { floorId: FloorId; plan: FloorPlanVersion }) {
  const dxf = useDxfLayers(plan);
  const setResult = useScanStore((s) => s.setResult);
  const discard = useScanStore((s) => s.discard);
  const [walls, setWalls] = useState<string[] | null>(null);
  const [rooms, setRooms] = useState<string[]>([]);
  const chosenWalls = walls ?? (dxf.data ? suggestWallLayers(dxf.data.layers) : []);

  const extract = useMutation({
    mutationFn: async () => {
      if (!dxf.data || !plan.corners) throw new Error('Denah belum ditempatkan di peta.');
      const result = await data.cadConverter.vectors(dxf.data.file, {
        frame: plan.cadLayers,
        walls: chosenWalls,
        rooms,
      });
      return scanCandidates(result, plan.corners);
    },
    onMutate: discard,
    onSuccess: (result) => setResult(floorId, result),
  });

  if (dxf.isPending) return <Skeleton className="h-32 w-full" />;
  if (dxf.error) {
    return (
      <p role="alert" className="border-danger border-l-4 py-1 pl-3 text-danger text-sm">
        {dxf.error.message}
      </p>
    );
  }
  return (
    <>
      <p className="text-ink-muted text-sm">
        Dinding dan ruang diambil langsung dari garis DXF denah aktif. Tanpa layer ruang, ruang
        dicari dari daerah yang tertutup dinding.
      </p>
      <LayerChoice
        legend="Layer dinding"
        name="vector-walls"
        layers={dxf.data.layers}
        chosen={chosenWalls}
        onChange={setWalls}
      />
      <LayerChoice
        legend="Layer ruang (opsional)"
        name="vector-rooms"
        layers={dxf.data.layers}
        chosen={rooms}
        onChange={setRooms}
      />
      <Button
        variant="primary"
        disabled={extract.isPending || (chosenWalls.length === 0 && rooms.length === 0)}
        onClick={() => extract.mutate()}
      >
        <SplineIcon aria-hidden="true" />
        {extract.isPending ? 'Mengambil vektor…' : 'Ambil vektor'}
      </Button>
      {extract.error ? (
        <p role="alert" className="border-danger border-l-4 py-1 pl-3 text-danger text-sm">
          {extract.error.message}
        </p>
      ) : null}
    </>
  );
}
