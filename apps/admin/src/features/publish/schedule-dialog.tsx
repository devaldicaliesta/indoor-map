import { SCHEDULE_NOTES_MAX, scheduleRunProblem, type VenueId } from '@indoor/domain';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  toast,
} from '@indoor/ui';
import { type FormEvent, useState } from 'react';
import { Field } from '../../app/components/field';
import { inVenueTime } from '../../app/format';
import { FormNotice } from '../auth/auth-layout';
import { fromVenueInput, toVenueInput } from '../closures/closure-model';
import { useSchedulePublish } from './queries';

/** Saran awal: awal jam berikutnya yang paling sedikit 30 menit lagi. */
function suggestedRun(now: Date): string {
  const at = new Date(now.getTime() + 30 * 60_000);
  at.setUTCMinutes(60, 0, 0);
  return at.toISOString();
}

export function ScheduleDialog({
  venueId,
  timezone,
  onClose,
}: {
  venueId: VenueId;
  timezone: string;
  onClose: () => void;
}) {
  const schedule = useSchedulePublish(venueId);
  const [local, setLocal] = useState(() => toVenueInput(suggestedRun(new Date()), timezone));
  const [notes, setNotes] = useState('');
  const [problem, setProblem] = useState<string | null>(null);
  const tooLong = notes.trim().length > SCHEDULE_NOTES_MAX;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const runAt = fromVenueInput(local, timezone);
    const found = scheduleRunProblem(runAt, new Date());
    setProblem(found);
    if (found || !runAt || tooLong) return;
    schedule.mutate(
      { runAt, notes },
      {
        onSuccess: (saved) => {
          toast.success('Publish dijadwalkan', {
            description: `Draft terbit otomatis ${inVenueTime(saved.runAt, timezone)} bila lolos validasi.`,
          });
          onClose();
        },
      },
    );
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !schedule.isPending && onClose()}>
      <DialogContent>
        <form onSubmit={submit} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Jadwalkan publish</DialogTitle>
            <DialogDescription>
              Server memvalidasi draft pada waktu itu dan menerbitkannya atas nama Anda. Bila ada
              Error validasi, publish dibatalkan dan Anda serta Admin venue diberi tahu lewat email.
            </DialogDescription>
          </DialogHeader>
          <Field
            id="schedule-run-at"
            label={`Tanggal dan jam terbit (${timezone})`}
            hint="Waktu venue. Draft yang diubah setelah dijadwalkan ikut terbit."
            error={problem ?? undefined}
          >
            <Input
              id="schedule-run-at"
              type="datetime-local"
              value={local}
              required
              aria-invalid={problem ? true : undefined}
              onChange={(e) => setLocal(e.target.value)}
            />
          </Field>
          <div className="grid gap-1">
            <Label htmlFor="schedule-notes">
              Catatan rilis (opsional, {notes.trim().length}/{SCHEDULE_NOTES_MAX})
            </Label>
            <textarea
              id="schedule-notes"
              rows={3}
              value={notes}
              disabled={schedule.isPending}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-sm border border-ink-muted bg-surface px-3 py-2 text-ink disabled:cursor-not-allowed disabled:opacity-50"
            />
            {tooLong ? (
              <p className="text-danger text-sm">Catatan rilis paling banyak 500 karakter.</p>
            ) : null}
          </div>
          {schedule.error ? <FormNotice tone="error">{schedule.error.message}</FormNotice> : null}
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose} disabled={schedule.isPending}>
              Batal
            </Button>
            <Button type="submit" variant="primary" disabled={schedule.isPending || tooLong}>
              {schedule.isPending ? 'Menyimpan…' : 'Jadwalkan'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
