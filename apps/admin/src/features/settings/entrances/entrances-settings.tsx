import {
  ENTRANCE_NAME_MAX,
  type EntranceKind,
  type EntranceProblem,
  entranceProblems,
  formatLatLng,
  googleMapsDirectionsUrl,
  parseLatLng,
  VENUE_ENTRANCES_MAX,
  type VenueEntrance,
  type VenueId,
} from '@indoor/domain';
import {
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  toast,
} from '@indoor/ui';
import { PlusIcon, Trash2Icon } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { useCan } from '../../../app/auth/can';
import { FormNotice } from '../../auth/auth-layout';
import { useDisplaySettings, useSaveDisplaySettings } from '../display/queries';

const KIND_LABELS: Record<EntranceKind, string> = {
  entrance: 'Pintu masuk',
  dropoff: 'Titik drop-off',
};

const MESSAGES: Record<EntranceProblem, string> = {
  name_required: 'Nama wajib diisi.',
  name_too_long: `Nama maksimal ${ENTRANCE_NAME_MAX} karakter.`,
  coordinates: 'Tempel koordinat seperti -6.175400, 106.827200.',
  too_many: `Paling banyak ${VENUE_ENTRANCES_MAX} titik.`,
};

interface Row {
  key: string;
  kind: EntranceKind;
  name: string;
  coordinates: string;
}

const toRow = (e: VenueEntrance): Row => ({
  key: crypto.randomUUID(),
  kind: e.kind,
  name: e.name,
  coordinates: formatLatLng({ type: 'Point', coordinates: e.coordinates }),
});

const pointOf = (text: string) => parseLatLng(text)?.coordinates ?? null;

function EntranceRow({
  row,
  index,
  errors,
  disabled,
  onChange,
  onRemove,
}: {
  row: Row;
  index: number;
  errors: readonly EntranceProblem[];
  disabled: boolean;
  onChange: (patch: Partial<Row>) => void;
  onRemove: () => void;
}) {
  const id = (field: string) => `entrance-${index}-${field}`;
  const point = pointOf(row.coordinates);
  const errorId = id('error');
  return (
    <fieldset
      className="grid gap-3 rounded-lg border border-line p-4"
      aria-describedby={errors.length ? errorId : undefined}
    >
      <legend className="px-1 font-bold">Titik {index + 1}</legend>
      <div className="grid gap-3 sm:grid-cols-[12rem_1fr]">
        <div className="grid gap-1">
          <Label htmlFor={id('kind')}>Jenis</Label>
          <Select
            value={row.kind}
            disabled={disabled}
            onValueChange={(kind) => onChange({ kind: kind as EntranceKind })}
          >
            <SelectTrigger id={id('kind')}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(KIND_LABELS) as EntranceKind[]).map((kind) => (
                <SelectItem key={kind} value={kind}>
                  {KIND_LABELS[kind]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-1">
          <Label htmlFor={id('name')}>Nama</Label>
          <Input
            id={id('name')}
            value={row.name}
            maxLength={ENTRANCE_NAME_MAX + 20}
            placeholder="Lobi Utama"
            disabled={disabled}
            aria-invalid={errors.some((e) => e.startsWith('name')) ? true : undefined}
            onChange={(e) => onChange({ name: e.target.value })}
          />
        </div>
      </div>
      <div className="grid gap-1">
        <Label htmlFor={id('coordinates')}>Koordinat</Label>
        <Input
          id={id('coordinates')}
          className="font-mono"
          value={row.coordinates}
          placeholder="-6.175400, 106.827200"
          disabled={disabled}
          aria-invalid={errors.includes('coordinates') ? true : undefined}
          onChange={(e) => onChange({ coordinates: e.target.value })}
        />
        <p className="text-ink-muted text-sm">
          Salin dari Google Maps: klik kanan tepat di pintu → salin koordinat.{' '}
          {point ? (
            <a
              href={googleMapsDirectionsUrl(point)}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              Periksa di Google Maps
            </a>
          ) : null}
        </p>
      </div>
      {errors.length ? (
        <p id={errorId} role="alert" className="text-danger text-sm">
          {errors.map((e) => MESSAGES[e]).join(' ')}
        </p>
      ) : null}
      {disabled ? null : (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="justify-self-start text-danger"
          onClick={onRemove}
        >
          <Trash2Icon aria-hidden="true" className="size-4" />
          Hapus titik {index + 1}
        </Button>
      )}
    </fieldset>
  );
}

function EntrancesForm({ venueId, entrances }: { venueId: VenueId; entrances: VenueEntrance[] }) {
  const canEdit = useCan('settings.edit');
  const [rows, setRows] = useState<Row[]>(() => entrances.map(toRow));
  const [problems, setProblems] = useState<{ index: number; problem: EntranceProblem }[]>([]);
  const save = useSaveDisplaySettings(venueId);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = rows.map((r) => ({ ...r, point: pointOf(r.coordinates) }));
    const found = entranceProblems(parsed.map((r) => ({ name: r.name, coordinates: r.point })));
    setProblems(found);
    if (found.length) return;
    save.mutate(
      {
        entrances: parsed.map((r) => ({
          kind: r.kind,
          name: r.name.trim(),
          coordinates: r.point as [number, number],
        })),
      },
      {
        onSuccess: (saved) => {
          setRows(saved.entrances.map(toRow));
          toast.success('Pintu masuk disimpan. Terbitkan peta agar tampil di Visitor.');
        },
      },
    );
  }

  const update = (key: string, patch: Partial<Row>) =>
    setRows((current) => current.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  return (
    <form className="grid max-w-2xl gap-5" onSubmit={submit} noValidate>
      <p className="text-ink-muted text-sm">
        Pintu masuk dan titik drop-off tampil di info venue Visitor, masing-masing dengan tautan
        arah Google Maps agar pengunjung sampai di pintu yang tepat.
      </p>
      {rows.length === 0 ? (
        <p className="text-ink-muted">Belum ada pintu masuk atau titik drop-off.</p>
      ) : null}
      {rows.map((row, index) => (
        <EntranceRow
          key={row.key}
          row={row}
          index={index}
          errors={problems.filter((p) => p.index === index).map((p) => p.problem)}
          disabled={!canEdit}
          onChange={(patch) => update(row.key, patch)}
          onRemove={() => {
            setRows((current) => current.filter((r) => r.key !== row.key));
            setProblems([]);
          }}
        />
      ))}
      {save.error ? <FormNotice tone="error">{save.error.message}</FormNotice> : null}
      {canEdit ? (
        <div className="flex flex-wrap gap-3">
          <Button
            type="button"
            disabled={rows.length >= VENUE_ENTRANCES_MAX}
            onClick={() =>
              setRows((current) => [
                ...current,
                { key: crypto.randomUUID(), kind: 'entrance', name: '', coordinates: '' },
              ])
            }
          >
            <PlusIcon aria-hidden="true" className="size-4" />
            Tambah titik
          </Button>
          <Button type="submit" variant="primary" disabled={save.isPending}>
            {save.isPending ? 'Menyimpan…' : 'Simpan pintu masuk'}
          </Button>
        </div>
      ) : null}
    </form>
  );
}

export function EntrancesPanel({ venueId }: { venueId: VenueId }) {
  const settings = useDisplaySettings(venueId);
  if (settings.isPending) return <Skeleton className="h-96 w-full" />;
  if (settings.error) return <p className="text-danger">{settings.error.message}</p>;
  return <EntrancesForm key={venueId} venueId={venueId} entrances={settings.data.entrances} />;
}
