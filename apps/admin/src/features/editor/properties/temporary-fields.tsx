import type { FloorFeature } from '@indoor/data';
import {
  type TemporarySchedule,
  type TemporaryScheduleProblem,
  temporaryScheduleProblem,
} from '@indoor/domain';
import { Button, Input, Label } from '@indoor/ui';
import { useState } from 'react';
import { fromVenueInput, toVenueInput } from '../../closures/closure-model';
import { useVenueTimezone } from '../../closures/queries';
import type { EditorSession } from '../use-editor-session';

const MESSAGES: Record<TemporaryScheduleProblem, string> = {
  invalid: 'Isi tanggal dan jam dengan lengkap.',
  until_before_from: 'Waktu selesai harus setelah waktu mulai.',
};

interface Props {
  feature: FloorFeature;
  session: EditorSession;
  canEdit: boolean;
}

/**
 * Booth atau pop-up: tampil di Visitor hanya di antara dua waktu (jam dinding venue). Visitor
 * menyaring sendiri menurut jam sekarang, jadi cukup dipublish sekali.
 */
export function TemporaryFields(props: Props) {
  const timezone = useVenueTimezone(props.session.venueId);
  const p = props.feature.properties;
  // Isian lokal dimulai ulang bila fitur atau zona berganti; nilai tersimpan diikuti per isian.
  return <ScheduleInputs key={`${p.id}-${timezone}`} {...props} timezone={timezone} />;
}

function ScheduleInputs({ feature, session, canEdit, timezone }: Props & { timezone: string }) {
  const p = feature.properties;
  const [from, setFrom] = useState(p.activeFrom ? toVenueInput(p.activeFrom, timezone) : '');
  const [until, setUntil] = useState(p.activeUntil ? toVenueInput(p.activeUntil, timezone) : '');
  const [problem, setProblem] = useState<TemporaryScheduleProblem | null>(null);
  // Nilai tersimpan yang berubah dari luar (undo, simpan isian lain) hanya menimpa isiannya
  // sendiri: menyimpan Mulai tidak boleh menghapus Selesai yang sedang diketik.
  const [seen, setSeen] = useState({ from: p.activeFrom, until: p.activeUntil });
  if (seen.from !== p.activeFrom || seen.until !== p.activeUntil) {
    if (seen.from !== p.activeFrom) {
      setFrom(p.activeFrom ? toVenueInput(p.activeFrom, timezone) : '');
    }
    if (seen.until !== p.activeUntil) {
      setUntil(p.activeUntil ? toVenueInput(p.activeUntil, timezone) : '');
    }
    setSeen({ from: p.activeFrom, until: p.activeUntil });
    setProblem(null);
  }

  function commit(nextFrom: string, nextUntil: string) {
    // Isian rusak dibiarkan apa adanya agar pemeriksaan menolaknya sebagai `invalid`.
    const schedule: TemporarySchedule = {};
    if (nextFrom) schedule.activeFrom = fromVenueInput(nextFrom, timezone) ?? nextFrom;
    if (nextUntil) schedule.activeUntil = fromVenueInput(nextUntil, timezone) ?? nextUntil;
    const found = temporaryScheduleProblem(schedule);
    setProblem(found);
    if (found) return;
    if (schedule.activeFrom === p.activeFrom && schedule.activeUntil === p.activeUntil) return;
    session.update(p.id, { activeFrom: schedule.activeFrom, activeUntil: schedule.activeUntil });
  }

  const scheduled = Boolean(p.activeFrom || p.activeUntil);
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-1 font-bold">Tampil sementara</legend>
      <div className="grid grid-cols-2 gap-2">
        <div className="grid min-w-0 gap-1">
          <Label htmlFor="temporary-from">Mulai</Label>
          <Input
            id="temporary-from"
            type="datetime-local"
            value={from}
            disabled={!canEdit}
            aria-invalid={problem ? true : undefined}
            aria-describedby="temporary-hint"
            onChange={(e) => setFrom(e.target.value)}
            onBlur={() => commit(from, until)}
          />
        </div>
        <div className="grid min-w-0 gap-1">
          <Label htmlFor="temporary-until">Selesai</Label>
          <Input
            id="temporary-until"
            type="datetime-local"
            value={until}
            disabled={!canEdit}
            aria-invalid={problem ? true : undefined}
            aria-describedby="temporary-hint"
            onChange={(e) => setUntil(e.target.value)}
            onBlur={() => commit(from, until)}
          />
        </div>
      </div>
      {problem ? (
        <p role="alert" className="text-danger text-sm">
          {MESSAGES[problem]}
        </p>
      ) : null}
      <p id="temporary-hint" className="text-ink-muted text-sm">
        Jam {timezone}. Visitor menampilkan dan menyembunyikan fitur ini sendiri sesuai jadwal,
        tanpa publish ulang. Kosongkan keduanya agar selalu tampil.
      </p>
      {scheduled && canEdit ? (
        <Button
          size="sm"
          variant="ghost"
          className="justify-self-start"
          onClick={() => {
            setFrom('');
            setUntil('');
            setProblem(null);
            session.update(p.id, { activeFrom: undefined, activeUntil: undefined });
          }}
        >
          Hapus jadwal
        </Button>
      ) : null}
    </fieldset>
  );
}
