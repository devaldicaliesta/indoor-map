import {
  type AppRole,
  type AuditAction,
  type AuditEvent,
  type AuditModule,
  auditChanges,
  auditValueText,
  type PermissionModule,
} from '@indoor/domain';
import { inVenueTime } from '../../app/format';
import { PERMISSION_MODULE_LABELS, ROLE_LABELS } from '../../app/navigation';

export const AUDIT_LABELS: Record<AuditAction, string> = {
  login: 'Masuk',
  login_failed: 'Gagal masuk',
  role_changed: 'Role diubah',
  permissions_changed: 'Hak akses diubah',
  user_deactivated: 'Pengguna dinonaktifkan',
  publish: 'Publish',
  rollback: 'Rollback',
  publish_scheduled: 'Publish dijadwalkan',
  publish_schedule_cancelled: 'Jadwal publish dibatalkan',
  publish_schedule_failed: 'Publish terjadwal gagal',
  license_changed: 'Lisensi berubah',
  settings_changed: 'Pengaturan diubah',
  edit_lock_taken_over: 'Kunci edit diambil alih',
  info_point_paired: 'Perangkat Info Point di-pairing',
  info_point_unpaired: 'Perangkat Info Point dicabut',
  info_point_reload: 'Info Point dimuat ulang',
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
  sso_account_registered: 'Akun SSO didaftarkan',
  sso_provider_added: 'Penyedia SSO ditambah',
  sso_provider_removed: 'Penyedia SSO dihapus',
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
  floor_duplicated: 'Lantai diduplikasi',
  data_created: 'Data ditambah',
  data_updated: 'Data diubah',
  data_deleted: 'Data dihapus',
};

export const AUDIT_MODULE_LABELS: Record<AuditModule, string> = {
  venues: 'Venue',
  map: 'Peta',
  routes: 'Rute',
  locations: 'Lokasi',
  closures: 'Penutupan',
  events: 'Event & Promo',
  placements: 'Iklan & Sponsor',
  origin_points: 'Titik Asal',
  publish: 'Publish',
  users: 'Pengguna',
  settings: 'Pengaturan',
  security: 'Akun & keamanan',
  integrations: 'Integrasi',
  license: 'Lisensi',
};

export const AUDIT_TABLE_LABELS: Record<string, string> = {
  venues: 'Venue',
  buildings: 'Gedung',
  floors: 'Lantai',
  floor_plans: 'Denah',
  features: 'Objek peta',
  info_points: 'Info Point',
  nav_nodes: 'Simpul jalur',
  nav_edges: 'Ruas jalur',
  connectors: 'Konektor',
  connector_stops: 'Lantai konektor',
  locations: 'Lokasi',
  location_units: 'Unit lokasi',
  location_categories: 'Kategori lokasi',
  opening_hours: 'Jam operasional',
  search_aliases: 'Kata kunci pencarian',
  location_types: 'Tipe lokasi',
  field_definitions: 'Field kustom',
  categories: 'Kategori',
  closures: 'Penutupan',
  events: 'Event & Promo',
  event_locations: 'Lokasi event',
  placements: 'Iklan & Sponsor',
  placement_locations: 'Lokasi unggulan',
  origin_points: 'Titik Asal',
  profiles: 'Profil pengguna',
  venue_members: 'Akses venue',
  display_settings: 'Tampilan',
  facility_types: 'Jenis fasilitas',
  instruction_templates: 'Template instruksi',
  access_groups: 'Kelompok akses',
  access_group_members: 'Anggota kelompok akses',
};

const FIELD_LABELS: Record<string, string> = {
  name: 'nama',
  access_group_id: 'kelompok akses',
  info_point_pairing_required: 'wajib pairing Info Point',
  code: 'kode',
  unit_code: 'kode unit',
  description: 'deskripsi',
  description_en: 'deskripsi (EN)',
  status: 'status',
  kind: 'jenis',
  geom: 'bentuk',
  center: 'titik tengah',
  footprint: 'tapak',
  color: 'warna',
  icon: 'ikon',
  height_m: 'tinggi (m)',
  area_m2: 'luas (m²)',
  level: 'level',
  sort_order: 'urutan',
  reason: 'alasan',
  starts_at: 'mulai',
  ends_at: 'selesai',
  full_name: 'nama lengkap',
  email: 'email',
  is_accessible: 'aksesibel',
  is_closed: 'tutup',
  opens_at: 'buka',
  closes_at: 'tutup pukul',
  weekday: 'hari',
  special_date: 'tanggal khusus',
  keyword: 'kata kunci',
  location_type_id: 'tipe lokasi',
  category_id: 'kategori',
  feature_id: 'objek peta',
  floor_id: 'lantai',
  custom_fields: 'field kustom',
  opening_date: 'tanggal buka',
  title_id: 'judul',
  title_en: 'judul (EN)',
  timezone: 'zona waktu',
  address: 'alamat',
  labels: 'label istilah',
  advertiser_name: 'pengiklan',
  slot: 'tempat tayang',
  priority: 'prioritas',
  reject_reason: 'alasan penolakan',
  location_id: 'lokasi',
};

export const auditFieldLabel = (field: string) => FIELD_LABELS[field] ?? field;

export const auditTableLabel = (table: unknown) =>
  typeof table === 'string' ? (AUDIT_TABLE_LABELS[table] ?? table) : 'Data';

const FAILURE_REASONS: Record<string, string> = {
  invalid_password: 'password salah',
  invalid_mfa_code: 'kode 2FA salah',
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
  analytics_enabled: 'analitik pengunjung',
  analytics_notice_id: 'pemberitahuan privasi (Indonesia)',
  analytics_notice_en: 'pemberitahuan privasi (English)',
  analytics_raw_retention_days: 'masa simpan analitik mentah',
  analytics_daily_retention_days: 'masa simpan ringkasan analitik',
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
    case 'sso_account_registered':
      return event.target
        ? roleLabel(details.role)
        : `Pengguna terhapus (${roleLabel(details.role)})`;
    case 'sso_provider_added':
    case 'sso_provider_removed':
      return [
        Array.isArray(details.domains) ? details.domains.join(', ') : '',
        typeof details.entity_id === 'string' ? details.entity_id : '',
      ]
        .filter(Boolean)
        .join(' · ');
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
        typeof details.schedule_id === 'string' ? 'sesuai jadwal' : '',
      ]
        .filter(Boolean)
        .join(' · ');
    }
    case 'publish_scheduled':
    case 'publish_schedule_cancelled':
    case 'publish_schedule_failed':
      return [
        typeof details.venue === 'string' ? details.venue : '',
        typeof details.run_at === 'string'
          ? `jadwal ${inVenueTime(details.run_at, typeof details.timezone === 'string' ? details.timezone : 'Asia/Jakarta')}`
          : '',
        typeof details.error === 'string' ? details.error : '',
      ]
        .filter(Boolean)
        .join(' · ');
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
    case 'floor_duplicated':
      return [
        typeof details.source_name === 'string' && typeof details.name === 'string'
          ? `${details.source_name} → ${details.name}`
          : '',
        typeof details.features === 'number' ? `${details.features} objek peta` : '',
      ]
        .filter(Boolean)
        .join(' · ');
    case 'info_point_paired':
    case 'info_point_unpaired':
    case 'info_point_reload':
      return [details.label, details.code].filter(Boolean).join(' · ');
    case 'data_created':
    case 'data_updated':
    case 'data_deleted': {
      const changes = auditChanges(event);
      const fields =
        event.action === 'data_updated'
          ? changes.map((c) => auditFieldLabel(c.field)).join(', ')
          : '';
      return [
        auditTableLabel(details.table),
        typeof details.label === 'string' ? details.label : '',
        fields,
      ]
        .filter(Boolean)
        .join(' · ');
    }
    case 'settings_changed':
      return Array.isArray(details.fields)
        ? details.fields.map((f) => SETTING_FIELDS[String(f)] ?? String(f)).join(', ')
        : '';
    default:
      return '';
  }
}

export function describeAuditChange(change: { field: string; from: unknown; to: unknown }): string {
  const from = auditValueText(change.from) || '—';
  const to = auditValueText(change.to) || '—';
  return `${auditFieldLabel(change.field)}: ${from} → ${to}`;
}
