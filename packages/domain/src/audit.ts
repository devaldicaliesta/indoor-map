import { z } from 'zod';

export const AUDIT_ACTIONS = [
  'login',
  'login_failed',
  'role_changed',
  'permissions_changed',
  'user_deactivated',
  'publish',
  'rollback',
  'publish_scheduled',
  'publish_schedule_cancelled',
  'publish_schedule_failed',
  'license_changed',
  'settings_changed',
  'edit_lock_taken_over',
  'info_point_paired',
  'info_point_unpaired',
  'info_point_reload',
  'user_data_exported',
  'user_data_deleted',
  'audit_purged',
  'eula_accepted',
  'mfa_enabled',
  'mfa_disabled',
  'mfa_recovery_codes_created',
  'mfa_recovery_used',
  'mfa_recovery_failed',
  'mfa_reset',
  'sso_account_registered',
  'sso_provider_added',
  'sso_provider_removed',
  'location_bulk_edit',
  'location_bulk_undo',
  'api_key_created',
  'api_key_revoked',
  'api_locations_upserted',
  'api_closure_created',
  'api_closure_ended',
  'webhook_created',
  'webhook_updated',
  'webhook_deleted',
  'webhook_secret_rotated',
  'floor_duplicated',
  'data_created',
  'data_updated',
  'data_deleted',
] as const;
export const AuditActionSchema = z.enum(AUDIT_ACTIONS);
export type AuditAction = z.infer<typeof AuditActionSchema>;

/** Batas baris yang ditampilkan di tab Catatan. */
export const AUDIT_LOG_LIMIT = 200;

export const AUDIT_EXPORT_LIMIT = 10_000;

export const AUDIT_MODULES = [
  'venues',
  'map',
  'routes',
  'locations',
  'closures',
  'events',
  'placements',
  'origin_points',
  'publish',
  'users',
  'settings',
  'security',
  'integrations',
  'license',
] as const;
export const AuditModuleSchema = z.enum(AUDIT_MODULES);
export type AuditModule = z.infer<typeof AuditModuleSchema>;

export interface AuditChange {
  field: string;
  from: unknown;
  to: unknown;
}

export interface AuditPerson {
  userId: string;
  name: string;
  email: string;
}

export interface AuditEvent {
  id: number;
  occurredAt: string;
  action: AuditAction;
  /** Pelaku; `null` untuk proses sistem. Untuk login, pelaku = akun yang mencoba masuk. */
  actor: AuditPerson | null;
  /** Pengguna yang dikenai peristiwa (role diubah, dinonaktifkan); `null` bila bukan tentang pengguna. */
  target: AuditPerson | null;
  entityId: string | null;
  module: AuditModule | null;
  details: Record<string, unknown>;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export function isDataChange(event: Pick<AuditEvent, 'action'>): boolean {
  return (
    event.action === 'data_created' ||
    event.action === 'data_updated' ||
    event.action === 'data_deleted'
  );
}

export function auditChanges(event: Pick<AuditEvent, 'action' | 'details'>): AuditChange[] {
  if (!isDataChange(event) || !isRecord(event.details.changes)) return [];
  return Object.entries(event.details.changes)
    .filter((entry): entry is [string, Record<string, unknown>] => isRecord(entry[1]))
    .map(([field, change]) => ({ field, from: change.from ?? null, to: change.to ?? null }))
    .sort((a, b) => a.field.localeCompare(b.field));
}

export function auditValueText(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'boolean') return value ? 'ya' : 'tidak';
  return JSON.stringify(value);
}
