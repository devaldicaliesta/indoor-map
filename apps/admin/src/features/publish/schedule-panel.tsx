import {
  type PublishSchedule,
  type PublishScheduleStatus,
  pendingSchedule,
  type VenueId,
} from '@indoor/domain';
import { Button, Skeleton, StatusDot, toast } from '@indoor/ui';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { Can } from '../../app/auth/can';
import { inVenueTime } from '../../app/format';
import { FormNotice } from '../auth/auth-layout';
import { ConfirmDialog } from '../integrations/shared';
import { useCancelSchedule, usePublishSchedules } from './queries';
import { ScheduleDialog } from './schedule-dialog';

const STATUS: Record<
  PublishScheduleStatus,
  { label: string; tone: 'ok' | 'warn' | 'danger' | 'route' }
> = {
  pending: { label: 'Menunggu', tone: 'route' },
  running: { label: 'Sedang diterbitkan', tone: 'route' },
  published: { label: 'Terbit', tone: 'ok' },
  failed: { label: 'Gagal', tone: 'danger' },
  cancelled: { label: 'Dibatalkan', tone: 'warn' },
};

export function ScheduleButton({ venueId, timezone }: { venueId: VenueId; timezone: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Jadwalkan</Button>
      {open ? (
        <ScheduleDialog venueId={venueId} timezone={timezone} onClose={() => setOpen(false)} />
      ) : null}
    </>
  );
}

function PendingSchedule({
  venueId,
  schedule,
  timezone,
}: {
  venueId: VenueId;
  schedule: PublishSchedule;
  timezone: string;
}) {
  const cancel = useCancelSchedule(venueId);
  const [confirming, setConfirming] = useState(false);
  return (
    <div className="grid gap-2 rounded-sm border border-line p-3">
      <p>
        Draft terbit otomatis <strong>{inVenueTime(schedule.runAt, timezone)}</strong>
        {schedule.createdByName ? ` · dijadwalkan ${schedule.createdByName}` : ''}
      </p>
      {schedule.notes ? <p className="text-ink-muted text-sm">{schedule.notes}</p> : null}
      {cancel.error ? <FormNotice tone="error">{cancel.error.message}</FormNotice> : null}
      <Can action="publish.publish">
        <div>
          <Button variant="danger" onClick={() => setConfirming(true)}>
            Batalkan jadwal
          </Button>
        </div>
        <ConfirmDialog
          open={confirming}
          title="Batalkan jadwal publish?"
          description="Draft tidak terbit otomatis. Versi yang sedang dibaca pengunjung tidak berubah."
          confirm="Batalkan jadwal"
          pending={cancel.isPending}
          onOpenChange={setConfirming}
          onConfirm={() =>
            cancel.mutate(schedule.id, {
              onSuccess: () => {
                toast.success('Jadwal publish dibatalkan');
                setConfirming(false);
              },
              onError: () => setConfirming(false),
            })
          }
        />
      </Can>
    </div>
  );
}

/** Versi aktif ikut berubah saat jadwal selesai dijalankan server. */
function useRefreshOnFinish(venueId: VenueId, active: PublishSchedule | null) {
  const queryClient = useQueryClient();
  const previous = useRef<string | null>(null);
  const id = active?.id ?? null;
  useEffect(() => {
    if (previous.current && previous.current !== id) {
      queryClient.invalidateQueries({ queryKey: ['publications', venueId] });
    }
    previous.current = id;
  }, [id, queryClient, venueId]);
}

export function SchedulePanel({ venueId, timezone }: { venueId: VenueId; timezone: string }) {
  const schedules = usePublishSchedules(venueId);
  const pending = pendingSchedule(schedules.data ?? []);
  useRefreshOnFinish(venueId, pending);
  const history = (schedules.data ?? []).filter((s) => s.status !== 'pending').slice(0, 5);

  if (schedules.isPending) return <Skeleton className="h-24 max-w-3xl" />;
  if (!pending && history.length === 0 && !schedules.error) return null;
  return (
    <section
      aria-labelledby="schedule-title"
      className="grid max-w-3xl gap-3 rounded-md border border-line bg-surface p-(--panel-padding)"
    >
      <h2 id="schedule-title" className="font-bold">
        Publish terjadwal
      </h2>
      {schedules.error ? <FormNotice tone="error">{schedules.error.message}</FormNotice> : null}
      {pending ? (
        <PendingSchedule venueId={venueId} schedule={pending} timezone={timezone} />
      ) : null}
      {history.length > 0 ? (
        <ul className="grid gap-2" aria-label="Jadwal sebelumnya">
          {history.map((s) => (
            <li key={s.id} className="grid gap-0.5 text-sm">
              <span className="flex flex-wrap items-center gap-2">
                <StatusDot tone={STATUS[s.status].tone}>{STATUS[s.status].label}</StatusDot>
                <span className="text-ink-muted">
                  {inVenueTime(s.runAt, timezone)}
                  {s.status === 'published' && s.publicationVersion
                    ? ` · v${s.publicationVersion}`
                    : ''}
                  {s.createdByName ? ` · ${s.createdByName}` : ''}
                </span>
              </span>
              {s.error ? <span className="text-danger">{s.error}</span> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
