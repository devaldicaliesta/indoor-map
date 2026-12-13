import type { FloorFeature } from '@indoor/data';
import type { EditorSession } from '../use-editor-session';

/** Tanda landmark: fitur bernama disebut di instruksi rute saat belokan ada di dekatnya. */
export function LandmarkField({
  feature,
  session,
  canEdit,
}: {
  feature: FloorFeature;
  session: EditorSession;
  canEdit: boolean;
}) {
  const p = feature.properties;
  const name = p.name?.trim();
  return (
    <label className="flex cursor-pointer items-start gap-2">
      <input
        type="checkbox"
        className="mt-0.5 size-4 accent-ink"
        checked={p.landmark === true}
        disabled={!canEdit}
        onChange={(e) => session.update(p.id, { landmark: e.target.checked || undefined })}
      />
      <span>
        <span className="font-bold">Landmark</span>
        <span className="block text-ink-muted text-sm">
          {name
            ? `Disebut di instruksi rute, misalnya "Belok kiri setelah ${name}".`
            : 'Beri nama fitur agar disebut di instruksi rute.'}
        </span>
      </span>
    </label>
  );
}
