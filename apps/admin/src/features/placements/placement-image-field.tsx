import {
  checkImageFile,
  type MediaAsset,
  PLACEMENT_IMAGE_MAX_BYTES,
  type VenueId,
} from '@indoor/domain';
import { Button, Input } from '@indoor/ui';
import { useState } from 'react';
import { Field } from '../../app/components/field';
import { IMAGE_MESSAGES } from '../locations/labels';
import { MediaPickerDialog } from '../media/media-picker-dialog';
import { useMediaAssets } from '../media/queries';
import type { PlacementImage } from './queries';

const IMAGE_PROBLEMS = {
  ...IMAGE_MESSAGES,
  too_large: 'Gambar iklan terlalu besar. Maksimal 2 MB.',
};

/** Gambar dari komputer atau dari pustaka media; batas iklan 2 MB, lebih kecil dari pustaka. */
export function PlacementImageField({
  venueId,
  hasImage,
  onChange,
  onClear,
}: {
  venueId: VenueId;
  hasImage: boolean;
  onChange: (image: PlacementImage) => void;
  onClear: () => void;
}) {
  const assets = useMediaAssets(venueId).data;
  const [problem, setProblem] = useState<string | null>(null);
  const [picking, setPicking] = useState(false);
  // Mengganti key mengosongkan isian berkas setelah gambar dihapus, ditolak, atau diganti.
  const [fileField, setFileField] = useState(0);

  function choose(file: { name: string; type: string; size: number }, image: PlacementImage) {
    const check = checkImageFile(file, PLACEMENT_IMAGE_MAX_BYTES);
    setProblem(check.ok ? null : IMAGE_PROBLEMS[check.problem]);
    if (check.ok) onChange(image);
  }

  function chooseAsset(asset: MediaAsset | undefined) {
    if (!asset) return;
    setFileField((n) => n + 1);
    choose({ name: asset.path, type: asset.mimeType, size: asset.sizeBytes }, { asset });
  }

  return (
    <Field
      id="placement-image"
      label="Gambar (opsional)"
      hint="PNG, JPG, atau WebP, maksimal 2 MB. Rasio 16:9 paling pas."
      error={problem ?? undefined}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Input
          key={fileField}
          id="placement-image"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="max-w-xs"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) choose(file, { file });
          }}
        />
        <Button type="button" size="sm" onClick={() => setPicking(true)}>
          Pilih dari pustaka media
        </Button>
        {hasImage || problem ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setProblem(null);
              setFileField((n) => n + 1);
              onClear();
            }}
          >
            Hapus gambar
          </Button>
        ) : null}
      </div>
      {picking ? (
        <MediaPickerDialog
          venueId={venueId}
          title="Pilih gambar iklan"
          description="Gambar disalin ke iklan saat disimpan, maksimal 2 MB. Unggah gambar baru di menu Media."
          max={1}
          exclude={[]}
          onPick={([path]) => chooseAsset(assets?.find((a) => a.path === path))}
          onClose={() => setPicking(false)}
        />
      ) : null}
    </Field>
  );
}
