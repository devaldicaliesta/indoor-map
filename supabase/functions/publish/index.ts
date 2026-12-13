// Edge Function publish: Admin/Super Admin menerbitkan draft venue sebagai snapshot JSON di
// bucket `snapshots` setelah lolos validasi, dengan catatan rilis opsional. Mode lain:
// `validate` (temuan saja), `diff` (ringkasan perubahan terhadap versi aktif), `preview`
// (snapshot draft di memori, tidak pernah ditulis ke Storage), dan `rollback` (isi versi lama
// diterbitkan ulang sebagai versi baru). Mode `scheduled` hanya untuk pg_cron (rahasia Vault):
// menjalankan publish terjadwal yang jatuh tempo atas nama penjadwalnya.
import { diffSnapshot } from '../../../packages/domain/src/diff.ts';
import { applyEntitlements } from '../../../packages/domain/src/entitlements.ts';
import { splitRestricted } from '../../../packages/domain/src/restricted-graph.ts';
import type { Snapshot } from '../../../packages/domain/src/snapshot.ts';
import { buildSnapshot } from '../../../packages/domain/src/snapshot-builder.ts';
import {
  hasBlockingFindings,
  type PublishFinding,
  validateVenue,
  venueToday,
} from '../../../packages/domain/src/validation/publish.ts';
import { CORS_HEADERS, fail, reply, serviceHeaders, url } from '../_shared/auth.ts';
import {
  copyRestrictedGraphs,
  IMMUTABLE,
  moveVenueSnapshots,
  putSnapshotFile,
  readVersionFile,
  venueStorage,
  writeLatest,
  writeRestrictedGraphs,
} from '../_shared/snapshot-files.ts';
import { type CallerRest, callerRest, PublishError, serviceRest } from './rest.ts';
import { readFloorPlans, readSource } from './source.ts';

/** Fitur di lisensi berlaku; tanpa lisensi tidak ada fitur berbayar. */
async function licenseFeatures(): Promise<string[]> {
  const response = await fetch(
    `${url}/rest/v1/licenses?is_current=eq.true&select=features:payload->features`,
    { headers: serviceHeaders },
  );
  if (!response.ok) throw new PublishError(502, 'unknown', 'Fitur lisensi tidak terbaca.');
  const [row] = (await response.json()) as { features: unknown }[];
  return Array.isArray(row?.features)
    ? row.features.filter((f): f is string => typeof f === 'string')
    : [];
}

/**
 * Snapshot publik draft (tanpa jalur terbatas) yang hanya membawa fitur dari paket lisensi.
 * Jalur terbatas tidak pernah masuk snapshot, `v{n}.json`, pratinjau, maupun ringkasan perubahan.
 */
const snapshotOf = (source: Parameters<typeof buildSnapshot>[0]) =>
  applyEntitlements(buildSnapshot(splitRestricted(source).source), source.enabledFeatures);

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface Reservation {
  publication_id: string;
  version: number;
  published_at: string;
}

async function upload(venueId: string, path: string, body: string) {
  try {
    const { bucket } = await venueStorage(venueId);
    await putSnapshotFile(path, body, IMMUTABLE, bucket);
  } catch (error) {
    throw new PublishError(502, 'unknown', `Snapshot gagal disimpan: ${(error as Error).message}`);
  }
}

/** Draft venue dan temuan validasinya. */
async function validate(rest: CallerRest, venueId: string) {
  const source = await readSource(rest, venueId, {
    version: 0,
    publishedAt: new Date().toISOString(),
    enabledFeatures: await licenseFeatures(),
  });
  const findings = validateVenue(source, {
    today: venueToday(new Date(), source.venue.timezone),
    floorPlans: await readFloorPlans(
      rest,
      source.floors.map((f) => f.id),
    ),
  });
  return { source, findings };
}

/** Snapshot versi aktif dari bucket; `null` bila venue belum pernah menerbitkan peta. */
/** Nomor versi aktif, dibaca dengan JWT pemanggil (RLS); `null` bila belum pernah publish. */
async function activeVersion(rest: CallerRest, venueId: string): Promise<number | null> {
  const [active] = await rest.select<{ version: number }>(
    'publications',
    `select=version&venue_id=eq.${venueId}&is_active=eq.true&order=version.desc`,
  );
  return active?.version ?? null;
}

/** Snapshot versi tertentu di bucket, dibaca dengan kunci layanan. */
async function readSnapshot(venueId: string, version: number): Promise<Snapshot> {
  try {
    return await readVersionFile(venueId, version);
  } catch {
    throw new PublishError(502, 'unknown', `Snapshot v${version} tidak bisa dibaca.`);
  }
}

async function activeSnapshot(rest: CallerRest, venueId: string): Promise<Snapshot | null> {
  const version = await activeVersion(rest, venueId);
  return version === null ? null : readSnapshot(venueId, version);
}

/** Perubahan draft sejak versi aktif; tidak disimpan, dihitung ulang setiap diminta. */
async function changes(rest: CallerRest, venueId: string) {
  const { source } = await validate(rest, venueId);
  return diffSnapshot(await activeSnapshot(rest, venueId), snapshotOf(source));
}

class BlockedError extends PublishError {
  constructor(readonly findings: PublishFinding[]) {
    const errors = findings.filter((f) => f.severity === 'error').length;
    super(422, 'invalid', `Publish dibatalkan: ${errors} Error validasi harus diperbaiki dulu.`);
  }
}

interface Release {
  notes: string | null;
  /** Versi lama yang diaktifkan kembali; `null` untuk publish draft. */
  sourceVersion: number | null;
}

/** Pemesanan, aktivasi, dan pembatalan nomor versi: oleh pemanggil sendiri atau oleh jadwal. */
interface Ticket {
  begin(): Promise<Reservation | undefined>;
  commit(publicationId: string): Promise<void>;
  abort(publicationId: string, error: unknown): Promise<void>;
}

/** Izin Admin/Super Admin pemanggil diperiksa `publish_begin` dan `publish_commit`. */
function callerTicket(
  rest: CallerRest,
  venueId: string,
  { notes, sourceVersion }: Release,
): Ticket {
  return {
    begin: async () =>
      (
        await rest.rpc<Reservation[]>('publish_begin', {
          p_venue_id: venueId,
          p_notes: notes,
          p_source_version: sourceVersion,
        })
      )[0],
    commit: (id) => rest.rpc('publish_commit', { p_publication_id: id }),
    abort: (id) => rest.rpc('publish_abort', { p_publication_id: id }),
  };
}

/**
 * Pesanan atas nama penjadwal (`scheduled_publish_*`, service role). Kegagalan apa pun membuat
 * jadwal gagal beserta audit dan notifikasinya di database.
 */
function scheduleTicket(service: CallerRest, scheduleId: string): Ticket {
  return {
    begin: async () =>
      (
        await service.rpc<Reservation[]>('scheduled_publish_begin', { p_schedule_id: scheduleId })
      )[0],
    async commit() {
      const ok = await service.rpc<boolean>('scheduled_publish_finish', {
        p_schedule_id: scheduleId,
      });
      if (!ok) throw new PublishError(409, 'conflict', 'Publish terjadwal gagal diaktifkan.');
    },
    abort: (_id, error) =>
      service.rpc('scheduled_publish_finish', {
        p_schedule_id: scheduleId,
        p_error: error instanceof Error ? error.message : String(error),
      }),
  };
}

/**
 * Pesan nomor versi, tulis `v{n}.json` (dan graf terbatas lewat `snapshotBody`), aktifkan, lalu
 * perbarui `latest.json`. Pemesanan lebih dulu: izin Admin/Super Admin diperiksa di sana.
 * Kegagalan sebelum aktif membatalkan pesanan, sehingga nomor versinya dipakai lagi dan versi
 * aktif tidak berubah.
 */
async function release(
  ticket: Ticket,
  venueId: string,
  snapshotBody: (version: number, publishedAt: string) => Promise<string>,
) {
  const reservation = await ticket.begin();
  if (!reservation) throw new PublishError(502, 'unknown', 'Nomor versi tidak didapat.');
  const { publication_id: id, version } = reservation;
  const publishedAt = new Date(reservation.published_at).toISOString();

  let body: string;
  try {
    body = await snapshotBody(version, publishedAt);
    await upload(venueId, `${venueId}/v${version}.json`, body);
    await ticket.commit(id);
  } catch (error) {
    await ticket.abort(id, error).catch(() => undefined);
    throw error;
  }

  try {
    await writeLatest(venueId, JSON.parse(body) as Snapshot);
  } catch {
    throw new PublishError(
      502,
      'unknown',
      `Versi ${version} sudah aktif, tetapi Visitor belum bisa memuatnya. Terbitkan ulang.`,
    );
  }
  return { version, publishedAt, sizeBytes: new TextEncoder().encode(body).length };
}

async function setPrivacy(rest: CallerRest, venueId: string, isPrivate: boolean) {
  await rest.rpc<boolean>('set_venue_privacy', { p_venue_id: venueId, p_private: isPrivate });
  try {
    await moveVenueSnapshots(venueId, isPrivate);
  } catch {
    throw new PublishError(
      502,
      'unknown',
      'Akses peta sudah diubah, tetapi berkas peta belum selesai dipindah. Simpan lagi pilihan ini.',
    );
  }
  return { isPrivate };
}

async function restricted(write: () => Promise<void>) {
  try {
    await write();
  } catch (error) {
    throw new PublishError(
      502,
      'unknown',
      `Jalur terbatas gagal disimpan: ${(error as Error).message}`,
    );
  }
}

/** Snapshot draft yang lolos validasi, dibaca dengan `rest` (pemanggil atau service role). */
function draftBody(rest: CallerRest, venueId: string) {
  return async (version: number, publishedAt: string) => {
    const { source, findings } = await validate(rest, venueId);
    if (hasBlockingFindings(findings)) throw new BlockedError(findings);
    await restricted(() => writeRestrictedGraphs(venueId, version, splitRestricted(source).groups));
    return JSON.stringify(snapshotOf({ ...source, version, publishedAt }));
  };
}

/** Draft yang lolos validasi diterbitkan sebagai versi baru. */
function publish(rest: CallerRest, venueId: string, notes: string | null) {
  return release(
    callerTicket(rest, venueId, { notes, sourceVersion: null }),
    venueId,
    draftBody(rest, venueId),
  );
}

/**
 * Jadwal yang jatuh tempo diterbitkan satu per satu. Izin penjadwal diperiksa ulang saat
 * pemesanan; draft dibaca dengan service role karena tidak ada sesi pengguna.
 */
async function runSchedules() {
  const service = serviceRest();
  const due = await service.rpc<{ id: string; venue_id: string }[]>('publish_schedules_due', {});
  const results: { scheduleId: string; version?: number; error?: string }[] = [];
  for (const { id, venue_id: venueId } of due) {
    try {
      const { version } = await release(
        scheduleTicket(service, id),
        venueId,
        draftBody(service, venueId),
      );
      results.push({ scheduleId: id, version });
    } catch (error) {
      results.push({
        scheduleId: id,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }
  return { results };
}

async function scheduleCaller(request: Request): Promise<boolean> {
  const secret = request.headers.get('x-publish-schedule-secret') ?? '';
  if (!secret) return false;
  return serviceRest()
    .rpc<boolean>('publish_schedule_authorized', { p_secret: secret })
    .then((ok) => ok === true)
    .catch(() => false);
}

/** Isi versi lama diterbitkan ulang sebagai versi baru; draft tidak disentuh. */
function rollback(rest: CallerRest, venueId: string, sourceVersion: number, notes: string | null) {
  return release(
    callerTicket(rest, venueId, { notes, sourceVersion }),
    venueId,
    async (version, publishedAt) => {
      const old = await readSnapshot(venueId, sourceVersion);
      await restricted(() => copyRestrictedGraphs(venueId, sourceVersion, version));
      return JSON.stringify(
        applyEntitlements({ ...old, version, publishedAt }, await licenseFeatures()),
      );
    },
  );
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: CORS_HEADERS });
  if (request.method !== 'POST') return fail(405, 'invalid', 'Metode tidak didukung.');

  const input = (await request.json().catch(() => null)) as {
    venueId?: unknown;
    mode?: unknown;
    notes?: unknown;
    sourceVersion?: unknown;
    isPrivate?: unknown;
  } | null;
  if (input?.mode === 'scheduled') {
    if (!(await scheduleCaller(request))) return fail(401, 'forbidden', 'Pemanggil tidak sah.');
    try {
      return reply(200, await runSchedules());
    } catch (error) {
      return fail(502, 'unknown', `Publish terjadwal gagal: ${(error as Error).message}`);
    }
  }
  const venueId = typeof input?.venueId === 'string' ? input.venueId : '';
  if (!UUID.test(venueId)) return fail(400, 'invalid', 'Venue yang akan diterbitkan tidak valid.');

  try {
    const rest = callerRest(request.headers.get('Authorization') ?? '');
    if (input?.mode === 'validate') {
      const { findings } = await validate(rest, venueId);
      return reply(200, { findings });
    }
    if (input?.mode === 'preview') {
      // Nomor versi yang akan dipakai bila draft ini dipublish (skema snapshot menolak 0).
      const [{ source }, active] = await Promise.all([
        validate(rest, venueId),
        activeVersion(rest, venueId),
      ]);
      return reply(200, { snapshot: snapshotOf({ ...source, version: (active ?? 0) + 1 }) });
    }
    if (input?.mode === 'diff') return reply(200, { changes: await changes(rest, venueId) });
    if (input?.mode === 'privacy') {
      if (typeof input.isPrivate !== 'boolean') {
        return fail(400, 'invalid', 'Pilihan akses peta tidak valid.');
      }
      return reply(200, await setPrivacy(rest, venueId, input.isPrivate));
    }
    const notes = typeof input?.notes === 'string' ? input.notes : null;
    if (input?.mode === 'rollback') {
      const source = input.sourceVersion;
      if (typeof source !== 'number' || !Number.isInteger(source) || source < 1) {
        return fail(400, 'invalid', 'Versi yang akan diaktifkan kembali tidak valid.');
      }
      return reply(200, await rollback(rest, venueId, source, notes));
    }
    return reply(200, await publish(rest, venueId, notes));
  } catch (error) {
    if (error instanceof BlockedError) {
      return reply(error.status, {
        code: error.code,
        message: error.message,
        findings: error.findings,
      });
    }
    if (error instanceof PublishError) return fail(error.status, error.code, error.message);
    const message = error instanceof Error ? error.message : String(error);
    return fail(500, 'unknown', `Publish gagal: ${message}`);
  }
});
