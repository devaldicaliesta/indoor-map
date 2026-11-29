import type { AppRole, AuditAction, AuditEvent, PermissionModule } from '@indoor/domain';
import { PERMISSION_MODULE_LABELS, ROLE_LABELS } from '../../app/navigation';

export const AUDIT_LABELS: Record<AuditAction, string> = {
  login: 'Masuk',
  login_failed: 'Gagal masuk',
  role_changed: 'Role diubah',
  permissions_changed: 'Hak akses diubah',
  user_deactivated: 'Pengguna dinonaktifkan',
  publish: 'Publish',
  rollback: 'Rollback',
  license_changed: 'Lisensi berubah',
  settings_changed: 'Pengaturan diubah',
  edit_lock_taken_over: 'Kunci edit diambil alih',
  user_data_exported: 'Data akun diekspor',
  user_data_deleted: 'Akun dihapus',
  audit_purged: 'Log audit dibersihkan',
  eula_accepted: 'EULA disetujui',
  mfa_enabled: '2FA diaktifkan',
  mfa_disabled: '2FA dimatikan',
  mfa_recovery_codes_created: 'Kode cadangan 2FA dibuat',
  mfa_recovery_used: 'Masuk dengan kode cadangan',
  mfa_recovery_failed: 'Kode cadangan salah',
  mfa_reset: '2FA direset',
  location_bulk_edit: 'Edit massal lokasi',
  location_bulk_undo: 'Edit massal diurungkan',
  api_key_created: 'Kunci API dibuat',
  api_key_revoked: 'Kunci API dicabut',
  api_locations_upserted: 'Lokasi diubah lewat API',
  api_closure_created: 'Penutupan dibuat lewat API',
  api_closure_ended: 'Penutupan diakhiri lewat API',
  webhook_created: 'Webhook dibuat',
  webhook_updated: 'Webhook diubah',
  webhook_deleted: 'Webhook dihapus',
  webhook_secret_rotated: 'Rahasia webhook diganti',
};

const FAILURE_REASONS: Record<string, string> = {
  invalid_password: 'password salah',
  locked: 'akun terkunci',
  inactive: 'akun nonaktif',
};

const SETTING_FIELDS: Record<string, string> = {
  public_visitor_url: 'URL publik Visitor',
  default_timezone: 'zona waktu',
  default_language: 'bahasa',
  smtp_host: 'host SMTP',
  smtp_port: 'port SMTP',
  smtp_username: 'username SMTP',
  smtp_from: 'pengirim',
  smtp_password: 'password SMTP',
  basemap_tile_url: 'URL tile peta dasar',
  basemap_attribution: 'atribusi peta dasar',
  audit_retention_days: 'masa simpan log audit',
  mfa_required_roles: 'role wajib 2FA',
};

const LICENSE_SOURCES: Record<string, string> = {
  online: 'aktivasi online',
  manual: 'unggah berkas',
  checkin: 'check-in',
};

const API_COUNT_LABELS = { created: 'baru', updated: 'diubah', unchanged: 'tetap' } as const;

const BULK_KINDS: Record<string, string> = {
  status: 'status',
  type: 'tipe',
  category_add: 'tambah kategori',
  category_remove: 'lepas kategori',
  hours: 'jam operasional',
};

const roleLabel = (role: unknown) =>
  typeof role === 'string' && role in ROLE_LABELS ? ROLE_LABELS[role as AppRole] : String(role);

const modulesLabel = (modules: unknown) => {
  if (!Array.isArray(modules)) return 'Sesuai role';
  if (modules.length === 0) return 'Hanya baca';
  return modules
    .map((m) =>
      typeof m === 'string' && m in PERMISSION_MODULE_LABELS
        ? PERMISSION_MODULE_LABELS[m as PermissionModule]
        : String(m),
    )
    .join(', ');
};

/** Keterangan singkat per peristiwa; tidak pernah berisi nilai rahasia. */
export function describeAuditDetails(event: AuditEvent): string {
  const subject = event.target ? `${event.target.name} (${event.target.email})` : '';
  const detail = describeDetails(event);
  return [subject, detail].filter(Boolean).join(' · ');
}

function describeDetails(event: AuditEvent): string {
  const { details } = event;
  switch (event.action) {
    case 'login_failed': {
      const reason = FAILURE_REASONS[String(details.reason)] ?? 'ditolak';
      return typeof details.failures === 'number' ? `${reason} (${details.failures}×)` : reason;
    }
    case 'role_changed':
      return `${roleLabel(details.from)} → ${roleLabel(details.to)}`;
    case 'permissions_changed':
      return `${modulesLabel(details.from)} → ${modulesLabel(details.to)}`;
    case 'user_data_exported':
      return event.target ? '' : 'Pengguna terhapus';
    case 'user_data_deleted':
      // Profilnya sudah tidak ada, jadi sasaran ditampilkan lewat role yang dicatat.
      return `Pengguna terhapus (${roleLabel(details.role)})`;
    case 'eula_accepted':
      return [
        typeof details.version === 'string' ? `Versi ${details.version}` : '',
        typeof details.licensee === 'string' ? details.licensee : '',
        typeof details.license_id === 'string' ? details.license_id : '',
      ]
        .filter(Boolean)
        .join(' · ');
    case 'audit_purged':
      return typeof details.deleted === 'number' && typeof details.retention_days === 'number'
        ? `${details.deleted} peristiwa lebih tua dari ${details.retention_days} hari`
        : '';
    case 'publish':
    case 'rollback': {
      const version = typeof details.version === 'number' ? `Versi ${details.version}` : '';
      const source =
        typeof details.source_version === 'number' ? ` dari v${details.source_version}` : '';
      return [
        version && `${version}${source}`,
        typeof details.venue === 'string' ? details.venue : '',
      ]
        .filter(Boolean)
        .join(' · ');
    }
    case 'license_changed':
      return [
        typeof details.license_id === 'string' ? details.license_id : '',
        details.status === 'revoked'
          ? 'dicabut vendor'
          : (LICENSE_SOURCES[String(details.source)] ?? ''),
      ]
        .filter(Boolean)
        .join(' · ');
    case 'location_bulk_edit':
    case 'location_bulk_undo': {
      const change =
        details.change && typeof details.change === 'object'
          ? (details.change as Record<string, unknown>)
          : {};
      const kind = BULK_KINDS[String(change.kind)] ?? '';
      const total = typeof details.count === 'number' ? `${details.count} lokasi` : '';
      return [kind, total].filter(Boolean).join(' · ');
    }
    case 'api_key_created':
    case 'api_key_revoked':
    case 'webhook_created':
    case 'webhook_updated':
    case 'webhook_deleted':
    case 'webhook_secret_rotated':
      return typeof details.name === 'string' ? details.name : '';
    case 'api_locations_upserted': {
      const counts = (['created', 'updated', 'unchanged'] as const)
        .map((key) => [key, Number(details[key] ?? 0)] as const)
        .filter(([, value]) => value > 0)
        .map(([key, value]) => `${value} ${API_COUNT_LABELS[key]}`);
      return [details.api_key, ...counts].filter(Boolean).join(' · ');
    }
    case 'api_closure_created':
    case 'api_closure_ended':
      return [details.api_key, details.reason].filter(Boolean).join(' · ');
    case 'settings_changed':
      return Array.isArray(details.fields)
        ? details.fields.map((f) => SETTING_FIELDS[String(f)] ?? String(f)).join(', ')
        : '';
    default:
      return '';
  }
}
