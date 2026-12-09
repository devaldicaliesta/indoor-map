import { type OriginPoint, originPointUrl, type VenueSummary } from '@indoor/domain';
import {
  Button,
  type DataColumn,
  DataTable,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  queryRows,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  toast,
} from '@indoor/ui';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { useCan } from '../../app/auth/can';
import { ModulePage, ModuleRoute } from '../../app/module-route';
import { useSelectedVenue } from '../../app/venue-store';
import { useTableState } from '../../hooks/use-table-state';
import { FormNotice } from '../auth/auth-layout';
import { floorLabel } from '../closures/closure-model';
import { useVenueFloors } from '../editor/connectors/queries';
import { InfoPointsPanel } from '../info-points/info-points-panel';
import { QuotaNotice, useQuotaBlock } from '../license/quota-notice';
import { BoardDialog, type BoardTarget, StickerDialog } from './board-dialogs';
import { OriginDialog, type OriginDialogTarget } from './origin-dialog';
import { floorFilter, PATH_FILTER, pathState } from './point-filters';
import { downloadPdf, downloadPng, qrCard } from './qr-download';
import { useOriginPoints, usePublicVisitorUrl, useRemoveOriginPoint } from './queries';

const number = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 });

function NoPublicUrl({ superAdmin }: { superAdmin: boolean }) {
  return (
    <FormNotice tone="error">
      QR belum bisa dibuat karena URL publik Visitor belum diisi.{' '}
      {superAdmin ? (
        <Link to="/settings" className="underline">
          Isi di Pengaturan → Sistem.
        </Link>
      ) : (
        'Minta Super Admin mengisinya di Pengaturan → Sistem.'
      )}
    </FormNotice>
  );
}

function Origins({ venue }: { venue: VenueSummary }) {
  const canEdit = useCan('origin_point.edit');
  const superAdmin = useCan('settings.system');
  const points = useOriginPoints(venue.id);
  const places = useVenueFloors(venue.id).data;
  const publicUrl = usePublicVisitorUrl();
  const remove = useRemoveOriginPoint(venue.id);
  const [dialog, setDialog] = useState<OriginDialogTarget>(null);
  const [removing, setRemoving] = useState<OriginPoint | null>(null);
  const [board, setBoard] = useState<BoardTarget>(null);
  const [stickers, setStickers] = useState(false);
  const filters = [floorFilter(places, points.data), PATH_FILTER];
  const table = useTableState({ filters });

  const ready = points.data && places && !publicUrl.isPending;
  const result = ready
    ? queryRows(points.data ?? [], table.state, {
        text: (point) => [point.name, point.code],
        filters: {
          lantai: (point, values) => values.includes(point.floorId),
          jalur: (point, values) => values.includes(pathState(point)),
        },
      })
    : undefined;
  const url = publicUrl.data ?? null;
  const originQuota = useQuotaBlock('originPoints');
  const qrUrl = (point: OriginPoint) => (url ? originPointUrl(url, venue.id, point.code) : null);
  const floorOf = (point: OriginPoint) => (places ? floorLabel(places, point.floorId) : '');
  const place = (point: OriginPoint) => `${point.name} · ${floorOf(point)}`;

  const columns: DataColumn<OriginPoint>[] = [
    {
      id: 'name',
      header: 'Nama',
      className: 'font-bold',
      cell: (point) => (
        <>
          {point.name}
          {point.nodeId ? null : (
            <span className="block font-normal text-danger text-sm">
              Tidak menempel ke jalur; simpan ulang.
            </span>
          )}
        </>
      ),
    },
    { id: 'floor', header: 'Gedung dan lantai', cell: floorOf },
    {
      id: 'heading',
      header: 'Arah hadap',
      className: 'font-mono tabular-nums',
      cell: (point) => `${number.format(point.headingDeg)}°`,
    },
    { id: 'code', header: 'Kode', className: 'font-mono', cell: (point) => point.code },
    {
      id: 'actions',
      header: 'Aksi',
      className: 'text-right',
      cell: (point) => {
        const link = qrUrl(point);
        return (
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              size="sm"
              variant="ghost"
              disabled={!link}
              onClick={() =>
                link && downloadPdf(qrCard(venue.name, link, place(point)), point.name)
              }
            >
              PDF A6
            </Button>
            <Button
              size="sm"
              variant="ghost"
              disabled={!link}
              onClick={() => link && downloadPng(qrCard(venue.name, link, '').matrix, point.name)}
            >
              PNG
            </Button>
            <Button
              size="sm"
              variant="ghost"
              disabled={!link}
              onClick={() => setBoard({ kind: 'point', point })}
            >
              Papan
            </Button>
            <Button
              size="sm"
              variant="ghost"
              disabled={!link}
              onClick={() => link && window.open(link, '_blank', 'noopener')}
            >
              Coba
            </Button>
            {canEdit ? (
              <>
                <Button size="sm" onClick={() => setDialog({ point })}>
                  Ubah
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={remove.isPending}
                  onClick={() => setRemoving(point)}
                >
                  Hapus
                </Button>
              </>
            ) : null}
          </div>
        );
      },
    },
  ];

  return (
    <div className="grid gap-4">
      {publicUrl.isPending || url ? null : <NoPublicUrl superAdmin={superAdmin} />}
      <DataTable
        label="Titik asal"
        columns={columns}
        rows={result?.rows}
        rowKey={(point) => point.id}
        total={result?.total ?? 0}
        table={table}
        search={{ placeholder: 'Cari nama atau kode titik asal' }}
        filters={filters}
        error={points.error?.message ?? null}
        onRetry={() => void points.refetch()}
        actions={
          <>
            <Button
              variant="secondary"
              data-tour="origin-boards"
              disabled={!url || !points.data?.length}
              onClick={() => setBoard({ kind: 'floor' })}
            >
              Cetak papan massal
            </Button>
            <Button
              variant="secondary"
              data-tour="origin-stickers"
              disabled={!url}
              onClick={() => setStickers(true)}
            >
              Stiker QR lokasi
            </Button>
            {canEdit ? (
              <>
                <QuotaNotice message={originQuota} />
                <Button
                  variant="primary"
                  data-tour="origin-add"
                  disabled={!url || originQuota !== null}
                  onClick={() => setDialog({ point: null })}
                >
                  Tambah titik asal
                </Button>
              </>
            ) : null}
          </>
        }
        empty={
          <EmptyState
            title="Belum ada QR titik asal"
            description="QR titik asal membuka Visitor dengan posisi dan arah hadap pengunjung."
          />
        }
      />
      {remove.error ? <FormNotice tone="error">{remove.error.message}</FormNotice> : null}
      {url ? (
        <>
          <BoardDialog
            target={board}
            venue={venue}
            points={points.data ?? []}
            publicUrl={url}
            floorName={(floorId) => (places ? floorLabel(places, floorId) : '')}
            onClose={() => setBoard(null)}
          />
          <StickerDialog
            open={stickers}
            venue={venue}
            publicUrl={url}
            onClose={() => setStickers(false)}
          />
        </>
      ) : null}
      <Dialog open={removing !== null} onOpenChange={(open) => (open ? null : setRemoving(null))}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus titik asal “{removing?.name}”?</DialogTitle>
            <DialogDescription>
              QR yang sudah dicetak untuk titik ini tidak berlaku lagi.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setRemoving(null)}>
              Batal
            </Button>
            <Button
              variant="danger"
              disabled={remove.isPending}
              onClick={() =>
                removing &&
                remove.mutate(removing.id, {
                  onSuccess: () => {
                    toast.success('Titik asal dihapus');
                    setRemoving(null);
                  },
                })
              }
            >
              Hapus
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {canEdit && places && points.data ? (
        <OriginDialog
          venueId={venue.id}
          places={places}
          points={points.data}
          target={dialog}
          onClose={() => setDialog(null)}
        />
      ) : null}
    </div>
  );
}

export function OriginPointsPage() {
  const { venue } = useSelectedVenue();
  // Tab di URL agar muat ulang membuka tab yang sama beserta cari/filter tabelnya.
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'info-points' ? 'info-points' : 'origins';
  return (
    <ModuleRoute module="origin_points">
      {(access) => (
        <ModulePage module="origin_points" access={access}>
          {venue ? (
            <Tabs
              key={venue.id}
              value={tab}
              onValueChange={(value) => setParams(value === 'info-points' ? { tab: value } : {})}
            >
              <TabsList data-tour="origin-tabs">
                <TabsTrigger value="origins">QR titik asal</TabsTrigger>
                <TabsTrigger value="info-points">Info Point</TabsTrigger>
              </TabsList>
              <TabsContent value="origins" className="pt-4">
                <Origins venue={venue} />
              </TabsContent>
              <TabsContent value="info-points" className="pt-4">
                <InfoPointsPanel venue={venue} />
              </TabsContent>
            </Tabs>
          ) : (
            <EmptyState
              title="Belum ada venue"
              description="Buat venue di menu Venue untuk mengatur QR titik asal."
            />
          )}
        </ModulePage>
      )}
    </ModuleRoute>
  );
}
