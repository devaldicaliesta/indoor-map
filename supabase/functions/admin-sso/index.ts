// Edge Function admin-sso: Super Admin menambah atau menghapus penyedia SSO SAML.
// Penyedia disimpan GoTrue lewat admin API (butuh service role); GoTrue sendiri mengurai dan
// memeriksa metadata IdP. Akun SSO beserta role-nya didaftarkan terpisah lewat SQL
// (`sso_account_register`, migrasi 0095).
import { parseSsoDomains, ssoMetadataProblem } from '../../../packages/domain/src/sso.ts';
import {
  type Caller,
  CORS_HEADERS,
  callerHeaders,
  fail,
  reply,
  requireSuperAdmin,
  serviceHeaders,
  url,
} from '../_shared/auth.ts';

interface AddInput {
  action: 'add_provider';
  metadataXml: string;
  domains: string[];
}

interface RemoveInput {
  action: 'remove_provider';
  providerId: string;
}

function parseInput(body: unknown): AddInput | RemoveInput | string {
  if (typeof body !== 'object' || body === null) return 'Permintaan tidak sah.';
  const input = body as Record<string, unknown>;
  if (input.action === 'remove_provider') {
    return typeof input.providerId === 'string' && /^[0-9a-f-]{36}$/i.test(input.providerId)
      ? { action: 'remove_provider', providerId: input.providerId }
      : 'Penyedia SSO tidak dikenal.';
  }
  if (input.action !== 'add_provider') return 'Aksi tidak dikenal.';
  const { metadataXml, domains } = input;
  if (typeof metadataXml !== 'string') return 'Tempel metadata XML dari IdP.';
  const problem = ssoMetadataProblem(metadataXml);
  if (problem) return problem;
  if (!Array.isArray(domains)) return 'Isi domain email.';
  const parsed = parseSsoDomains(domains.map(String));
  if (!parsed.ok) return parsed.message;
  return { action: 'add_provider', metadataXml: metadataXml.trim(), domains: parsed.domains };
}

/** Pesan GoTrue (bahasa Inggris) yang mungkin terjadi diterjemahkan; sisanya umum. */
function gotrueFailure(errorCode: string | undefined, message: string | undefined): Response {
  switch (errorCode) {
    case 'saml_idp_already_exists':
      return fail(409, 'conflict', 'IdP dengan EntityID ini sudah terdaftar.');
    case 'sso_domain_already_exists':
      return fail(409, 'conflict', 'Salah satu domain sudah dipakai penyedia SSO lain.');
    case 'validation_failed':
      return fail(400, 'invalid', `Metadata IdP tidak sah: ${message ?? 'periksa isinya.'}`);
    default:
      return fail(502, 'unknown', 'Penyedia SSO gagal disimpan. Coba lagi.');
  }
}

async function audit(caller: Caller, action: string, providerId: string, details: object) {
  await fetch(`${url}/rest/v1/audit_events`, {
    method: 'POST',
    headers: serviceHeaders,
    body: JSON.stringify({
      user_id: caller.id,
      action,
      entity: 'sso_provider',
      entity_id: providerId,
      details,
    }),
  });
}

async function addProvider(caller: Caller, input: AddInput): Promise<Response> {
  const response = await fetch(`${url}/auth/v1/admin/sso/providers`, {
    method: 'POST',
    headers: serviceHeaders,
    body: JSON.stringify({ type: 'saml', metadata_xml: input.metadataXml, domains: input.domains }),
  });
  const body = (await response.json().catch(() => ({}))) as {
    id?: string;
    saml?: { entity_id?: string };
    error_code?: string;
    msg?: string;
  };
  if (!response.ok || !body.id) return gotrueFailure(body.error_code, body.msg);
  await audit(caller, 'sso_provider_added', body.id, {
    entity_id: body.saml?.entity_id,
    domains: input.domains,
  });
  return reply(201, { providerId: body.id });
}

/**
 * Akun SSO penyedia yang dihapus tidak bisa masuk lagi dan tidak bisa dipindah ke penyedia
 * lain (GoTrue mengikat identitas ke penyedia), jadi akunnya harus dihapus lebih dulu.
 */
async function removeProvider(
  caller: Caller,
  authorization: string,
  providerId: string,
): Promise<Response> {
  const list = await fetch(`${url}/rest/v1/rpc/sso_providers_list`, {
    method: 'POST',
    headers: callerHeaders(authorization),
    body: '{}',
  });
  if (!list.ok) return fail(500, 'unknown', 'Daftar penyedia SSO gagal dibaca. Coba lagi.');
  const providers = (await list.json()) as { id: string; entity_id: string; accounts: number }[];
  const provider = providers.find((p) => p.id === providerId);
  if (!provider) return fail(404, 'not_found', 'Penyedia SSO tidak ditemukan.');
  if (provider.accounts > 0) {
    return fail(
      409,
      'conflict',
      `Masih ada ${provider.accounts} akun SSO dari penyedia ini. Hapus akunnya di menu Pengguna lebih dulu.`,
    );
  }
  const response = await fetch(`${url}/auth/v1/admin/sso/providers/${providerId}`, {
    method: 'DELETE',
    headers: serviceHeaders,
  });
  if (!response.ok) return fail(502, 'unknown', 'Penyedia SSO gagal dihapus. Coba lagi.');
  await audit(caller, 'sso_provider_removed', providerId, { entity_id: provider.entity_id });
  return reply(200, { providerId });
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: CORS_HEADERS });
  if (request.method !== 'POST') return fail(405, 'invalid', 'Metode tidak didukung.');

  const caller = await requireSuperAdmin(request, 'mengatur SSO');
  if (caller instanceof Response) return caller;

  const input = parseInput(await request.json().catch(() => null));
  if (typeof input === 'string') return fail(400, 'invalid', input);

  return input.action === 'add_provider'
    ? addProvider(caller, input)
    : removeProvider(caller, request.headers.get('Authorization') ?? '', input.providerId);
});
