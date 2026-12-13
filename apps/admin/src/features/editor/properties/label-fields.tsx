import type { FloorFeature } from '@indoor/data';
import {
  LABEL_ZOOM_MAX,
  LABEL_ZOOM_MIN,
  type LabelPlacement,
  type LabelPriorityLevel,
  type LabelSettings,
  labelSettings,
  labelSettingsProblem,
} from '@indoor/domain';
import { Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@indoor/ui';
import { useState } from 'react';
import type { EditorSession } from '../use-editor-session';

// Radix Select tidak menerima nilai kosong; "bawaan" ditulis sebagai kata sendiri.
const DEFAULT = 'default';

const PLACEMENTS: { value: LabelPlacement | typeof DEFAULT; label: string }[] = [
  { value: DEFAULT, label: 'Otomatis' },
  { value: 'center', label: 'Tengah' },
  { value: 'above', label: 'Atas' },
  { value: 'below', label: 'Bawah' },
  { value: 'left', label: 'Kiri' },
  { value: 'right', label: 'Kanan' },
];

const PRIORITIES: { value: LabelPriorityLevel | typeof DEFAULT; label: string }[] = [
  { value: DEFAULT, label: 'Normal' },
  { value: 'high', label: 'Tinggi: tetap tampil saat bertabrakan' },
  { value: 'low', label: 'Rendah: mengalah pada label lain' },
];

const ZOOMS = Array.from({ length: LABEL_ZOOM_MAX - LABEL_ZOOM_MIN + 1 }, (_, i) =>
  String(LABEL_ZOOM_MIN + i),
);

function Choice({
  id,
  label,
  value,
  options,
  disabled,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid min-w-0 gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} disabled={disabled} onValueChange={onChange}>
        <SelectTrigger id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/** Letak, prioritas, dan rentang zoom label unit (nama lokasi) atau fasilitas (ikon). */
export function LabelFields({
  feature,
  session,
  canEdit,
}: {
  feature: FloorFeature;
  session: EditorSession;
  canEdit: boolean;
}) {
  const p = feature.properties;
  const current = p.label ?? {};
  const [problem, setProblem] = useState<string | null>(null);

  function change(patch: Partial<Record<keyof LabelSettings, string>>) {
    const next: Record<string, unknown> = { ...current };
    for (const [key, value] of Object.entries(patch)) {
      if (value === DEFAULT) delete next[key];
      else next[key] = key.endsWith('Zoom') ? Number(value) : value;
    }
    const settings = labelSettings(next) ?? {};
    // Rentang terbalik dibuang diam-diam oleh `labelSettings`; di sini pengguna diberi tahu.
    if (labelSettingsProblem(next as LabelSettings)) {
      setProblem('Zoom awal harus lebih kecil dari zoom akhir.');
      return;
    }
    setProblem(null);
    session.update(p.id, { label: Object.keys(settings).length ? settings : undefined });
  }

  const zoomOptions = (none: string) => [
    { value: DEFAULT, label: none },
    ...ZOOMS.map((z) => ({ value: z, label: `Zoom ${z}` })),
  ];
  return (
    <fieldset className="grid gap-3">
      <legend className="mb-1 font-bold">Label di peta</legend>
      {p.kind === 'unit' ? (
        <Choice
          id="label-placement"
          label="Posisi nama"
          value={current.placement ?? DEFAULT}
          options={PLACEMENTS}
          disabled={!canEdit}
          onChange={(placement) => change({ placement })}
        />
      ) : null}
      <Choice
        id="label-priority"
        label="Prioritas"
        value={current.priority ?? DEFAULT}
        options={PRIORITIES}
        disabled={!canEdit}
        onChange={(priority) => change({ priority })}
      />
      <div className="grid grid-cols-2 gap-2">
        <Choice
          id="label-min-zoom"
          label="Tampil mulai"
          value={current.minZoom !== undefined ? String(current.minZoom) : DEFAULT}
          options={zoomOptions('Semua zoom')}
          disabled={!canEdit}
          onChange={(minZoom) => change({ minZoom })}
        />
        <Choice
          id="label-max-zoom"
          label="Hilang mulai"
          value={current.maxZoom !== undefined ? String(current.maxZoom) : DEFAULT}
          options={zoomOptions('Tidak pernah')}
          disabled={!canEdit}
          onChange={(maxZoom) => change({ maxZoom })}
        />
      </div>
      {problem ? (
        <p role="alert" className="text-danger text-sm">
          {problem}
        </p>
      ) : (
        <p className="text-ink-muted text-sm">Zoom lebih besar berarti peta lebih dekat.</p>
      )}
    </fieldset>
  );
}
