import {
  type LocalizedText,
  PLACEMENT_KIND_LABELS,
  PLACEMENT_SLOT_LABELS,
  type PlacementInput,
} from '@indoor/domain';
import { Badge } from '@indoor/ui';
import { ExternalLinkIcon, MapPinIcon } from 'lucide-react';
import { inVenueTime } from '../../app/format';

const pick = (text: LocalizedText, language: 'id' | 'en') =>
  language === 'en' && text.en.trim() ? text.en : text.id;

// Label Visitor selalu tampil; teksnya mengikuti bahasa pratinjau seperti di Visitor (T-624).
const KIND_LABEL_EN = { ad: 'Ad', sponsor: 'Sponsored' } as const;

export function placementSchedule(
  placement: Pick<PlacementInput, 'startsAt' | 'endsAt'>,
  timezone: string,
): string {
  if (!placement.startsAt || !placement.endsAt) return '';
  return `${inVenueTime(placement.startsAt, timezone)} – ${inVenueTime(placement.endsAt, timezone)}`;
}

export function PlacementCard({
  placement,
  imageUrl,
  locationName,
  language,
}: {
  placement: PlacementInput;
  imageUrl: string | null;
  locationName: string | null;
  language: 'id' | 'en';
}) {
  const title = pick(placement.title, language);
  const summary = pick(placement.summary, language);
  const label =
    language === 'en' ? KIND_LABEL_EN[placement.kind] : PLACEMENT_KIND_LABELS[placement.kind];
  return (
    <article
      aria-label="Pratinjau kartu"
      className="grid w-full min-w-0 max-w-sm overflow-hidden rounded-md border border-line bg-surface shadow-sm"
    >
      {imageUrl ? (
        <img src={imageUrl} alt="" className="aspect-video w-full object-cover" />
      ) : (
        <div className="aspect-video w-full bg-canvas" aria-hidden="true" />
      )}
      <div className="grid min-w-0 gap-2 p-4 [overflow-wrap:anywhere]">
        <Badge className="w-fit">{label}</Badge>
        <h3 className="font-bold text-lg leading-tight">{title || 'Judul iklan'}</h3>
        {summary ? <p className="text-ink-muted text-sm">{summary}</p> : null}
        <p className="text-ink-muted text-xs">
          {placement.advertiserName.trim() || 'Nama pengiklan'} ·{' '}
          {PLACEMENT_SLOT_LABELS[placement.slot]}
        </p>
        {locationName ? (
          <p className="flex items-center gap-1 text-sm">
            <MapPinIcon className="size-4 shrink-0" aria-hidden="true" />
            {locationName}
          </p>
        ) : null}
        {placement.linkUrl ? (
          <p className="flex items-center gap-1 truncate text-sm underline">
            <ExternalLinkIcon className="size-4 shrink-0" aria-hidden="true" />
            {placement.linkUrl}
          </p>
        ) : null}
      </div>
    </article>
  );
}
