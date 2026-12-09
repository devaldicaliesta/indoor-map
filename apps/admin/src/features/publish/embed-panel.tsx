import {
  EMBED_MAP_SIZE,
  EMBED_MINIMAP_SIZE,
  iframeCode,
  LocationIdSchema,
  minimapUrl,
  normalizeSearchText,
  type VenueId,
  venueLinkUrl,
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
  toast,
} from '@indoor/ui';
import { useState } from 'react';
import { FormNotice } from '../auth/auth-layout';
import { useVenueLocationNames } from '../events/queries';

const TEXTAREA =
  'w-full resize-none rounded-sm border border-ink-muted bg-surface px-3 py-2 font-mono text-ink text-xs';

async function copyText(text: string, what: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${what} disalin`);
  } catch {
    toast.error(`${what} tidak bisa disalin. Pilih teksnya lalu salin manual.`);
  }
}

function CopyField({
  id,
  label,
  value,
  rows,
}: {
  id: string;
  label: string;
  value: string;
  rows?: number;
}) {
  return (
    <div className="grid gap-1">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-start gap-2">
        {rows ? (
          <textarea
            id={id}
            readOnly
            rows={rows}
            value={value}
            className={TEXTAREA}
            onFocus={(e) => e.currentTarget.select()}
          />
        ) : (
          <Input id={id} readOnly value={value} onFocus={(e) => e.currentTarget.select()} />
        )}
        <Button onClick={() => void copyText(value, label)}>Salin</Button>
      </div>
    </div>
  );
}

const MAX_OPTIONS = 100;

function MinimapSection({
  venueId,
  venueName,
  visitorUrl,
}: {
  venueId: VenueId;
  venueName: string;
  visitorUrl: string;
}) {
  const locations = useVenueLocationNames(venueId);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string>('');
  const needle = normalizeSearchText(query);
  const options = (locations.data ?? [])
    .filter(
      (l) =>
        l.id === selected ||
        !needle ||
        normalizeSearchText(`${l.name} ${l.code ?? ''}`).includes(needle),
    )
    .slice(0, MAX_OPTIONS);
  const location = (locations.data ?? []).find((l) => l.id === selected) ?? null;
  const parsed = LocationIdSchema.safeParse(selected);
  const src = parsed.success ? minimapUrl(visitorUrl, venueId, parsed.data) : null;

  return (
    <div className="grid gap-3">
      <h3 className="font-bold">Minimap lokasi</h3>
      <p className="text-ink-muted text-sm">
        Gambar peta yang diperbesar pada satu lokasi, untuk halaman website seperti profil poli atau
        toko. Mengklik minimap membuka lokasi itu di Visitor. Lokasi harus ada di versi published.
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="grid gap-1">
          <Label htmlFor="minimap-search">Cari lokasi</Label>
          <Input
            id="minimap-search"
            type="search"
            placeholder="Nama atau kode lokasi"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="grid gap-1">
          <Label htmlFor="minimap-location">Lokasi</Label>
          <Select value={selected} onValueChange={setSelected}>
            <SelectTrigger id="minimap-location">
              <SelectValue placeholder={locations.isPending ? 'Memuat…' : 'Pilih lokasi'} />
            </SelectTrigger>
            <SelectContent className="max-h-80">
              {options.map((l) => (
                <SelectItem key={l.id} value={l.id}>
                  {l.code ? `${l.name} · ${l.code}` : l.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      {src && location ? (
        <>
          <CopyField
            id="minimap-code"
            label="Kode embed minimap"
            rows={4}
            value={iframeCode(
              src,
              `Lokasi ${location.name} di peta ${venueName}`,
              EMBED_MINIMAP_SIZE,
            )}
          />
          <iframe
            src={src}
            title={`Pratinjau minimap ${location.name}`}
            width={EMBED_MINIMAP_SIZE.width}
            height={EMBED_MINIMAP_SIZE.height}
            className="max-w-full rounded-sm border border-line"
          />
        </>
      ) : null}
    </div>
  );
}

export function EmbedPanel({
  venueId,
  venueName,
  visitorUrl,
  isPrivate,
}: {
  venueId: VenueId;
  venueName: string;
  visitorUrl: string | null;
  isPrivate: boolean;
}) {
  return (
    <section
      data-tour="publish-embed"
      aria-labelledby="embed-title"
      className="grid max-w-3xl gap-4 rounded-md border border-line bg-surface p-(--panel-padding)"
    >
      <h2 id="embed-title" className="font-bold">
        Bagikan dan embed
      </h2>
      {isPrivate ? (
        <FormNotice tone="info">
          Peta privat: tautan meminta pengunjung masuk lebih dulu. Embed di website lain dan minimap
          tidak bisa menampilkan peta privat.
        </FormNotice>
      ) : null}
      {visitorUrl ? (
        <>
          <CopyField
            id="embed-link"
            label="Tautan langsung"
            value={venueLinkUrl(visitorUrl, venueId)}
          />
          <CopyField
            id="embed-code"
            label="Kode embed peta"
            rows={4}
            value={iframeCode(
              venueLinkUrl(visitorUrl, venueId),
              `Peta ${venueName}`,
              EMBED_MAP_SIZE,
            )}
          />
          <MinimapSection venueId={venueId} venueName={venueName} visitorUrl={visitorUrl} />
        </>
      ) : (
        <FormNotice tone="info">
          Isi URL publik Visitor di Pengaturan Sistem agar tautan dan kode embed bisa dibuat.
        </FormNotice>
      )}
    </section>
  );
}
