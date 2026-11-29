import { z } from 'zod';

/**
 * Peristiwa penting yang wajib dicatat di `audit_events`. Audit log lengkap
 * (setiap perubahan data) menyusul di F2.
 */
export const AUDIT_ACTIONS = [
  'login',
  'login_failed',
  'role_changed',
  'permissions_changed',
  'user_deactivated',
  'publish',
  'rollback',
  'license_changed',
  'settings_changed',
  'edit_lock_taken_over',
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
] as const;
export const AuditActionSchema = z.enum(AUDIT_ACTIONS);
export type AuditAction = z.infer<typeof AuditActionSchema>;

/** Batas baris yang ditampilkan di tab Catatan. */
export const AUDIT_LOG_LIMIT = 200;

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
  details: Record<string, unknown>;
}
