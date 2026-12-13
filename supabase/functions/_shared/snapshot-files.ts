// Penulisan berkas snapshot di bucket untuk Visitor, dipakai publish dan license-service.
import {
  type RestrictedGraph,
  restrictedGraphPath,
} from '../../../packages/domain/src/restricted-graph.ts';
import type { Snapshot } from '../../../packages/domain/src/snapshot.ts';
import { splitSnapshot } from '../../../packages/domain/src/snapshot-split.ts';
import { serviceHeaders, url } from './auth.ts';

// Versi bernomor tidak pernah berubah isinya; latest.json selalu diperiksa ulang ke server
// (ETag) agar kunjungan berikutnya memakai versi terbaru tanpa mengunduh ulang isi yang sama.
export const IMMUTABLE = 'public, max-age=31536000, immutable';
export const REVALIDATE = 'no-cache';
const PRIVATE_IMMUTABLE = 'private, max-age=31536000, immutable';

export const PUBLIC_BUCKET = 'snapshots';
export const PRIVATE_BUCKET = 'private-snapshots';
/** Graf jalur terbatas per kelompok akses; dibaca hanya oleh anggota kelompok (policy Storage). */
export const RESTRICTED_BUCKET = 'restricted-graphs';
export type SnapshotBucket =
  | typeof PUBLIC_BUCKET
  | typeof PRIVATE_BUCKET
  | typeof RESTRICTED_BUCKET;

export const PRIVATE_MARKER = JSON.stringify({ private: true });

const cacheFor = (bucket: SnapshotBucket, cacheControl: string) =>
  bucket !== PUBLIC_BUCKET && cacheControl === IMMUTABLE ? PRIVATE_IMMUTABLE : cacheControl;

export async function putSnapshotFile(
  path: string,
  body: string | Uint8Array<ArrayBuffer>,
  cacheControl: string,
  bucket: SnapshotBucket = PUBLIC_BUCKET,
) {
  const response = await fetch(`${url}/storage/v1/object/${bucket}/${path}`, {
    method: 'POST',
    headers: {
      ...serviceHeaders,
      'x-upsert': 'true',
      'cache-control': cacheFor(bucket, cacheControl),
      ...(typeof body === 'string' ? {} : { 'content-type': 'application/gzip' }),
    },
    body,
  });
  if (!response.ok) throw new Error(`${path} gagal disimpan: ${await response.text()}`);
}

export interface VenueStorage {
  slug: string | null;
  isPrivate: boolean;
  bucket: SnapshotBucket;
}

export async function venueStorage(venueId: string): Promise<VenueStorage> {
  const response = await fetch(
    `${url}/rest/v1/venues?select=slug,is_private&id=eq.${encodeURIComponent(venueId)}`,
    { headers: serviceHeaders },
  );
  if (!response.ok) throw new Error(`Venue gagal dibaca: ${await response.text()}`);
  const [row] = (await response.json()) as { slug: string | null; is_private: boolean }[];
  const isPrivate = row?.is_private ?? false;
  return {
    slug: row?.slug ?? null,
    isPrivate,
    bucket: isPrivate ? PRIVATE_BUCKET : PUBLIC_BUCKET,
  };
}

export function readSnapshotFile(bucket: SnapshotBucket, path: string): Promise<Response> {
  return fetch(`${url}/storage/v1/object/${bucket}/${path}`, { headers: serviceHeaders });
}

export async function readVersionFile(venueId: string, version: number): Promise<Snapshot> {
  const { bucket } = await venueStorage(venueId);
  const response = await readSnapshotFile(bucket, `${venueId}/v${version}.json`);
  if (!response.ok) throw new Error(`v${version}.json venue ${venueId} tidak terbaca.`);
  return (await response.json()) as Snapshot;
}

/** Sufiks salinan graf yang sudah dikompresi gzip; gateway on-premise menyajikannya apa adanya. */
export const GZIP_SUFFIX = '.gz';

async function gzip(text: string): Promise<Uint8Array<ArrayBuffer>> {
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/**
 * `latest.json` tanpa graf + `v{n}.graph.json`. Graf ditulis lebih dulu agar Visitor yang membaca
 * `latest.json` baru selalu menemukan berkas grafnya. Venue ber-slug juga mendapat penunjuk
 * `slugs/{slug}.json` untuk alamat `/v/<slug>`, ditulis terakhir agar selalu menunjuk venue
 * yang `latest.json`-nya sudah ada.
 */
export async function writeLatest(venueId: string, snapshot: Snapshot) {
  const { slug, isPrivate, bucket } = await venueStorage(venueId);
  const { core, graph } = splitSnapshot(snapshot);
  const graphJson = JSON.stringify(graph);
  // Graf venue besar ±6 MB: dikompresi sekali di sini, bukan oleh gateway untuk setiap pengunjung
  // baru (deploy/Caddyfile, T-607). Hanya bucket publik; venue privat dibaca lewat API Storage.
  if (!isPrivate) {
    const path = `${venueId}/${core.graphPath}${GZIP_SUFFIX}`;
    await putSnapshotFile(path, await gzip(graphJson), IMMUTABLE, bucket);
  }
  await putSnapshotFile(`${venueId}/${core.graphPath}`, graphJson, IMMUTABLE, bucket);
  await putSnapshotFile(`${venueId}/latest.json`, JSON.stringify(core), REVALIDATE, bucket);
  if (isPrivate) {
    await putSnapshotFile(`${venueId}/latest.json`, PRIVATE_MARKER, REVALIDATE, PUBLIC_BUCKET);
  }
  if (slug) await putSnapshotFile(`slugs/${slug}.json`, JSON.stringify({ venueId }), REVALIDATE);
}

export async function writeLatestMarker(venueId: string, marker: string) {
  const { isPrivate } = await venueStorage(venueId);
  await putSnapshotFile(`${venueId}/latest.json`, marker, REVALIDATE, PUBLIC_BUCKET);
  if (isPrivate) {
    await putSnapshotFile(`${venueId}/latest.json`, marker, REVALIDATE, PRIVATE_BUCKET);
  }
}

async function listVenueFiles(bucket: SnapshotBucket, venueId: string): Promise<string[]> {
  const names: string[] = [];
  for (let offset = 0; ; offset += 1000) {
    const response = await fetch(`${url}/storage/v1/object/list/${bucket}`, {
      method: 'POST',
      headers: { ...serviceHeaders, 'content-type': 'application/json' },
      body: JSON.stringify({ prefix: `${venueId}/`, limit: 1000, offset }),
    });
    if (!response.ok) throw new Error(`Daftar berkas ${bucket} gagal: ${await response.text()}`);
    const page = (await response.json()) as { name: string; id: string | null }[];
    names.push(...page.filter((f) => f.id !== null).map((f) => `${venueId}/${f.name}`));
    if (page.length < 1000) return names;
  }
}

async function removeFiles(bucket: SnapshotBucket, paths: string[]) {
  for (let i = 0; i < paths.length; i += 500) {
    const response = await fetch(`${url}/storage/v1/object/${bucket}`, {
      method: 'DELETE',
      headers: { ...serviceHeaders, 'content-type': 'application/json' },
      body: JSON.stringify({ prefixes: paths.slice(i, i + 500) }),
    });
    if (!response.ok) throw new Error(`Berkas ${bucket} gagal dihapus: ${await response.text()}`);
  }
}

const isLatest = (path: string) => path.endsWith('/latest.json');

function markerKeys(body: string | null): string[] {
  if (body === null || body.length > 200) return [];
  try {
    const value: unknown = JSON.parse(body);
    return typeof value === 'object' && value !== null ? Object.keys(value) : [];
  } catch {
    return [];
  }
}

const isServiceMarker = (body: string | null) =>
  markerKeys(body).some((key) => key === 'serviceInactive' || key === 'trialEnded');

export async function moveVenueSnapshots(venueId: string, isPrivate: boolean) {
  const from: SnapshotBucket = isPrivate ? PUBLIC_BUCKET : PRIVATE_BUCKET;
  const to: SnapshotBucket = isPrivate ? PRIVATE_BUCKET : PUBLIC_BUCKET;
  const all = await listVenueFiles(from, venueId);
  // Salinan .gz hanya turunan graf publik: tidak disalin (dibaca sebagai teks akan rusak), tetapi
  // ikut dihapus. Saat venue kembali publik, gateway memakai .json sampai publish berikutnya.
  const paths = all.filter((p) => !p.endsWith(GZIP_SUFFIX));
  const ordered = [...paths.filter((p) => !isLatest(p)), ...paths.filter(isLatest)];
  let publicLatest: string | null = null;
  for (const path of ordered) {
    const response = await readSnapshotFile(from, path);
    if (!response.ok) throw new Error(`${path} tidak terbaca: ${await response.text()}`);
    const body = await response.text();
    if (isLatest(path) && from === PUBLIC_BUCKET) publicLatest = body;
    if (isLatest(path) && markerKeys(body).includes('private')) continue;
    await putSnapshotFile(path, body, isLatest(path) ? REVALIDATE : IMMUTABLE, to);
  }
  if (isPrivate) {
    if (publicLatest !== null && !isServiceMarker(publicLatest)) {
      await putSnapshotFile(`${venueId}/latest.json`, PRIVATE_MARKER, REVALIDATE, PUBLIC_BUCKET);
    }
    await removeFiles(
      PUBLIC_BUCKET,
      all.filter((p) => !isLatest(p)),
    );
  } else {
    await removeFiles(PRIVATE_BUCKET, all);
  }
}

/** Graf terbatas versi `version`, satu berkas per kelompok akses. */
export async function writeRestrictedGraphs(
  venueId: string,
  version: number,
  groups: readonly { groupId: string; graph: RestrictedGraph }[],
) {
  for (const { groupId, graph } of groups) {
    await putSnapshotFile(
      restrictedGraphPath(venueId, version, groupId),
      JSON.stringify(graph),
      IMMUTABLE,
      RESTRICTED_BUCKET,
    );
  }
}

/** Rollback: graf terbatas versi lama ikut diterbitkan ulang sebagai versi baru. */
export async function copyRestrictedGraphs(venueId: string, from: number, to: number) {
  const prefix = `${venueId}/v${from}/`;
  const response = await fetch(`${url}/storage/v1/object/list/${RESTRICTED_BUCKET}`, {
    method: 'POST',
    headers: { ...serviceHeaders, 'content-type': 'application/json' },
    body: JSON.stringify({ prefix, limit: 1000, offset: 0 }),
  });
  if (!response.ok)
    throw new Error(`Graf terbatas v${from} gagal didaftar: ${await response.text()}`);
  const files = (await response.json()) as { name: string; id: string | null }[];
  for (const file of files.filter((f) => f.id !== null)) {
    const source = await readSnapshotFile(RESTRICTED_BUCKET, `${prefix}${file.name}`);
    if (!source.ok) throw new Error(`${prefix}${file.name} tidak terbaca: ${await source.text()}`);
    await putSnapshotFile(
      `${venueId}/v${to}/${file.name}`,
      await source.text(),
      IMMUTABLE,
      RESTRICTED_BUCKET,
    );
  }
}
