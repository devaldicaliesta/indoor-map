import {
  AUDIT_ACTIONS,
  AUDIT_MODULES,
  type AuditAction,
  type AuditEvent,
  type AuditModule,
  auditChanges,
  auditValueText,
} from '@indoor/domain';
import {
  Button,
  type DataColumn,
  DataTable,
  dateRangeOf,
  EmptyState,
  type FilterDef,
  toast,
} from '@indoor/ui';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { DownloadIcon } from 'lucide-react';
import { useState } from 'react';
import { data } from '../../app/data-client';
import { saveBlob } from '../../app/download';
import { useTableState } from '../../hooks/use-table-state';
import { useUsers } from '../users/queries';
import { auditCsv, auditCsvFilename } from './audit-csv';
import {
  AUDIT_LABELS,
  AUDIT_MODULE_LABELS,
  auditFieldLabel,
  describeAuditDetails,
} from './audit-format';

const timeFormat = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'medium',
  timeStyle: 'medium',
});
const TIME_ZONE = Intl.DateTimeFormat().resolvedOptions().timeZone;
const count = new Intl.NumberFormat('id-ID');

const isAction = (value: string): value is AuditAction =>
  (AUDIT_ACTIONS as readonly string[]).includes(value);
const isModule = (value: string): value is AuditModule =>
  (AUDIT_MODULES as readonly string[]).includes(value);

function ChangeList({ event }: { event: AuditEvent }) {
  const changes = auditChanges(event);
  if (changes.length === 0) return null;
  return (
    <details className="mt-1">
      <summary className="cursor-pointer text-ink text-xs">
        Lihat {changes.length} perubahan
      </summary>
      <table className="mt-1 w-full text-xs" aria-label="Perubahan">
        <thead>
          <tr className="text-left text-ink-muted">
            <th className="py-0.5 pr-3 font-medium">Kolom</th>
            <th className="py-0.5 pr-3 font-medium">Sebelum</th>
            <th className="py-0.5 font-medium">Sesudah</th>
          </tr>
        </thead>
        <tbody>
          {changes.map((change) => (
            <tr key={change.field} className="align-top">
              <td className="py-0.5 pr-3">{auditFieldLabel(change.field)}</td>
              <td className="break-all py-0.5 pr-3 font-mono">
                {auditValueText(change.from) || '—'}
              </td>
              <td className="break-all py-0.5 font-mono text-ink">
                {auditValueText(change.to) || '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

const COLUMNS: DataColumn<AuditEvent>[] = [
  {
    id: 'time',
    header: 'Waktu',
    className: 'font-mono tabular-nums',
    cell: (event) => timeFormat.format(new Date(event.occurredAt)),
  },
  {
    id: 'action',
    header: 'Aksi',
    cell: (event) => (
      <span className={event.action === 'login_failed' ? 'text-danger' : undefined}>
        {AUDIT_LABELS[event.action]}
      </span>
    ),
  },
  {
    id: 'module',
    header: 'Modul',
    cell: (event) =>
      event.module ? AUDIT_MODULE_LABELS[event.module] : <span className="text-ink-muted">—</span>,
  },
  {
    id: 'actor',
    header: 'Pengguna',
    cell: (event) =>
      event.actor ? (
        <>
          {event.actor.name}{' '}
          <span className="font-mono text-ink-muted text-xs">{event.actor.email}</span>
        </>
      ) : (
        <span className="text-ink-muted">Sistem</span>
      ),
  },
  {
    id: 'details',
    header: 'Keterangan',
    className: 'whitespace-normal text-ink-muted',
    cell: (event) => (
      <>
        {describeAuditDetails(event)}
        <ChangeList event={event} />
      </>
    ),
  },
];

export function AuditLog() {
  const users = useUsers();
  const [exporting, setExporting] = useState(false);
  const filters: FilterDef[] = [
    {
      kind: 'multi',
      key: 'modul',
      label: 'Modul',
      options: AUDIT_MODULES.map((value) => ({ value, label: AUDIT_MODULE_LABELS[value] })),
    },
    {
      kind: 'multi',
      key: 'aksi',
      label: 'Aksi',
      options: AUDIT_ACTIONS.map((value) => ({ value, label: AUDIT_LABELS[value] })),
    },
    {
      kind: 'select',
      key: 'pengguna',
      label: 'Pengguna',
      allLabel: 'Semua pengguna',
      options: users.data?.map((u) => ({ value: u.userId, label: `${u.fullName} · ${u.email}` })),
    },
    { kind: 'dateRange', key: 'tanggal', label: 'Tanggal' },
  ];
  const table = useTableState({ filters });
  const { q, page, size } = table.state;
  const range = dateRangeOf(table.state.filters.tanggal);
  const auditFilters = {
    actions: (table.state.filters.aksi ?? []).filter(isAction),
    modules: (table.state.filters.modul ?? []).filter(isModule),
    userId: table.state.filters.pengguna?.[0] ?? null,
    from: range.from || null,
    to: range.to || null,
    timeZone: TIME_ZONE,
  };
  const query = { q, page, size, filters: auditFilters };
  const events = useQuery({
    queryKey: ['audit', 'page', query],
    queryFn: () => data.audit.listPage(query),
    placeholderData: keepPreviousData,
  });

  async function exportCsv() {
    setExporting(true);
    try {
      const result = await data.audit.listForExport({ q, filters: auditFilters });
      saveBlob(
        new Blob([`﻿${auditCsv(result.rows)}`], { type: 'text/csv;charset=utf-8' }),
        auditCsvFilename(new Date()),
      );
      if (result.total > result.rows.length) {
        toast.success(`${count.format(result.rows.length)} peristiwa terbaru diekspor`, {
          description: `${count.format(result.total)} peristiwa cocok. Persempit filter untuk mengekspor sisanya.`,
        });
      } else {
        toast.success(`${count.format(result.rows.length)} peristiwa diekspor`);
      }
    } catch (error) {
      toast.error('Log audit tidak diekspor', {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setExporting(false);
    }
  }

  return (
    <DataTable
      label="Log audit"
      columns={COLUMNS}
      rows={events.data?.rows}
      rowKey={(event) => String(event.id)}
      total={events.data?.total ?? 0}
      table={table}
      search={{ placeholder: 'Cari nama, email, data, atau nilai' }}
      filters={filters}
      actions={
        <Button disabled={exporting || !events.data?.total} onClick={() => void exportCsv()}>
          <DownloadIcon aria-hidden="true" strokeWidth={1.75} />
          {exporting ? 'Mengekspor…' : 'Export CSV'}
        </Button>
      }
      loading={events.isFetching}
      error={events.error?.message ?? null}
      onRetry={() => void events.refetch()}
      empty={
        <EmptyState
          title="Belum ada peristiwa"
          description="Peristiwa seperti masuk, perubahan data, perubahan role, dan perubahan pengaturan akan tercatat di sini."
        />
      }
    />
  );
}
