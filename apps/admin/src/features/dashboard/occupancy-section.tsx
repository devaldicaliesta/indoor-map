import {
  OCCUPANCY_NOTE,
  OCCUPANCY_STATE_LABELS,
  type OccupancyBuilding,
  type OccupancyReport,
  type OccupancyTotals,
  occupancyCsv,
  occupancyReport,
  type VenueId,
} from '@indoor/domain';
import { Button, Skeleton, StatusDot } from '@indoor/ui';
import { DownloadIcon } from 'lucide-react';
import { type ReactNode, useMemo } from 'react';
import { number, saveCsv } from '../analytics/analytics-shared';
import { useLatestSnapshot } from '../analytics/queries';

const area = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
const pct = (value: number | null) => (value === null ? '–' : `${area.format(value)}%`);
const m2 = (value: number) => `${area.format(value)} m²`;

const FLOOR_HEAD = [
  'Lantai',
  'Unit',
  'Terisi',
  'Segera buka',
  'Kosong',
  'Renovasi',
  'Luas total',
  'Luas terisi',
  'Luas kosong',
  'Okupansi',
];

function TotalsCells({ totals }: { totals: OccupancyTotals }) {
  const cells = [
    number.format(totals.units),
    number.format(totals.occupiedUnits),
    number.format(totals.comingSoonUnits),
    number.format(totals.vacantUnits),
    number.format(totals.renovationUnits),
    m2(totals.areaM2),
    m2(totals.occupiedAreaM2),
    m2(totals.vacantAreaM2),
    pct(totals.occupancyPct),
  ];
  return cells.map((cell, i) => (
    <td key={FLOOR_HEAD[i + 1]} className="h-10 text-right font-mono tabular-nums">
      {cell}
    </td>
  ));
}

function BuildingTable({ building }: { building: OccupancyBuilding }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm" data-testid="occupancy-floors">
        <caption className="pb-1 text-left font-bold">
          {building.name}: {pct(building.occupancyPct)} luas terisi ·{' '}
          {number.format(building.occupiedUnits)} dari {number.format(building.units)} unit
        </caption>
        <thead>
          <tr className="text-ink-muted">
            {FLOOR_HEAD.map((label, i) => (
              <th
                key={label}
                scope="col"
                className={`py-1 font-normal ${i ? 'text-right' : 'text-left'}`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {building.floors.map((floor) => (
            <tr key={floor.floorId} className="border-line border-t">
              <th scope="row" className="h-10 text-left font-normal">
                {floor.name}
              </th>
              <TotalsCells totals={floor} />
            </tr>
          ))}
          <tr className="border-line border-t font-bold">
            <th scope="row" className="h-10 text-left">
              Total gedung
            </th>
            <TotalsCells totals={building} />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function FreeUnits({ report }: { report: OccupancyReport }) {
  const units = report.freeUnits;
  return (
    <details className="border-line border-t pt-2">
      <summary className="cursor-pointer font-bold">
        Unit tidak terisi ({number.format(units.length)})
      </summary>
      {units.length ? (
        <div className="mt-2 max-h-80 overflow-auto">
          <table className="w-full text-sm" data-testid="occupancy-free-units">
            <caption className="sr-only">Unit kosong dan unit renovasi</caption>
            <thead className="sticky top-0 bg-surface">
              <tr className="text-ink-muted">
                {['Kode unit', 'Nama unit', 'Gedung', 'Lantai', 'Status'].map((label) => (
                  <th key={label} scope="col" className="py-1 text-left font-normal">
                    {label}
                  </th>
                ))}
                <th scope="col" className="py-1 text-right font-normal">
                  Luas
                </th>
              </tr>
            </thead>
            <tbody>
              {units.map((unit) => (
                <tr key={unit.unitId} className="border-line border-t">
                  <th scope="row" className="h-10 text-left font-mono font-normal">
                    {unit.code || '–'}
                  </th>
                  <td>{unit.name || '–'}</td>
                  <td>{unit.buildingName}</td>
                  <td>{unit.floorName}</td>
                  <td>
                    <StatusDot tone={unit.state === 'vacant' ? 'ok' : 'warn'} hollow>
                      {OCCUPANCY_STATE_LABELS[unit.state]}
                    </StatusDot>
                  </td>
                  <td className="text-right font-mono tabular-nums">{m2(unit.areaM2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-2 text-ink-muted text-sm">Semua unit di versi terbit sudah terisi.</p>
      )}
    </details>
  );
}

function Body({ report, venueName }: { report: OccupancyReport; venueName: string }) {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <p className="text-ink-muted text-sm">
          Dari versi terbit v{report.version}. {OCCUPANCY_NOTE}
          {report.unitsWithoutArea
            ? ` ${number.format(report.unitsWithoutArea)} unit belum punya luas (bukan poligon).`
            : ''}
        </p>
        <Button
          size="sm"
          onClick={() =>
            saveCsv(occupancyCsv(report, venueName), `okupansi-v${report.version}.csv`)
          }
        >
          <DownloadIcon aria-hidden="true" strokeWidth={1.75} />
          Export CSV
        </Button>
      </div>
      <p className="text-sm" data-testid="occupancy-total">
        <span className="font-bold font-mono text-2xl tabular-nums">
          {pct(report.total.occupancyPct)}
        </span>{' '}
        luas terisi · {number.format(report.total.occupiedUnits)} dari{' '}
        {number.format(report.total.units)} unit · {m2(report.total.vacantAreaM2)} kosong
      </p>
      {report.buildings.map((building) => (
        <BuildingTable key={building.buildingId ?? 'outdoor'} building={building} />
      ))}
      <FreeUnits report={report} />
    </>
  );
}

/** Okupansi dari snapshot terbit, bukan draft: angka yang dilaporkan sama dengan yang dilihat pengunjung. */
export function OccupancySection({ venueId, venueName }: { venueId: VenueId; venueName: string }) {
  const snapshot = useLatestSnapshot(venueId);
  const report = useMemo(
    () => (snapshot.data ? occupancyReport(snapshot.data) : null),
    [snapshot.data],
  );
  let body: ReactNode;
  if (snapshot.isPending) body = <Skeleton className="h-40 w-full" />;
  else if (!report)
    body = (
      <p className="text-ink-muted">
        Belum ada versi terbit. Terbitkan peta di menu Publish agar okupansi bisa dihitung.
      </p>
    );
  else body = <Body report={report} venueName={venueName} />;
  return (
    <section
      aria-label="Okupansi ruang"
      data-tour="dashboard-occupancy"
      data-testid="occupancy-section"
      className="col-span-3 grid content-start gap-3 rounded-md border border-line bg-surface p-4"
    >
      <h2 className="font-bold">Okupansi ruang</h2>
      {body}
    </section>
  );
}
