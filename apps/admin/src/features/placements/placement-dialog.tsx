import {
  PLACEMENT_KIND_LABELS,
  PLACEMENT_KINDS,
  PLACEMENT_LIMITS,
  PLACEMENT_SLOT_LABELS,
  PLACEMENT_SLOTS,
  type Placement,
  type PlacementInput,
  type PlacementKind,
  type PlacementSlot,
  type VenueId,
  validatePlacementInput,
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
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  toast,
} from '@indoor/ui';
import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { Field } from '../../app/components/field';
import { FormNotice } from '../auth/auth-layout';
import { fromVenueInput, toVenueInput } from '../closures/closure-model';
import { LocationPicker } from '../events/event-dialog';
import { useVenueLocationNames } from '../events/queries';
import { PlacementCard } from './placement-card';
import { PlacementImageField } from './placement-image-field';
import { type PlacementImage, placementImageUrl, usePlacementMutations } from './queries';

const TEXTAREA =
  'w-full rounded-sm border border-ink-muted bg-surface px-3 py-2 text-ink disabled:cursor-not-allowed disabled:opacity-50';
const DAY = 86_400_000;
const NO_LOCATION = 'none';

function emptyInput(): PlacementInput {
  const start = new Date(Math.ceil(Date.now() / DAY) * DAY);
  return {
    kind: 'ad',
    slot: 'visitor_banner',
    title: { id: '', en: '' },
    summary: { id: '', en: '' },
    imagePath: null,
    linkUrl: null,
    locationId: null,
    advertiserName: '',
    startsAt: start.toISOString(),
    endsAt: new Date(start.getTime() + 30 * DAY).toISOString(),
    priority: 0,
    featuredLocationIds: [],
  };
}

const inputOf = ({
  id: _id,
  venueId: _venue,
  status: _status,
  rejectReason: _reason,
  moderatedBy: _by,
  moderatedAt: _at,
  ...input
}: Placement): PlacementInput => input;

function PlacementForm({
  venueId,
  timezone,
  placement,
  onDone,
}: {
  venueId: VenueId;
  timezone: string;
  placement: Placement | null;
  onDone: () => void;
}) {
  const { save } = usePlacementMutations(venueId);
  const [input, setInput] = useState<PlacementInput>(() =>
    placement ? inputOf(placement) : emptyInput(),
  );
  const [starts, setStarts] = useState(() => toVenueInput(input.startsAt, timezone));
  const [ends, setEnds] = useState(() => toVenueInput(input.endsAt, timezone));
  const [image, setImage] = useState<PlacementImage>(null);
  const [preview, setPreview] = useState<'id' | 'en'>('id');
  const [submitted, setSubmitted] = useState(false);
  const locations = useVenueLocationNames(venueId).data ?? [];

  const file = image && 'file' in image ? image.file : null;
  const localUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);
  useEffect(() => () => (localUrl ? URL.revokeObjectURL(localUrl) : undefined), [localUrl]);

  const draft: PlacementInput = {
    ...input,
    startsAt: fromVenueInput(starts, timezone) ?? '',
    endsAt: fromVenueInput(ends, timezone) ?? '',
    linkUrl: input.linkUrl?.trim() ? input.linkUrl.trim() : null,
    // Lokasi unggulan hanya berarti di slot lencana; slot lain tidak menyimpannya.
    featuredLocationIds: input.slot === 'location_featured' ? input.featuredLocationIds : [],
  };
  const errors = validatePlacementInput(draft);
  const shown = submitted ? errors : {};
  const set = <K extends keyof PlacementInput>(key: K, value: PlacementInput[K]) =>
    setInput((current) => ({ ...current, [key]: value }));
  const setText = (key: 'title' | 'summary', language: 'id' | 'en', value: string) =>
    setInput((current) => ({ ...current, [key]: { ...current[key], [language]: value } }));

  function store(submit: boolean) {
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    save.mutate(
      { id: placement?.id ?? null, input: draft, image, submit },
      {
        onSuccess: () => {
          toast.success(submit ? 'Iklan diajukan untuk disetujui' : 'Iklan disimpan');
          onDone();
        },
      },
    );
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    store(true);
  }

  const imageUrl =
    localUrl ??
    (image && 'asset' in image ? placementImageUrl(image.asset.path) : null) ??
    (input.imagePath ? placementImageUrl(input.imagePath) : null);
  const locationName = locations.find((l) => l.id === input.locationId)?.name ?? null;

  return (
    <form className="grid gap-4" onSubmit={onSubmit} noValidate>
      <DialogHeader>
        <DialogTitle>{placement ? 'Ubah iklan' : 'Iklan baru'}</DialogTitle>
        <DialogDescription>
          Tampil di Visitor dengan label Iklan atau Sponsor setelah disetujui Admin dan selama
          jadwalnya berlaku, tanpa publish.
        </DialogDescription>
      </DialogHeader>
      {placement?.status === 'approved' ? (
        <FormNotice tone="info">
          Iklan ini sudah disetujui. Perubahan isi mengembalikannya ke antrean persetujuan dan
          menurunkannya dari Visitor sampai disetujui lagi.
        </FormNotice>
      ) : null}
      {placement?.status === 'rejected' && placement.rejectReason ? (
        <FormNotice tone="error">Ditolak: {placement.rejectReason}</FormNotice>
      ) : null}
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <div className="grid content-start gap-4">
          <div className="grid grid-cols-2 gap-3">
            <fieldset className="grid gap-1">
              <legend className="mb-1 font-bold text-sm">Label</legend>
              <div className="flex gap-4">
                {PLACEMENT_KINDS.map((kind) => (
                  <Label key={kind} className="flex cursor-pointer items-center gap-2 font-normal">
                    <input
                      type="radio"
                      name="placement-kind"
                      checked={input.kind === kind}
                      onChange={() => set('kind', kind as PlacementKind)}
                      className="size-4 accent-(--color-ink)"
                    />
                    {PLACEMENT_KIND_LABELS[kind]}
                  </Label>
                ))}
              </div>
            </fieldset>
            <Field id="placement-slot" label="Tempat tayang">
              <Select value={input.slot} onValueChange={(v) => set('slot', v as PlacementSlot)}>
                <SelectTrigger id="placement-slot">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PLACEMENT_SLOTS.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {PLACEMENT_SLOT_LABELS[slot]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field id="placement-title-id" label="Judul (Indonesia)" error={shown.title}>
              <Input
                id="placement-title-id"
                value={input.title.id}
                maxLength={PLACEMENT_LIMITS.title}
                aria-invalid={shown.title ? true : undefined}
                onChange={(e) => setText('title', 'id', e.target.value)}
              />
            </Field>
            <Field id="placement-title-en" label="Judul (English, opsional)">
              <Input
                id="placement-title-en"
                value={input.title.en}
                maxLength={PLACEMENT_LIMITS.title}
                onChange={(e) => setText('title', 'en', e.target.value)}
              />
            </Field>
            <Field id="placement-summary-id" label="Ringkasan (Indonesia)" error={shown.summary}>
              <textarea
                id="placement-summary-id"
                rows={2}
                maxLength={PLACEMENT_LIMITS.summary}
                value={input.summary.id}
                onChange={(e) => setText('summary', 'id', e.target.value)}
                className={TEXTAREA}
              />
            </Field>
            <Field id="placement-summary-en" label="Ringkasan (English)">
              <textarea
                id="placement-summary-en"
                rows={2}
                maxLength={PLACEMENT_LIMITS.summary}
                value={input.summary.en}
                onChange={(e) => setText('summary', 'en', e.target.value)}
                className={TEXTAREA}
              />
            </Field>
            <Field
              id="placement-advertiser"
              label="Nama pengiklan"
              hint="Pemilik iklan, misalnya nama penyewa atau merek."
              error={shown.advertiserName}
            >
              <Input
                id="placement-advertiser"
                value={input.advertiserName}
                maxLength={PLACEMENT_LIMITS.advertiser}
                aria-invalid={shown.advertiserName ? true : undefined}
                onChange={(e) => set('advertiserName', e.target.value)}
              />
            </Field>
            <Field
              id="placement-priority"
              label="Prioritas"
              hint="0–100. Lebih tinggi tampil lebih dulu; yang sama bergiliran."
              error={shown.priority}
            >
              <Input
                id="placement-priority"
                type="number"
                min={0}
                max={PLACEMENT_LIMITS.priority}
                value={input.priority}
                onChange={(e) => set('priority', Number(e.target.value))}
              />
            </Field>
            <Field id="placement-starts" label="Mulai" error={shown.startsAt}>
              <Input
                id="placement-starts"
                type="datetime-local"
                value={starts}
                onChange={(e) => setStarts(e.target.value)}
              />
            </Field>
            <Field id="placement-ends" label="Selesai" error={shown.endsAt}>
              <Input
                id="placement-ends"
                type="datetime-local"
                value={ends}
                aria-invalid={shown.endsAt ? true : undefined}
                onChange={(e) => setEnds(e.target.value)}
              />
            </Field>
          </div>
          <Field id="placement-link" label="Tautan (opsional)" error={shown.linkUrl}>
            <Input
              id="placement-link"
              type="url"
              placeholder="https://"
              value={input.linkUrl ?? ''}
              aria-invalid={shown.linkUrl ? true : undefined}
              onChange={(e) => set('linkUrl', e.target.value)}
            />
          </Field>
          <Field
            id="placement-location"
            label="Lokasi tujuan (opsional)"
            hint="Pengunjung yang mengetuk iklan dibawa ke lokasi ini."
          >
            <Select
              value={input.locationId ?? NO_LOCATION}
              onValueChange={(v) => set('locationId', v === NO_LOCATION ? null : v)}
            >
              <SelectTrigger id="placement-location">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NO_LOCATION}>Tanpa lokasi</SelectItem>
                {locations.map((l) => (
                  <SelectItem key={l.id} value={l.id}>
                    {l.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <PlacementImageField
            venueId={venueId}
            hasImage={imageUrl !== null}
            onChange={setImage}
            onClear={() => {
              setImage(null);
              set('imagePath', null);
            }}
          />
          {input.slot === 'location_featured' ? (
            <div className="grid gap-1">
              <LocationPicker
                venueId={venueId}
                label="Lokasi unggulan"
                value={input.featuredLocationIds}
                onChange={(ids) => set('featuredLocationIds', ids)}
              />
              {shown.featuredLocationIds ? (
                <p className="text-danger text-sm">{shown.featuredLocationIds}</p>
              ) : null}
            </div>
          ) : null}
        </div>
        <div className="grid content-start gap-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-sm">Pratinjau kartu</span>
            <div className="flex gap-1">
              {(['id', 'en'] as const).map((language) => (
                <Button
                  key={language}
                  type="button"
                  size="sm"
                  variant={preview === language ? 'primary' : 'ghost'}
                  aria-pressed={preview === language}
                  onClick={() => setPreview(language)}
                >
                  {language.toUpperCase()}
                </Button>
              ))}
            </div>
          </div>
          <PlacementCard
            placement={draft}
            imageUrl={imageUrl}
            locationName={locationName}
            language={preview}
          />
        </div>
      </div>
      {save.error ? <FormNotice tone="error">{save.error.message}</FormNotice> : null}
      <DialogFooter>
        <Button type="button" variant="ghost" onClick={onDone}>
          Batal
        </Button>
        <Button type="button" disabled={save.isPending} onClick={() => store(false)}>
          Simpan draf
        </Button>
        <Button type="submit" variant="primary" disabled={save.isPending}>
          {save.isPending ? 'Menyimpan…' : 'Simpan dan ajukan'}
        </Button>
      </DialogFooter>
    </form>
  );
}

export function PlacementDialog({
  venueId,
  timezone,
  open,
  placement,
  onClose,
}: {
  venueId: VenueId;
  timezone: string;
  open: boolean;
  placement: Placement | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={(next) => (next ? null : onClose())}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-5xl">
        {open ? (
          <PlacementForm
            key={placement?.id ?? 'baru'}
            venueId={venueId}
            timezone={timezone}
            placement={placement}
            onDone={onClose}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
