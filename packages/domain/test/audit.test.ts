import { describe, expect, it } from 'vitest';
import {
  AUDIT_ACTIONS,
  AuditActionSchema,
  type AuditEvent,
  auditChanges,
  auditValueText,
  isDataChange,
} from '../src';

describe('AUDIT_ACTIONS', () => {
  it('berisi peristiwa wajib NFR-SEC-05, hak subjek data UU PDP, 2FA, dan SSO', () => {
    expect(AUDIT_ACTIONS).toEqual([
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
    ]);
  });

  it('menolak aksi di luar daftar', () => {
    expect(AuditActionSchema.safeParse('feature_updated').success).toBe(false);
  });
});

const event = (action: AuditEvent['action'], details: Record<string, unknown>) => ({
  action,
  details,
});

describe('auditChanges', () => {
  it('mengurai nilai sebelum dan sesudah, terurut per kolom', () => {
    expect(
      auditChanges(
        event('data_updated', {
          table: 'locations',
          changes: {
            status: { from: 'active', to: 'inactive_temporary' },
            description: { from: null, to: 'Dekat pintu' },
          },
        }),
      ),
    ).toEqual([
      { field: 'description', from: null, to: 'Dekat pintu' },
      { field: 'status', from: 'active', to: 'inactive_temporary' },
    ]);
  });

  it('kosong untuk peristiwa bukan perubahan data atau rincian rusak', () => {
    expect(auditChanges(event('login', { changes: { a: { from: 1, to: 2 } } }))).toEqual([]);
    expect(auditChanges(event('data_created', { changes: 'x' }))).toEqual([]);
    expect(auditChanges(event('data_deleted', { changes: { a: 5 } }))).toEqual([]);
  });

  it('mengenali aksi perubahan data', () => {
    expect(isDataChange({ action: 'data_deleted' })).toBe(true);
    expect(isDataChange({ action: 'publish' })).toBe(false);
  });
});

describe('auditValueText', () => {
  it('menampilkan nilai apa adanya, kosong untuk null', () => {
    expect(auditValueText(null)).toBe('');
    expect(auditValueText('Lobi')).toBe('Lobi');
    expect(auditValueText(true)).toBe('ya');
    expect(auditValueText(12.5)).toBe('12.5');
    expect(auditValueText(['a', 'b'])).toBe('["a","b"]');
  });
});
