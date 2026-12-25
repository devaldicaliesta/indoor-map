import { aliasKey } from '@indoor/data';
import {
  type AddAliasProblem,
  ALIAS_MAX_LENGTH,
  ALIASES_MAX,
  type AliasTarget,
  addAliasKeyword,
  type VenueId,
} from '@indoor/domain';
import {
  Button,
  DialogFooter,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  toast,
} from '@indoor/ui';
import { useQueryClient } from '@tanstack/react-query';
import { type FormEvent, useMemo, useState } from 'react';
import { data } from '../../app/data-client';
import { aliasesQuery } from '../aliases/alias-field';
import { FormNotice } from '../auth/auth-layout';
import { useFacilityTypes } from '../facilities/queries';
import { useCategories, useLocations } from '../locations/queries';

type Kind = AliasTarget['kind'];

const KIND_LABELS: Record<Kind, string> = {
  location: 'Lokasi',
  category: 'Kategori',
  facility_type: 'Jenis fasilitas',
};

const PROBLEM_MESSAGES: Record<AddAliasProblem, string> = {
  empty: 'Kata kunci kosong.',
  duplicate: 'Kata kunci ini sudah menjadi alias sasaran tersebut.',
  own_name: 'Kata kunci sama dengan nama sasaran; pencarian nama sudah menemukannya.',
  too_long: `Alias maksimal ${ALIAS_MAX_LENGTH} karakter.`,
  too_many: `Sasaran ini sudah punya ${ALIASES_MAX} alias (batas). Hapus alias lain lebih dulu di formulirnya.`,
};

/** Batas daftar sasaran yang ditampilkan; sisanya dicari lewat kotak cari. */
const VISIBLE_MAX = 50;

interface TargetOption {
  id: string;
  name: string;
}

function useTargetOptions(venueId: VenueId, kind: Kind) {
  const locations = useLocations(venueId);
  const categories = useCategories(venueId);
  const facilityTypes = useFacilityTypes(venueId);
  const query = { location: locations, category: categories, facility_type: facilityTypes }[kind];
  const options = useMemo<TargetOption[]>(
    () =>
      (query.data ?? [])
        .map((item) => ({ id: item.id as string, name: item.name }))
        .sort((a, b) => a.name.localeCompare(b.name, 'id')),
    [query.data],
  );
  return { options, isPending: query.isPending, error: query.error };
}

export function SearchGapAliasForm({
  venueId,
  keyword,
  onDone,
}: {
  venueId: VenueId;
  keyword: string;
  onDone: () => void;
}) {
  const queryClient = useQueryClient();
  const [kind, setKind] = useState<Kind>('location');
  const [filter, setFilter] = useState('');
  const [targetId, setTargetId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { options, isPending, error: loadError } = useTargetOptions(venueId, kind);
  const needle = filter.trim().toLocaleLowerCase('id');
  const matches = options.filter((o) => o.name.toLocaleLowerCase('id').includes(needle));
  const target = options.find((o) => o.id === targetId) ?? null;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!target) {
      setError(`Pilih ${KIND_LABELS[kind].toLowerCase()} sasaran lebih dulu.`);
      return;
    }
    setSaving(true);
    setError(null);
    try {
      // Alias terbaru diambil ulang karena `set` mengganti seluruh alias sasaran.
      const all = await queryClient.fetchQuery({ ...aliasesQuery(venueId), staleTime: 0 });
      const ref = { kind, id: target.id } as AliasTarget;
      const result = addAliasKeyword(all.get(aliasKey(ref)) ?? [], keyword, target.name);
      if (!result.ok) {
        setError(PROBLEM_MESSAGES[result.problem]);
        return;
      }
      await data.aliases.set(venueId, ref, result.aliases);
      await queryClient.invalidateQueries({ queryKey: aliasesQuery(venueId).queryKey });
      toast.success(`"${keyword}" menjadi alias ${target.name}`, {
        description: 'Berlaku di Visitor setelah publish.',
      });
      onDone();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Alias gagal disimpan. Coba lagi.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="grid gap-4" onSubmit={submit} noValidate>
      <div className="grid gap-1 text-sm">
        <span id="gap-alias-kind" className="font-bold">
          Jenis sasaran
        </span>
        <Select
          value={kind}
          onValueChange={(v) => {
            setKind(v as Kind);
            setTargetId(null);
          }}
        >
          <SelectTrigger className="w-56" aria-labelledby="gap-alias-kind">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(KIND_LABELS) as Kind[]).map((k) => (
              <SelectItem key={k} value={k}>
                {KIND_LABELS[k]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <fieldset className="grid gap-2">
        <legend className="mb-1 font-bold text-sm">{KIND_LABELS[kind]} sasaran</legend>
        <Input
          aria-label={`Cari ${KIND_LABELS[kind].toLowerCase()}`}
          placeholder="Cari nama"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        {loadError ? <FormNotice tone="error">{loadError.message}</FormNotice> : null}
        {isPending ? (
          <Skeleton className="h-40" />
        ) : matches.length ? (
          <ul className="max-h-60 overflow-y-auto rounded-sm border border-line">
            {matches.slice(0, VISIBLE_MAX).map((option) => (
              <li key={option.id} className="border-line border-t first:border-t-0">
                <label className="flex h-10 cursor-pointer items-center gap-2 px-3 text-sm hover:bg-canvas">
                  <input
                    type="radio"
                    name="gap-alias-target"
                    value={option.id}
                    checked={targetId === option.id}
                    onChange={() => setTargetId(option.id)}
                  />
                  <span className="min-w-0 truncate">{option.name}</span>
                </label>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-muted text-sm">
            {options.length
              ? 'Tidak ada yang cocok. Ubah kata pencarian.'
              : `Belum ada ${KIND_LABELS[kind].toLowerCase()}. Pilih jenis sasaran lain.`}
          </p>
        )}
        {matches.length > VISIBLE_MAX ? (
          <p className="text-ink-muted text-sm">
            Menampilkan {VISIBLE_MAX} dari {matches.length}. Persempit dengan kotak cari.
          </p>
        ) : null}
      </fieldset>
      <p className="text-ink-muted text-sm">Alias berlaku di Visitor setelah publish.</p>
      {error ? <FormNotice tone="error">{error}</FormNotice> : null}
      <DialogFooter>
        <Button type="button" onClick={onDone} disabled={saving}>
          Kembali
        </Button>
        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? 'Menyimpan…' : 'Tambahkan alias'}
        </Button>
      </DialogFooter>
    </form>
  );
}
