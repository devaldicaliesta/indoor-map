import { checkEdgeHours, type EdgeHours, type NavEdge } from '@indoor/domain';
import { Button, Input } from '@indoor/ui';
import { ArrowLeftRightIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { AccessGroupSelect } from '../../access-groups/access-group-select';
import type { EditorSession } from '../use-editor-session';

/** Jam awal saat aturan jam pertama kali dinyalakan; Admin menyesuaikannya. */
const DEFAULT_HOURS: EdgeHours = { open: '08:00', close: '17:00' };

const HOURS_ERRORS = {
  time_format: 'Isi jam buka dan tutup dengan format JJ:MM.',
  same_time: 'Jam buka dan tutup tidak boleh sama.',
} as const;

function Toggle({
  checked,
  disabled,
  onChange,
  title,
  hint,
}: {
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
  title: string;
  hint: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2">
      <input
        type="checkbox"
        className="mt-0.5 size-4 accent-ink"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>
        <span className="font-bold">{title}</span>
        <span className="block text-ink-muted text-sm">{hint}</span>
      </span>
    </label>
  );
}

/** Jam buka dan tutup; disimpan setelah keduanya sah, galat disebut di bawahnya. */
function HoursInputs({
  hours,
  disabled,
  onChange,
}: {
  hours: EdgeHours;
  disabled: boolean;
  onChange: (hours: EdgeHours) => void;
}) {
  const id = useId();
  const [draft, setDraft] = useState<EdgeHours | null>(null);
  const shown = draft ?? hours;
  const problem = draft ? checkEdgeHours(draft) : null;

  function change(next: EdgeHours) {
    if (checkEdgeHours(next)) {
      setDraft(next);
      return;
    }
    setDraft(null);
    onChange(next);
  }

  return (
    <div className="grid gap-1 pl-6">
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2">
        {(['open', 'close'] as const).map((key) => (
          <div key={key} className="contents text-sm">
            <label htmlFor={`${id}-${key}`} className="text-ink-muted">
              {key === 'open' ? 'Buka' : 'Tutup'}
            </label>
            <Input
              id={`${id}-${key}`}
              type="time"
              value={shown[key]}
              disabled={disabled}
              aria-invalid={problem ? true : undefined}
              aria-describedby={problem ? `${id}-error` : `${id}-hint`}
              onChange={(e) => change({ ...shown, [key]: e.target.value })}
              className="font-mono tabular-nums"
            />
          </div>
        ))}
      </div>
      {problem ? (
        <p id={`${id}-error`} role="alert" className="text-danger text-sm">
          {HOURS_ERRORS[problem]}
        </p>
      ) : (
        <p id={`${id}-hint`} className="text-ink-muted text-sm">
          Jam venue. Jam tutup lebih awal dari jam buka berarti melewati tengah malam.
        </p>
      )}
    </div>
  );
}

/** Aturan jalur edge: satu arah (searah panah di peta), jam buka harian, dan kelompok akses. */
export function EdgeRulesFields({
  edge,
  canEdit,
  session,
}: {
  edge: NavEdge;
  canEdit: boolean;
  session: EditorSession;
}) {
  const oneWay = edge.oneWay ?? false;
  const hours = edge.hours ?? null;
  return (
    <>
      <Toggle
        checked={oneWay}
        disabled={!canEdit}
        onChange={(checked) => session.graph.setEdgeOneWay(edge.id, checked)}
        title="Satu arah"
        hint="Rute hanya lewat searah panah di peta, misalnya jalur keluar atau pintu putar."
      />
      {oneWay && canEdit ? (
        <Button
          size="sm"
          className="ml-6 justify-self-start"
          onClick={() => session.graph.reverseEdge(edge.id)}
        >
          <ArrowLeftRightIcon aria-hidden="true" strokeWidth={1.75} />
          Balik arah
        </Button>
      ) : null}
      <Toggle
        checked={hours !== null}
        disabled={!canEdit}
        onChange={(checked) => session.graph.setEdgeHours(edge.id, checked ? DEFAULT_HOURS : null)}
        title="Hanya dibuka pada jam tertentu"
        hint="Di luar jam ini rute mencari jalan lain, misalnya pintu yang dikunci malam hari."
      />
      {hours ? (
        <HoursInputs
          key={`${edge.id}:${hours.open}-${hours.close}`}
          hours={hours}
          disabled={!canEdit}
          onChange={(next) => session.graph.setEdgeHours(edge.id, next)}
        />
      ) : null}
      <AccessGroupSelect
        venueId={session.venueId}
        value={edge.accessGroupId}
        disabled={!canEdit}
        onChange={(groupId) => session.graph.setEdgeAccessGroup(edge.id, groupId)}
        subject="jalur ini"
      />
    </>
  );
}
