import { z } from 'zod';
import type { LocalizedText } from './event';

export const PLACEMENT_KINDS = ['ad', 'sponsor'] as const;
export type PlacementKind = (typeof PLACEMENT_KINDS)[number];

export const PLACEMENT_SLOTS = [
  'visitor_banner',
  'search_featured',
  'location_featured',
  'infopoint_idle',
] as const;
export type PlacementSlot = (typeof PLACEMENT_SLOTS)[number];

export const PLACEMENT_STATUSES = [
  'draft',
  'pending_review',
  'approved',
  'rejected',
  'ended',
] as const;
export type PlacementStatus = (typeof PLACEMENT_STATUSES)[number];

export const PLACEMENT_KIND_LABELS: Record<PlacementKind, string> = {
  ad: 'Iklan',
  sponsor: 'Sponsor',
};

export const PLACEMENT_SLOT_LABELS: Record<PlacementSlot, string> = {
  visitor_banner: 'Banner Visitor',
  search_featured: 'Sponsor di atas hasil pencarian',
  location_featured: 'Lencana lokasi unggulan',
  infopoint_idle: 'Slide idle Info Point',
};

export const PLACEMENT_STATUS_LABELS: Record<PlacementStatus, string> = {
  draft: 'Draf',
  pending_review: 'Menunggu persetujuan',
  approved: 'Disetujui',
  rejected: 'Ditolak',
  ended: 'Berakhir',
};

/** Sama dengan constraint tabel `placements` (migrasi 0097). */
export const PLACEMENT_LIMITS = {
  title: 120,
  summary: 280,
  advertiser: 120,
  link: 500,
  rejectReason: 500,
  priority: 100,
} as const;

export const PLACEMENT_IMAGE_MAX_BYTES = 2 * 1024 * 1024;

export interface Placement {
  id: string;
  venueId: string;
  kind: PlacementKind;
  slot: PlacementSlot;
  status: PlacementStatus;
  title: LocalizedText;
  summary: LocalizedText;
  imagePath: string | null;
  linkUrl: string | null;
  locationId: string | null;
  advertiserName: string;
  startsAt: string;
  endsAt: string;
  priority: number;
  rejectReason: string | null;
  moderatedBy: string | null;
  moderatedAt: string | null;
  featuredLocationIds: string[];
}

/** Isi yang ditulis Editor; status diubah lewat `submit` dan `moderate`, bukan lewat isian. */
export type PlacementInput = Pick<
  Placement,
  | 'kind'
  | 'slot'
  | 'title'
  | 'summary'
  | 'imagePath'
  | 'linkUrl'
  | 'locationId'
  | 'advertiserName'
  | 'startsAt'
  | 'endsAt'
  | 'priority'
  | 'featuredLocationIds'
>;

const localized = (max: number) => z.object({ id: z.string().max(max), en: z.string().max(max) });

const instant = z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
  message: 'Waktu tidak valid.',
});

export const PlacementInputSchema = z
  .object({
    kind: z.enum(PLACEMENT_KINDS),
    slot: z.enum(PLACEMENT_SLOTS),
    title: localized(PLACEMENT_LIMITS.title).refine((t) => t.id.trim().length > 0, {
      message: 'Judul (Indonesia) wajib diisi.',
    }),
    summary: localized(PLACEMENT_LIMITS.summary),
    imagePath: z.string().nullable(),
    linkUrl: z
      .string()
      .max(PLACEMENT_LIMITS.link)
      .regex(/^https:\/\/\S+$/, 'Tautan harus diawali https://.')
      .nullable(),
    locationId: z.string().nullable(),
    advertiserName: z
      .string()
      .trim()
      .min(1, 'Nama pengiklan wajib diisi.')
      .max(PLACEMENT_LIMITS.advertiser),
    startsAt: instant,
    endsAt: instant,
    priority: z.number().int().min(0).max(PLACEMENT_LIMITS.priority),
    featuredLocationIds: z.array(z.string()),
  })
  .superRefine((input, ctx) => {
    if (input.slot === 'location_featured' && input.featuredLocationIds.length === 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['featuredLocationIds'],
        message: 'Pilih minimal satu lokasi unggulan.',
      });
    }
    const starts = Date.parse(input.startsAt);
    const ends = Date.parse(input.endsAt);
    if (Number.isNaN(starts) || Number.isNaN(ends)) return;
    if (ends <= starts) {
      ctx.addIssue({
        code: 'custom',
        path: ['endsAt'],
        message: 'Waktu selesai harus setelah waktu mulai.',
      });
      return;
    }
    const limit = new Date(starts);
    limit.setUTCFullYear(limit.getUTCFullYear() + 1);
    if (ends > limit.getTime()) {
      ctx.addIssue({
        code: 'custom',
        path: ['endsAt'],
        message: 'Durasi tayang paling lama 1 tahun.',
      });
    }
  });

export type PlacementInputErrors = Partial<Record<keyof PlacementInput, string>>;

/** Pesan per isian; kosong bila valid. Tautan kosong dianggap tidak ada. */
export function validatePlacementInput(input: PlacementInput): PlacementInputErrors {
  const result = PlacementInputSchema.safeParse({ ...input, linkUrl: input.linkUrl || null });
  const errors: PlacementInputErrors = {};
  if (result.success) return errors;
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof PlacementInput;
    errors[field] ??= issue.message;
  }
  return errors;
}

export function validateRejectReason(reason: string): string | null {
  const trimmed = reason.trim();
  if (!trimmed) return 'Alasan penolakan wajib diisi.';
  if (trimmed.length > PLACEMENT_LIMITS.rejectReason) {
    return `Alasan penolakan paling banyak ${PLACEMENT_LIMITS.rejectReason} karakter.`;
  }
  return null;
}

/** Sama dengan RLS anon: disetujui dan `now` di dalam [mulai, selesai). */
export function isPlacementLive(
  placement: Pick<Placement, 'status' | 'startsAt' | 'endsAt'>,
  now: Date,
): boolean {
  const time = now.getTime();
  return (
    placement.status === 'approved' &&
    Date.parse(placement.startsAt) <= time &&
    time < Date.parse(placement.endsAt)
  );
}

/**
 * Iklan yang tayang di satu slot, berurutan: prioritas tertinggi dulu; di antara prioritas yang
 * sama, urutan digeser `turn` (mis. hitungan tayang di sesi) sehingga semua mendapat giliran yang
 * sama. Dasar urutan id agar hasilnya tetap untuk masukan yang sama.
 */
export function pickPlacements<
  T extends Pick<Placement, 'id' | 'slot' | 'status' | 'startsAt' | 'endsAt' | 'priority'>,
>(placements: readonly T[], slot: PlacementSlot, now: Date, turn = 0): T[] {
  const live = placements
    .filter((p) => p.slot === slot && isPlacementLive(p, now))
    .sort((a, b) => b.priority - a.priority || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const result: T[] = [];
  for (let start = 0; start < live.length; ) {
    let end = start;
    while (end < live.length && live[end]?.priority === live[start]?.priority) end++;
    const group = live.slice(start, end);
    const shift = ((Math.trunc(turn) % group.length) + group.length) % group.length;
    result.push(...group.slice(shift), ...group.slice(0, shift));
    start = end;
  }
  return result;
}

/**
 * Lokasi unggulan yang sedang tayang beserta jenis labelnya (Iklan/Sponsor). Lokasi yang ada di
 * beberapa penempatan memakai label penempatan yang menang menurut `pickPlacements`.
 */
/** Iklan pemilik tiap lokasi unggulan; bila dua iklan mengunggulkan lokasi yang sama, yang terpilih lebih dulu. */
function featuredOwners(placements: readonly Placement[], now: Date): Map<string, Placement> {
  const owners = new Map<string, Placement>();
  for (const placement of pickPlacements(placements, 'location_featured', now)) {
    for (const id of placement.featuredLocationIds) {
      if (!owners.has(id)) owners.set(id, placement);
    }
  }
  return owners;
}

export function featuredLocationKinds(
  placements: readonly Placement[],
  now: Date,
): Map<string, PlacementKind> {
  return new Map([...featuredOwners(placements, now)].map(([id, p]) => [id, p.kind]));
}

/** Yang tayang di Visitor saat ini: satu banner, satu sponsor pencarian, dan lokasi unggulan. */
export interface LivePlacements {
  banner: Placement | null;
  searchFeatured: Placement | null;
  featuredLocations: ReadonlyMap<string, PlacementKind>;
  /** Id iklan per lokasi unggulan, untuk laporan tayang dan klik. */
  featuredPlacementIds: ReadonlyMap<string, string>;
}

export function livePlacements(
  placements: readonly Placement[],
  now: Date,
  turn = 0,
): LivePlacements {
  const owners = featuredOwners(placements, now);
  return {
    banner: pickPlacements(placements, 'visitor_banner', now, turn)[0] ?? null,
    searchFeatured: pickPlacements(placements, 'search_featured', now, turn)[0] ?? null,
    featuredLocations: new Map([...owners].map(([id, p]) => [id, p.kind])),
    featuredPlacementIds: new Map([...owners].map(([id, p]) => [id, p.id])),
  };
}

/**
 * Urutan slide idle Info Point: event dan iklan bergantian (event dulu) agar playlist venue tidak
 * tertutup iklan; sisa yang lebih banyak menyusul di belakang.
 */
export function idleSlideOrder<E, A>(events: readonly E[], ads: readonly A[]): (E | A)[] {
  const slides: (E | A)[] = [];
  for (let i = 0; i < Math.max(events.length, ads.length); i++) {
    if (i < events.length) slides.push(events[i] as E);
    if (i < ads.length) slides.push(ads[i] as A);
  }
  return slides;
}

/** Baris `placement_facts`: dijumlahkan atas rentang tanggal dan disaring ambang anonimitas. */
export interface PlacementFact {
  metric: string;
  placementId: string;
  count: number;
}

export interface PlacementCount {
  /** `null` = di bawah ambang anonimitas; server tidak membedakannya dari nol. */
  views: number | null;
  clicks: number | null;
}

export function placementCounts(facts: readonly PlacementFact[]): (id: string) => PlacementCount {
  const counts = new Map(facts.map((f) => [`${f.metric}:${f.placementId}`, f.count]));
  return (id) => ({
    views: counts.get(`placement_view:${id}`) ?? null,
    clicks: counts.get(`placement_click:${id}`) ?? null,
  });
}
