import { FLOOR_STACK_OPACITY_MAX, FLOOR_STACK_OPACITY_MIN } from '@indoor/domain';
import {
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@indoor/ui';
import type { DisplayFormValues } from './display-form-model';

const OPACITIES = Array.from(
  { length: Math.round((FLOOR_STACK_OPACITY_MAX - FLOOR_STACK_OPACITY_MIN) * 10) + 1 },
  (_, i) => Math.round((FLOOR_STACK_OPACITY_MIN + i / 10) * 10) / 10,
);

type StackValues = DisplayFormValues['stack'];

/** Lantai di atas lantai aktif digambar tembus pandang di mode 3D Visitor. */
export function StackFields({
  value,
  error,
  disabled,
  allow3d,
  onChange,
}: {
  value: StackValues;
  error: string | undefined;
  disabled: boolean;
  allow3d: boolean;
  onChange: (next: StackValues) => void;
}) {
  const off = disabled || !allow3d || !value.enabled;
  // Nilai tersimpan di luar langkah 10% (bawaan 25%) tetap bisa tampil sebagai pilihan.
  const opacities = [...new Set([...OPACITIES, value.opacity])].sort((a, b) => a - b);
  return (
    <fieldset className="grid gap-2" disabled={disabled || !allow3d}>
      <legend className="mb-1 font-bold">Lantai bertumpuk (3D)</legend>
      <label className="flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          checked={value.enabled}
          onChange={(e) => onChange({ ...value, enabled: e.target.checked })}
          className="size-4 accent-ink"
        />
        Tampilkan lantai di atas lantai aktif
      </label>
      <p className="text-ink-muted text-sm">
        Lantai yang sedang dibuka tetap di bawah; lantai di atasnya digambar tembus pandang sehingga
        pengunjung melihat letak lantai dalam gedung.
      </p>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-1">
          <Label htmlFor="stack-gap">Jarak antarlantai (m)</Label>
          <Input
            id="stack-gap"
            inputMode="decimal"
            className="font-mono tabular-nums"
            value={value.gapM}
            disabled={off}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'stack-gap-error' : undefined}
            onChange={(e) => onChange({ ...value, gapM: e.target.value })}
          />
        </div>
        <div className="grid gap-1">
          <Label htmlFor="stack-opacity">Kepekatan lantai lain</Label>
          <Select
            value={String(value.opacity)}
            disabled={off}
            onValueChange={(next) => onChange({ ...value, opacity: Number(next) })}
          >
            <SelectTrigger id="stack-opacity" className="font-mono">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {opacities.map((o) => (
                <SelectItem key={o} value={String(o)} className="font-mono">
                  {Math.round(o * 100)}%
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      {error ? (
        <p id="stack-gap-error" className="text-danger text-sm">
          {error}
        </p>
      ) : null}
      {allow3d ? null : (
        <p className="text-ink-muted text-sm">Lantai bertumpuk hanya tampil di mode 3D.</p>
      )}
    </fieldset>
  );
}
