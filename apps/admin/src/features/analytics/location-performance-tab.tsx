import {
  formatChange,
  type LocationPerformanceRow,
  localDate,
  locationPerformance,
  locationPerformanceCsv,
  previousPeriod,
  type VenueId,
  type VenueSummary,
} from '@indoor/domain';
import {
  Button,
  EmptyState,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
} from '@indoor/ui';
import { DownloadIcon } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { FormNotice } from '../auth/auth-layout';
import { useVenueTimezone } from '../closures/queries';
import { number, saveCsv, savePdf, shiftDay } from './analytics-shared';
import { locationPerformancePdf } from './location-performance-pdf';
import { useAnalyticsFacts, useLatestSnapshot } from './queries';

const RANGES = [7, 30, 90] as const;
type Range = (typeof RANGES)[number];

const changeText = (row: LocationPerformanceRow) =>
  row.total || row.previousTotal ? formatChange(row.change) : '–';

function PerformanceTable({ rows }: { rows: LocationPerformanceRow[] }) {
  return (
    <div className="max-h-[32rem] overflow-auto rounded-md border border-line bg-surface">
      <table className="w-full text-sm" data-testid="location-performance">
        <caption className="sr-only">Kinerja lokasi</caption>
        <thead className="sticky top-0 bg-surface">
          <tr className="text-ink-muted">
            <th scope="col" className="p-2 text-left font-normal">
              Lokasi
            </th>
            <th scope="col" className="p-2 text-left font-normal">
              Kategori
            </th>
            {['Dibuka', 'Rute ke sini', 'Total', 'Sebelumnya', 'Perubahan'].map((label) => (
              <th key={label} scope="col" className="p-2 text-right font-normal">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-line border-t">
              <th scope="row" className="p-2 text-left font-normal [overflow-wrap:anywhere]">
                {row.name}
              </th>
              <td className="p-2 text-ink-muted">{row.categories || '–'}</td>
              <td className="p-2 text-right font-mono tabular-nums">{number.format(row.opened)}</td>
              <td className="p-2 text-right font-mono tabular-nums">{number.format(row.routed)}</td>
              <td className="p-2 text-right font-bold font-mono tabular-nums">
                {number.format(row.total)}
              </td>
              <td className="p-2 text-right font-mono text-ink-muted tabular-nums">
                {number.format(row.previousTotal)}
              </td>
              <td className="p-2 text-right font-mono tabular-nums">{changeText(row)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LocationPerformanceTab({ venue }: { venue: VenueSummary }) {
  const venueId = venue.id as VenueId;
  const timezone = useVenueTimezone(venueId);
  const [range, setRange] = useState<Range>(30);
  const [query, setQuery] = useState('');
  const searchId = useId();
  const to = localDate(new Date(), timezone);
  const from = shiftDay(to, -(range - 1));
  const before = previousPeriod(from, to);
  const facts = useAnalyticsFacts(venueId, before.from, to);
  const snapshot = useLatestSnapshot(venueId);
  const rows = useMemo(
    () => (snapshot.data ? locationPerformance(facts.data ?? [], { from, to }, snapshot.data) : []),
    [facts.data, snapshot.data, from, to],
  );
  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle
      ? rows.filter((r) => `${r.name} ${r.categories}`.toLowerCase().includes(needle))
      : rows;
  }, [rows, query]);
  const idle = rows.filter((r) => r.total === 0).length;
  const filename = `kinerja-lokasi-${from}-${to}`;
  const ready = Boolean(facts.data && snapshot.data);

  if (!snapshot.isPending && !snapshot.data) {
    return (
      <EmptyState
        title="Belum ada versi terbit"
        description="Kinerja lokasi dihitung untuk lokasi di peta yang sudah dipublish."
      />
    );
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="grid gap-1 text-sm" data-tour="location-performance-range">
          <span id="location-performance-range" className="font-bold">
            Periode
          </span>
          <Select value={String(range)} onValueChange={(v) => setRange(Number(v) as Range)}>
            <SelectTrigger className="w-44" aria-labelledby="location-performance-range">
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
        <div className="grid gap-1 text-sm">
          <label htmlFor={searchId} className="font-bold">
            Cari lokasi atau kategori
          </label>
          <Input
            id={searchId}
            className="w-64"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="ml-auto flex gap-2" data-tour="location-performance-export">
          <Button
            disabled={!ready}
            onClick={() => saveCsv(locationPerformanceCsv(rows, { from, to }), `${filename}.csv`)}
          >
            <DownloadIcon aria-hidden="true" strokeWidth={1.75} />
            Export CSV
          </Button>
          <Button
            disabled={!ready}
            onClick={() =>
              savePdf(
                locationPerformancePdf(`Kinerja lokasi ${venue.name}`, rows, { from, to }),
                `${filename}.pdf`,
              )
            }
          >
            <DownloadIcon aria-hidden="true" strokeWidth={1.75} />
            Export PDF
          </Button>
        </div>
      </div>
      <p className="text-ink-muted text-sm">
        {from} s.d. {to} dibandingkan {before.from} s.d. {before.to} ({timezone}).
      </p>
      {facts.error ? <FormNotice tone="error">{facts.error.message}</FormNotice> : null}
      {!ready ? (
        <Skeleton className="h-40" />
      ) : (
        <>
          <p className="text-sm" data-testid="location-performance-summary">
            {number.format(rows.length)} lokasi di peta terbit;{' '}
            <span className="font-bold">{number.format(idle)}</span> tidak dibuka dan tidak dituju
            rute pada periode ini.
          </p>
          <PerformanceTable rows={shown} />
          <p className="text-ink-muted text-sm">
            Total = lokasi dibuka + rute ke lokasi itu. "Baru" berarti periode sebelumnya nol.
            Lokasi yang sudah dihapus dari peta tidak tampil. Data anonim, sama dengan tab
            Ringkasan.
          </p>
        </>
      )}
    </div>
  );
}
