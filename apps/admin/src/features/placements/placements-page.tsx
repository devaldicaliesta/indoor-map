import {
  lockedFeatureMessage,
  PLACEMENT_KIND_LABELS,
  PLACEMENT_SLOT_LABELS,
  PLACEMENT_SLOTS,
  PLACEMENT_STATUS_LABELS,
  PLACEMENT_STATUSES,
  type Placement,
  type PlacementSlot,
  type PlacementStatus,
  type VenueSummary,
} from '@indoor/domain';
import {
  Badge,
  Button,
  type DataColumn,
  DataTable,
  EmptyState,
  type FilterDef,
  StatusDot,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  toast,
} from '@indoor/ui';
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { useCan } from '../../app/auth/can';
import { ModulePage, ModuleRoute } from '../../app/module-route';
import { useSelectedVenue } from '../../app/venue-store';
import { useTableState } from '../../hooks/use-table-state';
import { FormNotice } from '../auth/auth-layout';
import { useVenueTimezone } from '../closures/queries';
import { useFeature } from '../license/queries';
import { placementSchedule } from './placement-card';
import { PlacementDialog } from './placement-dialog';
import { usePlacementMutations, usePlacementPage } from './queries';
import { RejectDialog } from './reject-dialog';

const STATUS_TONE: Record<PlacementStatus, 'neutral' | 'ok' | 'warn' | 'danger'> = {
  draft: 'neutral',
  pending_review: 'warn',
  approved: 'ok',
  rejected: 'danger',
  ended: 'neutral',
};

const isStatus = (value: string): value is PlacementStatus =>
  (PLACEMENT_STATUSES as readonly string[]).includes(value);
const isSlot = (value: string): value is PlacementSlot =>
  (PLACEMENT_SLOTS as readonly string[]).includes(value);

const FILTERS: FilterDef[] = [
  {
    kind: 'multi',
    key: 'status',
    label: 'Status',
    options: PLACEMENT_STATUSES.map((value) => ({ value, label: PLACEMENT_STATUS_LABELS[value] })),
  },
  {
    kind: 'multi',
    key: 'tempat',
    label: 'Tempat tayang',
    options: PLACEMENT_SLOTS.map((value) => ({ value, label: PLACEMENT_SLOT_LABELS[value] })),
  },
];

function PlacementTable({
  venue,
  review,
  onEdit,
}: {
  venue: VenueSummary;
  /** Antrean persetujuan: hanya `pending_review`, dengan tombol Setujui/Tolak. */
  review: boolean;
  onEdit: (placement: Placement) => void;
}) {
  const allowed = useFeature('placements');
  const canEdit = useCan('placement.edit') && allowed;
  const canModerate = useCan('placement.moderate') && allowed;
  const timezone = useVenueTimezone(venue.id);
  const mutations = usePlacementMutations(venue.id);
  const [rejecting, setRejecting] = useState<Placement | null>(null);
  const table = useTableState({ filters: review ? [] : FILTERS });
  const { q, page, size } = table.state;
  const placements = usePlacementPage(venue.id, {
    q,
    page,
    size,
    filters: {
      statuses: review ? ['pending_review'] : (table.state.filters.status ?? []).filter(isStatus),
      slots: review ? [] : (table.state.filters.tempat ?? []).filter(isSlot),
    },
  });
  const busy = Object.values(mutations).some((m) => m.isPending);
  const failure = Object.values(mutations).find((m) => m.error)?.error;

  const action = (label: string, run: () => void, variant: 'ghost' | 'primary' = 'ghost') => (
    <Button key={label} size="sm" variant={variant} disabled={busy} onClick={run}>
      {label}
    </Button>
  );

  function actionsFor(p: Placement) {
    const buttons = [];
    if (review && canModerate) {
      buttons.push(
        action(
          'Setujui',
          () =>
            mutations.moderate.mutate(
              { id: p.id, decision: { approve: true } },
              { onSuccess: () => toast.success('Iklan disetujui') },
            ),
          'primary',
        ),
        action('Tolak', () => setRejecting(p)),
      );
    }
    if (!review && canEdit) {
      buttons.push(action('Ubah', () => onEdit(p)));
      if (p.status === 'draft' || p.status === 'rejected') {
        buttons.push(
          action('Ajukan', () =>
            mutations.submit.mutate(p.id, {
              onSuccess: () => toast.success('Iklan diajukan untuk disetujui'),
            }),
          ),
        );
      }
      if (p.status === 'approved' || p.status === 'pending_review') {
        buttons.push(
          action('Akhiri', () =>
            mutations.end.mutate(p.id, { onSuccess: () => toast.success('Iklan diakhiri') }),
          ),
        );
      }
      buttons.push(
        action('Hapus', () =>
          mutations.remove.mutate(p.id, { onSuccess: () => toast.success('Iklan dihapus') }),
        ),
      );
    }
    return <div className="flex justify-end gap-2">{buttons}</div>;
  }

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
      id: 'status',
      header: 'Status',
      className: 'whitespace-normal',
      cell: (p) => (
        <span className="grid gap-1">
          <StatusDot tone={STATUS_TONE[p.status]} hollow={STATUS_TONE[p.status] === 'neutral'}>
            {PLACEMENT_STATUS_LABELS[p.status]}
          </StatusDot>
          {p.status === 'rejected' && p.rejectReason ? (
            <span className="text-ink-muted text-xs">{p.rejectReason}</span>
          ) : null}
        </span>
      ),
    },
    {
      id: 'schedule',
      header: 'Jadwal',
      className: 'whitespace-normal',
      cell: (p) => placementSchedule(p, timezone),
    },
    ...((review ? canModerate : canEdit)
      ? [{ id: 'actions', header: 'Aksi', className: 'text-right', cell: actionsFor }]
      : []),
  ];

  return (
    <div className="grid gap-4">
      <DataTable
        label={review ? 'Iklan menunggu persetujuan' : 'Iklan & Sponsor'}
        columns={columns}
        rows={placements.data?.rows}
        rowKey={(p) => p.id}
        total={placements.data?.total ?? 0}
        table={table}
        search={{ placeholder: 'Cari judul atau pengiklan' }}
        filters={review ? [] : FILTERS}
        loading={placements.isFetching && placements.isPlaceholderData}
        error={placements.error?.message ?? null}
        onRetry={() => void placements.refetch()}
        empty={
          review ? (
            <EmptyState
              title="Tidak ada yang menunggu"
              description="Iklan yang diajukan Editor akan muncul di sini."
            />
          ) : (
            <EmptyState
              title="Belum ada iklan"
              description={
                canEdit
                  ? 'Tambahkan iklan atau sponsor atas nama pengiklan, lalu ajukan untuk disetujui.'
                  : 'Iklan dan sponsor venue akan tampil di sini.'
              }
            />
          )
        }
      />
      {failure ? <FormNotice tone="error">{failure.message}</FormNotice> : null}
      {rejecting ? (
        <RejectDialog
          placement={rejecting}
          pending={mutations.moderate.isPending}
          error={mutations.moderate.error?.message ?? null}
          onClose={() => setRejecting(null)}
          onReject={(reason) =>
            mutations.moderate.mutate(
              { id: rejecting.id, decision: { approve: false, reason } },
              {
                onSuccess: () => {
                  toast.success('Iklan ditolak');
                  setRejecting(null);
                },
              },
            )
          }
        />
      ) : null}
    </div>
  );
}

function Placements({ venue }: { venue: VenueSummary }) {
  const allowed = useFeature('placements');
  const canEdit = useCan('placement.edit') && allowed;
  const canModerate = useCan('placement.moderate');
  const timezone = useVenueTimezone(venue.id);
  const [editing, setEditing] = useState<Placement | 'new' | null>(null);
  // Tab di URL agar tautan dan muat ulang membuka tab yang sama.
  const [params, setParams] = useSearchParams();
  const tab = canModerate && params.get('tab') === 'review' ? 'review' : 'all';

  return (
    <div className="grid gap-6">
      {!allowed ? <FormNotice tone="error">{lockedFeatureMessage('placements')}</FormNotice> : null}
      {canEdit ? (
        <div>
          <Button variant="primary" data-tour="placements-add" onClick={() => setEditing('new')}>
            Tambah iklan
          </Button>
        </div>
      ) : null}
      {canModerate ? (
        <Tabs value={tab} onValueChange={(value) => setParams({ tab: value }, { replace: true })}>
          <TabsList>
            <TabsTrigger value="all">Semua</TabsTrigger>
            <TabsTrigger value="review" data-tour="placements-tab-review">
              Menunggu persetujuan
            </TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <PlacementTable venue={venue} review={false} onEdit={setEditing} />
          </TabsContent>
          <TabsContent value="review">
            <PlacementTable venue={venue} review onEdit={setEditing} />
          </TabsContent>
        </Tabs>
      ) : (
        <PlacementTable venue={venue} review={false} onEdit={setEditing} />
      )}
      {canEdit ? (
        <PlacementDialog
          venueId={venue.id}
          timezone={timezone}
          open={editing !== null}
          placement={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
        />
      ) : null}
    </div>
  );
}

export function PlacementsPage() {
  const { venue } = useSelectedVenue();
  return (
    <ModuleRoute module="placements">
      {(access) => (
        <ModulePage module="placements" access={access}>
          {venue ? (
            <Placements key={venue.id} venue={venue} />
          ) : (
            <EmptyState
              title="Belum ada venue"
              description="Buat venue di menu Venue untuk mengelola iklan dan sponsor."
            />
          )}
        </ModulePage>
      )}
    </ModuleRoute>
  );
}
