import {
  type BuildingId,
  checkFloorDuplicateInput,
  duplicateUnitCode,
  type Floor,
  type FloorDuplicateProblem,
  suggestCodeFind,
} from '@indoor/domain';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  toast,
} from '@indoor/ui';
import { type FormEvent, useState } from 'react';
import { Field } from '../../../app/components/field';
import { FormNotice } from '../../auth/auth-layout';
import { QuotaNotice, useQuotaBlock } from '../../license/quota-notice';
import { useDuplicateFloor, useFloorUnitCodes } from './queries';

const MESSAGES: Record<FloorDuplicateProblem, string> = {
  name_required: 'Isi nama tampilan, misalnya L1.',
  level_integer: 'Level bilangan bulat antara −200 dan 200.',
  code_find_required: 'Isi bagian kode unit yang diganti, misalnya GF.',
  code_find_missing: 'Bagian ini tidak ada di kode unit mana pun di lantai asal.',
  code_duplicate:
    'Kode unit hasil penggantian bentrok dengan kode yang sudah ada atau kosong. Ubah penggantinya.',
};

const FIELD_OF: Record<FloorDuplicateProblem, 'name' | 'level' | 'codeFind' | 'codeReplace'> = {
  name_required: 'name',
  level_integer: 'level',
  code_find_required: 'codeFind',
  code_find_missing: 'codeFind',
  code_duplicate: 'codeReplace',
};

function DuplicateFloorForm({
  buildingId,
  floor,
  unitCodes,
  suggestedLevel,
  onClose,
}: {
  buildingId: BuildingId;
  floor: Floor;
  unitCodes: readonly string[];
  suggestedLevel: number;
  onClose: () => void;
}) {
  const duplicate = useDuplicateFloor();
  const floorQuota = useQuotaBlock('floors');
  const [name, setName] = useState('');
  const [level, setLevel] = useState(String(suggestedLevel));
  const [codeFind, setCodeFind] = useState(() => suggestCodeFind(floor.name, unitCodes));
  const [codeReplace, setCodeReplace] = useState('');
  const [problems, setProblems] = useState<Partial<Record<string, string>>>({});
  const sample = unitCodes[0];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = { name: name.trim(), level: Number(level), codeFind, codeReplace };
    const found: Partial<Record<string, string>> = {};
    for (const problem of checkFloorDuplicateInput(input, unitCodes)) {
      found[FIELD_OF[problem]] = MESSAGES[problem];
    }
    setProblems(found);
    if (Object.keys(found).length > 0) return;
    duplicate.mutate(
      { buildingId, id: floor.id, input },
      {
        onSuccess: (copy) => {
          toast.success(`Lantai ${copy.name} dibuat dari ${floor.name}`, {
            description: `${copy.featureCount} fitur peta disalin. Pasang konektor antar-lantai di editor peta.`,
          });
          onClose();
        },
      },
    );
  }

  const describedBy = (id: string, field: string) =>
    problems[field] ? `${id}-error` : `${id}-hint`;

  return (
    <form className="grid gap-4" onSubmit={submit} noValidate>
      <div className="grid grid-cols-2 gap-3">
        <Field id="dup-name" label="Nama tampilan lantai baru" error={problems.name}>
          <Input
            id="dup-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="font-mono"
            placeholder="L1"
            aria-invalid={problems.name ? true : undefined}
            aria-describedby={problems.name ? 'dup-name-error' : undefined}
          />
        </Field>
        <Field id="dup-level" label="Level" error={problems.level}>
          <Input
            id="dup-level"
            type="number"
            step={1}
            value={level}
            onChange={(event) => setLevel(event.target.value)}
            className="font-mono"
            aria-invalid={problems.level ? true : undefined}
            aria-describedby={problems.level ? 'dup-level-error' : undefined}
          />
        </Field>
      </div>
      {sample ? (
        <fieldset className="grid gap-3 rounded-lg border border-line p-4">
          <legend className="px-1 font-bold">Kode unit ({unitCodes.length})</legend>
          <div className="grid grid-cols-2 gap-3">
            <Field
              id="dup-find"
              label="Bagian yang diganti"
              hint="Tanda lantai di kode unit, mis. GF."
              error={problems.codeFind}
            >
              <Input
                id="dup-find"
                value={codeFind}
                onChange={(event) => setCodeFind(event.target.value)}
                className="font-mono"
                aria-invalid={problems.codeFind ? true : undefined}
                aria-describedby={describedBy('dup-find', 'codeFind')}
              />
            </Field>
            <Field
              id="dup-replace"
              label="Diganti dengan"
              hint="Mis. L1."
              error={problems.codeReplace}
            >
              <Input
                id="dup-replace"
                value={codeReplace}
                onChange={(event) => setCodeReplace(event.target.value)}
                className="font-mono"
                aria-invalid={problems.codeReplace ? true : undefined}
                aria-describedby={describedBy('dup-replace', 'codeReplace')}
              />
            </Field>
          </div>
          <p className="text-ink-muted text-sm" aria-live="polite">
            Contoh: <span className="font-mono text-ink">{sample}</span> →{' '}
            <span className="font-mono text-ink">
              {duplicateUnitCode(sample, codeFind, codeReplace)}
            </span>
          </p>
        </fieldset>
      ) : null}
      {duplicate.error ? <FormNotice tone="error">{duplicate.error.message}</FormNotice> : null}
      <DialogFooter>
        <QuotaNotice message={floorQuota} />
        <Button type="button" onClick={onClose}>
          Batal
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={duplicate.isPending || floorQuota !== null}
        >
          {duplicate.isPending ? 'Menduplikasi…' : 'Duplikasi lantai'}
        </Button>
      </DialogFooter>
    </form>
  );
}

/**
 * Lantai baru di gedung yang sama berisi salinan unit, dinding, fasilitas, dan jalur lantai
 * asal. Konektor, titik asal, Info Point, denah, dan tautan lokasi tidak ikut disalin.
 */
export function DuplicateFloorDialog({
  buildingId,
  floor,
  suggestedLevel,
  onClose,
}: {
  buildingId: BuildingId;
  floor: Floor;
  suggestedLevel: number;
  onClose: () => void;
}) {
  const unitCodes = useFloorUnitCodes(floor.id);
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Duplikasi lantai {floor.name}</DialogTitle>
          <DialogDescription>
            {floor.featureCount} fitur peta (unit, dinding, fasilitas, jalur) disalin ke lantai baru
            di gedung yang sama. Konektor antar-lantai, titik asal, Info Point, denah, dan tautan
            lokasi tidak ikut disalin.
          </DialogDescription>
        </DialogHeader>
        {unitCodes.data ? (
          <DuplicateFloorForm
            buildingId={buildingId}
            floor={floor}
            unitCodes={unitCodes.data}
            suggestedLevel={suggestedLevel}
            onClose={onClose}
          />
        ) : unitCodes.error ? (
          <FormNotice tone="error">
            Kode unit lantai asal gagal dimuat: {unitCodes.error.message}{' '}
            <Button size="sm" onClick={() => void unitCodes.refetch()}>
              Coba lagi
            </Button>
          </FormNotice>
        ) : (
          <p className="text-ink-muted" role="status">
            Memuat kode unit lantai asal…
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
