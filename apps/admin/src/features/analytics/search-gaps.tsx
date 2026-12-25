import {
  type AnalyticsSummary,
  type SearchGap,
  searchGaps,
  searchGapsCsv,
  type VenueId,
} from '@indoor/domain';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  StatusDot,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@indoor/ui';
import { useQuery } from '@tanstack/react-query';
import { DownloadIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useCan } from '../../app/auth/can';
import { aliasesQuery } from '../aliases/alias-field';
import { number, saveCsv } from './analytics-shared';
import { SearchGapAliasForm } from './search-gap-alias';

/**
 * Semua kata kunci tanpa hasil di periode Ringkasan, untuk ditindaklanjuti menjadi alias.
 * Izin ubah alias ikut modul Lokasi (`location.edit`); server tetap menegakkan lewat RLS.
 */
export function SearchGaps({ venueId, summary }: { venueId: VenueId; summary: AnalyticsSummary }) {
  const [open, setOpen] = useState(false);
  const rows = summary.ranked('search_empty', Number.POSITIVE_INFINITY);
  if (!rows.length) return null;
  return (
    <>
      <Button className="justify-self-start" onClick={() => setOpen(true)}>
        Pencarian tanpa hasil: lihat semua dan tindak lanjuti ({number.format(rows.length)})
      </Button>
      {open ? (
        <SearchGapsDialog venueId={venueId} summary={summary} onClose={() => setOpen(false)} />
      ) : null}
    </>
  );
}

function SearchGapsDialog({
  venueId,
  summary,
  onClose,
}: {
  venueId: VenueId;
  summary: AnalyticsSummary;
  onClose: () => void;
}) {
  const canEdit = useCan('location.edit');
  const aliases = useQuery(aliasesQuery(venueId));
  const [picking, setPicking] = useState<string | null>(null);
  const gaps = useMemo(
    () =>
      searchGaps(
        summary.ranked('search_empty', Number.POSITIVE_INFINITY),
        aliases.data?.values() ?? [],
      ),
    [summary, aliases.data],
  );

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {picking ? `Jadikan "${picking}" alias` : 'Pencarian tanpa hasil'}
          </DialogTitle>
          <DialogDescription>
            {picking
              ? 'Pilih lokasi, kategori, atau jenis fasilitas yang dicari pengunjung dengan kata ini.'
              : `${summary.from} s.d. ${summary.to}. Jadikan kata kunci alias agar pencarian yang sama menemukan hasil di Visitor setelah publish.`}
          </DialogDescription>
        </DialogHeader>
        {picking ? (
          <SearchGapAliasForm venueId={venueId} keyword={picking} onDone={() => setPicking(null)} />
        ) : (
          <>
            <Button
              className="justify-self-end"
              onClick={() =>
                saveCsv(
                  searchGapsCsv(gaps, summary.from, summary.to),
                  `pencarian-tanpa-hasil-${summary.from}-${summary.to}.csv`,
                )
              }
            >
              <DownloadIcon aria-hidden="true" strokeWidth={1.75} />
              Export CSV
            </Button>
            <GapTable gaps={gaps} canEdit={canEdit} onPick={setPicking} />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function GapTable({
  gaps,
  canEdit,
  onPick,
}: {
  gaps: SearchGap[];
  canEdit: boolean;
  onPick: (keyword: string) => void;
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Kata kunci</TableHead>
          <TableHead className="text-right">Jumlah</TableHead>
          <TableHead>Status</TableHead>
          {canEdit ? <TableHead className="sr-only">Aksi</TableHead> : null}
        </TableRow>
      </TableHeader>
      <TableBody>
        {gaps.map((gap) => (
          <TableRow key={gap.keyword}>
            <TableCell className="[overflow-wrap:anywhere]">{gap.keyword}</TableCell>
            <TableCell className="text-right font-mono tabular-nums">
              {number.format(gap.count)}
            </TableCell>
            <TableCell>
              <StatusDot tone={gap.aliased ? 'ok' : 'warn'} className="text-sm">
                {gap.aliased ? 'Sudah alias' : 'Belum ditindaklanjuti'}
              </StatusDot>
            </TableCell>
            {canEdit ? (
              <TableCell className="text-right">
                <Button size="sm" onClick={() => onPick(gap.keyword)}>
                  Jadikan alias…
                </Button>
              </TableCell>
            ) : null}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
