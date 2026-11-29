import { type AuditEvent, auditChanges, neutralizeCsvFormula, toCsv } from '@indoor/domain';
import {
  AUDIT_LABELS,
  AUDIT_MODULE_LABELS,
  describeAuditChange,
  describeAuditDetails,
} from './audit-format';

export const AUDIT_CSV_HEADER = [
  'Waktu (UTC)',
  'Aksi',
  'Modul',
  'Pelaku',
  'Email pelaku',
  'Keterangan',
  'Perubahan',
] as const;

export function auditCsv(events: readonly AuditEvent[]): string {
  const rows = events.map((event) =>
    [
      event.occurredAt,
      AUDIT_LABELS[event.action],
      event.module ? AUDIT_MODULE_LABELS[event.module] : '',
      event.actor?.name ?? 'Sistem',
      event.actor?.email ?? '',
      describeAuditDetails(event),
      auditChanges(event).map(describeAuditChange).join('\n'),
    ].map(neutralizeCsvFormula),
  );
  return toCsv([AUDIT_CSV_HEADER, ...rows]);
}

export function auditCsvFilename(now: Date): string {
  return `log-audit-${now.toISOString().slice(0, 10)}.csv`;
}
