import { areaM2, roundAreaM2 } from './area';
import { neutralizeCsvFormula, toCsv } from './csv';
import type { Snapshot, SnapshotFeature, SnapshotFloor } from './snapshot';

/**
 * Okupansi ruang dari snapshot terbit, untuk tim pengelola gedung.
 *
 * Definisi:
 * - Unit **terisi** bila dipakai minimal satu lokasi di snapshot. Snapshot hanya memuat lokasi
 *   aktif, segera buka, dan nonaktif sementara; ketiganya tetap memegang unitnya, jadi semuanya
 *   dihitung terisi. Unit yang semua lokasinya berstatus segera buka juga dihitung terpisah
 *   (`comingSoonUnits`) karena belum beroperasi walau sudah teralokasi.
 * - Unit tanpa lokasi berstatus **renovasi** bila status unitnya `renovation` (tidak tersedia
 *   untuk disewakan), selain itu **kosong**. Status unit `vacant`/`occupied` yang diisi manual
 *   tidak dipakai karena tautan lokasi lebih mutakhir.
 * - Persentase okupansi = luas terisi ÷ luas semua unit (termasuk renovasi); `null` bila luas
 *   total 0 agar lantai tanpa unit atau unit tanpa poligon tidak tampil sebagai 0%.
 */
export type OccupancyUnitState = 'occupied' | 'vacant' | 'renovation';

export const OCCUPANCY_STATE_LABELS: Record<OccupancyUnitState, string> = {
  occupied: 'Terisi',
  vacant: 'Kosong',
  renovation: 'Renovasi',
};

export interface OccupancyTotals {
  units: number;
  occupiedUnits: number;
  /** Bagian dari `occupiedUnits` yang semua lokasinya segera buka. */
  comingSoonUnits: number;
  vacantUnits: number;
  renovationUnits: number;
  areaM2: number;
  occupiedAreaM2: number;
  vacantAreaM2: number;
  renovationAreaM2: number;
  /** 0–100, satu desimal; `null` bila luas total 0. */
  occupancyPct: number | null;
}

export interface OccupancyFloor extends OccupancyTotals {
  floorId: string;
  name: string;
  level: number;
}

export interface OccupancyBuilding extends OccupancyTotals {
  /** `null` untuk lapisan Area Luar. */
  buildingId: string | null;
  name: string;
  floors: OccupancyFloor[];
}

/** Unit yang tidak terisi (kosong atau renovasi). */
export interface OccupancyFreeUnit {
  unitId: string;
  code: string;
  name: string;
  buildingName: string;
  floorName: string;
  areaM2: number;
  state: Exclude<OccupancyUnitState, 'occupied'>;
}

export interface OccupancyReport {
  version: number;
  publishedAt: string;
  buildings: OccupancyBuilding[];
  total: OccupancyTotals;
  freeUnits: OccupancyFreeUnit[];
  /** Unit yang luasnya 0 (bukan poligon); ikut dihitung jumlahnya, tidak menambah luas. */
  unitsWithoutArea: number;
}

export type OccupancySnapshot = Pick<
  Snapshot,
  'version' | 'publishedAt' | 'buildings' | 'floors' | 'features' | 'locations'
>;

export const OCCUPANCY_OUTDOOR_NAME = 'Area Luar';

interface UnitFact {
  feature: SnapshotFeature;
  state: OccupancyUnitState;
  comingSoon: boolean;
  areaM2: number;
}

const emptyTotals = (): OccupancyTotals => ({
  units: 0,
  occupiedUnits: 0,
  comingSoonUnits: 0,
  vacantUnits: 0,
  renovationUnits: 0,
  areaM2: 0,
  occupiedAreaM2: 0,
  vacantAreaM2: 0,
  renovationAreaM2: 0,
  occupancyPct: null,
});

function add(totals: OccupancyTotals, unit: Omit<UnitFact, 'feature'>) {
  totals.units++;
  totals.areaM2 += unit.areaM2;
  if (unit.state === 'occupied') {
    totals.occupiedUnits++;
    totals.occupiedAreaM2 += unit.areaM2;
    if (unit.comingSoon) totals.comingSoonUnits++;
  } else if (unit.state === 'vacant') {
    totals.vacantUnits++;
    totals.vacantAreaM2 += unit.areaM2;
  } else {
    totals.renovationUnits++;
    totals.renovationAreaM2 += unit.areaM2;
  }
}

function sum(parts: readonly OccupancyTotals[]): OccupancyTotals {
  const totals = emptyTotals();
  for (const p of parts) {
    totals.units += p.units;
    totals.occupiedUnits += p.occupiedUnits;
    totals.comingSoonUnits += p.comingSoonUnits;
    totals.vacantUnits += p.vacantUnits;
    totals.renovationUnits += p.renovationUnits;
    totals.areaM2 += p.areaM2;
    totals.occupiedAreaM2 += p.occupiedAreaM2;
    totals.vacantAreaM2 += p.vacantAreaM2;
    totals.renovationAreaM2 += p.renovationAreaM2;
  }
  return finish(totals);
}

/** Pembulatan di akhir agar jumlah per gedung tidak menumpuk galat pembulatan per lantai. */
function finish<T extends OccupancyTotals>(totals: T): T {
  totals.occupancyPct =
    totals.areaM2 > 0 ? Math.round((totals.occupiedAreaM2 / totals.areaM2) * 1000) / 10 : null;
  totals.areaM2 = roundAreaM2(totals.areaM2);
  totals.occupiedAreaM2 = roundAreaM2(totals.occupiedAreaM2);
  totals.vacantAreaM2 = roundAreaM2(totals.vacantAreaM2);
  totals.renovationAreaM2 = roundAreaM2(totals.renovationAreaM2);
  return totals;
}

function unitFacts(snapshot: OccupancySnapshot): UnitFact[] {
  const holders = new Map<string, string[]>();
  for (const location of snapshot.locations) {
    for (const unitId of new Set(location.unitIds)) {
      holders.set(unitId, [...(holders.get(unitId) ?? []), location.status]);
    }
  }
  return snapshot.features.features
    .filter((f) => f.properties.kind === 'unit')
    .map((feature) => {
      const statuses = holders.get(feature.properties.id) ?? [];
      const state: OccupancyUnitState = statuses.length
        ? 'occupied'
        : feature.properties.unitStatus === 'renovation'
          ? 'renovation'
          : 'vacant';
      return {
        feature,
        state,
        comingSoon: statuses.length > 0 && statuses.every((s) => s === 'coming_soon'),
        areaM2: areaM2(feature.geometry),
      };
    });
}

const collator = new Intl.Collator('id-ID', { numeric: true, sensitivity: 'base' });

export function occupancyReport(snapshot: OccupancySnapshot): OccupancyReport {
  const units = unitFacts(snapshot);
  const byFloor = new Map<string, UnitFact[]>();
  for (const unit of units) {
    const floorId = unit.feature.properties.floorId;
    byFloor.set(floorId, [...(byFloor.get(floorId) ?? []), unit]);
  }
  const floorRow = (floor: SnapshotFloor): OccupancyFloor => {
    const row: OccupancyFloor = {
      ...emptyTotals(),
      floorId: floor.id,
      name: floor.name,
      level: floor.level,
    };
    for (const unit of byFloor.get(floor.id) ?? []) add(row, unit);
    return finish(row);
  };
  const group = (buildingId: string | null, name: string): OccupancyBuilding => {
    const floors = snapshot.floors.filter((f) => f.buildingId === buildingId).map(floorRow);
    return { ...sum(floors), buildingId, name, floors };
  };
  const buildings = snapshot.buildings.map((b) => group(b.id, b.name));
  const outdoor = group(null, OCCUPANCY_OUTDOOR_NAME);
  // Area Luar jarang punya unit; tanpa unit ia hanya menambah baris kosong.
  if (outdoor.units > 0) buildings.push(outdoor);

  const placeOf = new Map(
    buildings.flatMap((b, bi) =>
      b.floors.map((f, fi) => [f.floorId, { building: b.name, floor: f.name, order: [bi, fi] }]),
    ),
  );
  const free: { unit: OccupancyFreeUnit; order: number[] }[] = [];
  for (const { feature, state, areaM2: area } of units) {
    const place = placeOf.get(feature.properties.floorId);
    if (state === 'occupied' || !place) continue;
    free.push({
      order: place.order,
      unit: {
        unitId: feature.properties.id,
        code: feature.properties.unitCode ?? '',
        name: feature.properties.name ?? '',
        buildingName: place.building,
        floorName: place.floor,
        areaM2: roundAreaM2(area),
        state,
      },
    });
  }
  free.sort(
    (a, b) =>
      (a.order[0] ?? 0) - (b.order[0] ?? 0) ||
      (a.order[1] ?? 0) - (b.order[1] ?? 0) ||
      collator.compare(a.unit.code, b.unit.code),
  );

  return {
    version: snapshot.version,
    publishedAt: snapshot.publishedAt,
    buildings,
    total: sum(buildings),
    freeUnits: free.map((f) => f.unit),
    unitsWithoutArea: units.filter(
      (u) => placeOf.has(u.feature.properties.floorId) && u.areaM2 <= 0,
    ).length,
  };
}

const area = (value: number) => value.toFixed(2);
const pct = (value: number | null) => (value === null ? '' : value.toFixed(1));

function totalsCells(t: OccupancyTotals): string[] {
  return [
    String(t.units),
    String(t.occupiedUnits),
    String(t.comingSoonUnits),
    String(t.vacantUnits),
    String(t.renovationUnits),
    area(t.areaM2),
    area(t.occupiedAreaM2),
    area(t.vacantAreaM2),
    area(t.renovationAreaM2),
    pct(t.occupancyPct),
  ];
}

export const OCCUPANCY_NOTE =
  'Unit terisi = dipakai minimal satu lokasi (aktif, segera buka, atau nonaktif sementara). Okupansi = luas terisi ÷ luas semua unit.';

export function occupancyCsv(report: OccupancyReport, venueName: string): string {
  const rows: string[][] = [
    ['Laporan okupansi ruang', venueName],
    ['Versi terbit', `v${report.version}`, report.publishedAt],
    ['Catatan', OCCUPANCY_NOTE],
    [],
    [
      'Gedung',
      'Lantai',
      'Unit',
      'Terisi',
      'Segera buka',
      'Kosong',
      'Renovasi',
      'Luas total (m²)',
      'Luas terisi (m²)',
      'Luas kosong (m²)',
      'Luas renovasi (m²)',
      'Okupansi luas (%)',
    ],
  ];
  for (const building of report.buildings) {
    for (const floor of building.floors) {
      rows.push([building.name, floor.name, ...totalsCells(floor)]);
    }
    rows.push([building.name, 'Total gedung', ...totalsCells(building)]);
  }
  rows.push(['Semua gedung', 'Total', ...totalsCells(report.total)]);
  rows.push(
    [],
    ['Unit tidak terisi'],
    ['Gedung', 'Lantai', 'Kode unit', 'Nama unit', 'Status', 'Luas (m²)'],
    ...report.freeUnits.map((u) => [
      u.buildingName,
      u.floorName,
      u.code,
      u.name,
      OCCUPANCY_STATE_LABELS[u.state],
      area(u.areaM2),
    ]),
  );
  return toCsv(rows.map((row) => row.map(neutralizeCsvFormula)));
}
