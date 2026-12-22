import {
  localDate,
  PLACEMENT_KIND_LABELS,
  PLACEMENT_SLOT_LABELS,
  type Placement,
  placementCounts,
  type VenueId,
} from '@indoor/domain';
import {
  Badge,
  type DataColumn,
  DataTable,
  EmptyState,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@indoor/ui';
import { useMemo, useState } from 'react';
import { useTableState } from '../../hooks/use-table-state';
import { number, shiftDay } from '../analytics/analytics-shared';
import { FormNotice } from '../auth/auth-layout';
import { placementSchedule } from './placement-card';
import { PLACEMENT_FILTERS, placementPageFilters } from './placement-filters';
import { usePlacementFacts, usePlacementPage } from './queries';

const RANGES = [7, 30, 90, 365] as const;

// Tanpa saringan jadwal: tanggal di laporan ini adalah periode tayang dan klik.
const REPORT_FILTERS = PLACEMENT_FILTERS.filter((f) => f.kind !== 'dateRange');

export function PlacementReport({ venueId, timezone }: { venueId: VenueId; timezone: string }) {
  const [range, setRange] = useState<number>(30);
  const to = localDate(new Date(), timezone);
  const from = shiftDay(to, -(range - 1));
  const facts = usePlacementFacts(venueId, from, to);
  const counts = useMemo(() => (facts.data ? placementCounts(facts.data) : null), [facts.data]);
  const table = useTableState({ filters: REPORT_FILTERS });
  const { q, page, size, filters } = table.state;
  const placements = usePlacementPage(venueId, {
    q,
    page,
    size,
    filters: placementPageFilters(filters, timezone),
  });

  const count = (id: string, key: 'views' | 'clicks') => {
    if (!counts) return facts.isPending ? 'Memuat…' : '–';
    const value = counts(id)[key];
    return value === null ? (
      <span className="text-ink-muted">Di bawah ambang</span>
    ) : (
      <span className="font-mono tabular-nums">{number.format(value)}</span>
    );
  };

  const columns: DataColumn<Placement>[] = [
    {
      id: 'title',
      header: 'Judul',
      className: 'font-bold whitespace-normal',
      cell: (p) => p.title.id,
    },
    { id: 'advertiser', header: 'Pengiklan', cell: (p) => p.advertiserName },
    {
      id: 'slot',
      header: 'Tempat tayang',
      className: 'whitespace-normal',
      cell: (p) => (
        <span className="flex flex-wrap items-center gap-2">
          <Badge>{PLACEMENT_KIND_LABELS[p.kind]}</Badge>
          {PLACEMENT_SLOT_LABELS[p.slot]}
        </span>
      ),
    },
    {
      id: 'schedule',
      header: 'Jadwal',
      className: 'whitespace-normal',
      cell: (p) => placementSchedule(p, timezone),
    },
    {
      id: 'views',
      header: 'Tayang',
      className: 'text-right',
      cell: (p) => count(p.id, 'views'),
    },
    { id: 'clicks', header: 'Klik', className: 'text-right', cell: (p) => count(p.id, 'clicks') },
  ];

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="grid gap-1 text-sm">
          <span id="placement-report-range" className="font-bold">
            Periode
          </span>
          <Select value={String(range)} onValueChange={(value) => setRange(Number(value))}>
            <SelectTrigger className="w-44" aria-labelledby="placement-report-range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {RANGES.map((days) => (
                <SelectItem key={days} value={String(days)}>
                  {days} hari terakhir
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <p className="pb-2 text-ink-muted text-sm">
          {from} s.d. {to} ({timezone})
        </p>
      </div>
      <p className="text-ink-muted text-sm">
        Tayang dihitung sekali per iklan per kunjungan, klik setiap ketukan. "Di bawah ambang"
        berarti jumlahnya terlalu kecil untuk ditampilkan (ambang anonimitas) atau belum ada.
      </p>
      {facts.error ? <FormNotice tone="error">{facts.error.message}</FormNotice> : null}
      <DataTable
        label="Laporan iklan"
        columns={columns}
        rows={placements.data?.rows}
        rowKey={(p) => p.id}
        total={placements.data?.total ?? 0}
        table={table}
        search={{ placeholder: 'Cari judul atau pengiklan' }}
        filters={REPORT_FILTERS}
        loading={placements.isFetching && placements.isPlaceholderData}
        error={placements.error?.message ?? null}
        onRetry={() => void placements.refetch()}
        empty={
          <EmptyState
            title="Belum ada iklan"
            description="Tayang dan klik setiap iklan venue akan tampil di sini."
          />
        }
      />
    </div>
  );
}
