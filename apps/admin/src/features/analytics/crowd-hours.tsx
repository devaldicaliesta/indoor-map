import {
  ANALYTICS_KIND_LABELS,
  ANALYTICS_KINDS,
  type AnalyticsKind,
  CROWD_EMPTY_CELL_NOTE,
  CROWD_HOURS,
  CROWD_WEEKDAYS,
  type CrowdSummary,
  crowdHourLabel,
} from '@indoor/domain';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@indoor/ui';
import { useMemo, useState } from 'react';
import { number } from './analytics-shared';

/** Satu rona --route: sel tersepi masih terlihat beda dari sel tanpa data (--canvas). */
const shade = (count: number, max: number) =>
  count && max
    ? `color-mix(in srgb, var(--route) ${Math.round(15 + (85 * count) / max)}%, var(--surface))`
    : 'var(--canvas)';

const LEGEND =
  'linear-gradient(to right, color-mix(in srgb, var(--route) 15%, var(--surface)), var(--route))';

const slot = (day: number, hour: number) =>
  `${CROWD_WEEKDAYS[day]} ${crowdHourLabel(hour)}.00–${crowdHourLabel((hour + 1) % 24)}.00`;

export function CrowdHours({ summary }: { summary: CrowdSummary }) {
  const [kind, setKind] = useState<AnalyticsKind>('route');
  const grid = useMemo(() => summary.hourGrid(kind), [summary, kind]);
  const peak = summary.peak(kind);
  const max = Math.max(0, ...grid.flat());
  return (
    <section
      aria-labelledby="crowd-hours-title"
      className="grid content-start gap-3 rounded-md border border-line bg-surface p-4"
      data-tour="crowd-hours"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="grid gap-1">
          <h2 id="crowd-hours-title" className="font-bold">
            Jam sibuk
          </h2>
          <p className="text-sm" data-testid="crowd-peak">
            {peak
              ? `Puncak: ${slot(peak.day, peak.hour)} (${number.format(peak.count)})`
              : 'Belum ada data pada periode ini.'}
          </p>
        </div>
        <Select value={kind} onValueChange={(value) => setKind(value as AnalyticsKind)}>
          <SelectTrigger className="w-44" aria-label="Jenis aktivitas jam sibuk">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ANALYTICS_KINDS.map((k) => (
              <SelectItem key={k} value={k}>
                {ANALYTICS_KIND_LABELS[k]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <table className="w-full table-fixed border-separate border-spacing-0.5 text-xs">
        <caption className="sr-only">
          Jam sibuk per hari dan jam: {ANALYTICS_KIND_LABELS[kind]}
        </caption>
        <thead>
          <tr>
            <th scope="col" className="w-16">
              <span className="sr-only">Hari</span>
            </th>
            {CROWD_HOURS.map((hour) => (
              <th key={hour} scope="col" className="font-mono font-normal text-ink-muted">
                <span className={hour % 3 ? 'sr-only' : undefined}>{crowdHourLabel(hour)}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.map((row, day) => (
            <tr key={CROWD_WEEKDAYS[day]}>
              <th scope="row" className="text-left font-normal">
                {CROWD_WEEKDAYS[day]}
              </th>
              {row.map((count, hour) => {
                const isPeak = peak?.day === day && peak.hour === hour;
                return (
                  <td
                    key={CROWD_HOURS[hour]}
                    title={`${slot(day, hour)}: ${count ? number.format(count) : 'tidak ada data'}`}
                    className={`h-6 rounded-xs ${isPeak ? 'outline-2 outline-ink' : ''}`}
                    style={{ background: shade(count, max) }}
                  >
                    <span className="sr-only">{count ? number.format(count) : '–'}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-wrap items-center gap-2 text-ink-muted text-xs">
        <span>{CROWD_EMPTY_CELL_NOTE} Jam menurut zona waktu venue.</span>
        <span className="ml-auto">Sepi</span>
        <span aria-hidden="true" className="h-2 w-24 rounded-full" style={{ background: LEGEND }} />
        <span>Sibuk</span>
      </div>
    </section>
  );
}
