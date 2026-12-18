import { CROWD_OUTSIDE_LABEL, type CrowdReport } from '@indoor/domain';
import type { ReactNode } from 'react';
import { number } from './analytics-shared';

const blank = (count: number) => (count ? number.format(count) : '–');

function Table({
  title,
  testId,
  head,
  children,
  outside,
  empty,
}: {
  title: string;
  testId: string;
  head: string[];
  children: ReactNode;
  outside: (string | number)[];
  empty: boolean;
}) {
  return (
    <section
      aria-label={title}
      className="grid content-start gap-2 rounded-md border border-line bg-surface p-4"
    >
      <h2 className="font-bold">{title}</h2>
      <div className="max-h-80 overflow-auto">
        <table className="w-full text-sm" data-testid={testId}>
          <caption className="sr-only">{title}</caption>
          <thead className="sticky top-0 bg-surface">
            <tr className="text-ink-muted">
              {head.map((label, i) => (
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
            {empty ? (
              <tr>
                <td colSpan={head.length} className="py-1 text-ink-muted">
                  Belum ada data di lantai ini.
                </td>
              </tr>
            ) : (
              children
            )}
            <tr className="border-line border-t text-ink-muted" data-testid={`${testId}-outside`}>
              <th scope="row" className="py-1 text-left font-normal">
                {CROWD_OUTSIDE_LABEL}
              </th>
              {outside.map((cell, i) => (
                <td key={head[i + 1]} className="py-1 text-right font-mono tabular-nums">
                  {cell}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function CrowdTables({ report }: { report: CrowdReport }) {
  return (
    <div className="grid grid-cols-2 gap-3" data-tour="crowd-tables">
      <Table
        title="Minat per tempat"
        testId="crowd-places"
        head={['Tempat', 'Dibuka', 'Rute ke sini', 'Total']}
        outside={['', '', number.format(report.outside.places)]}
        empty={!report.places.length}
      >
        {report.places.map((place) => (
          <tr key={place.id} className="border-line border-t">
            <th scope="row" className="py-1 text-left font-normal [overflow-wrap:anywhere]">
              {place.label}
            </th>
            <td className="py-1 text-right font-mono tabular-nums">{blank(place.opened)}</td>
            <td className="py-1 text-right font-mono tabular-nums">{blank(place.routed)}</td>
            <td className="py-1 text-right font-mono tabular-nums">{number.format(place.total)}</td>
          </tr>
        ))}
      </Table>
      <Table
        title="Ruas jalur terpadat"
        testId="crowd-paths"
        head={['Ruas', 'Panjang (m)', 'Rute melewati']}
        outside={['', number.format(report.outside.paths)]}
        empty={!report.paths.length}
      >
        {report.paths.map((path) => (
          <tr key={path.id} className="border-line border-t">
            <th scope="row" className="py-1 text-left font-normal [overflow-wrap:anywhere]">
              {path.label}
            </th>
            <td className="py-1 text-right font-mono tabular-nums">
              {number.format(Math.round(path.lengthM))}
            </td>
            <td className="py-1 text-right font-mono tabular-nums">{number.format(path.count)}</td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
