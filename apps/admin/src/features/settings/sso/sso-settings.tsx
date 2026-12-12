import type { SsoAccount } from '@indoor/data';
import type { SsoProvider } from '@indoor/domain';
import {
  Button,
  type DataColumn,
  DataTable,
  EmptyState,
  queryRows,
  StatusDot,
  toast,
} from '@indoor/ui';
import { useState } from 'react';
import { data } from '../../../app/data-client';
import { ROLE_LABELS } from '../../../app/navigation';
import { useTableState } from '../../../hooks/use-table-state';
import { AddProviderDialog, RemoveProviderDialog } from './provider-dialogs';
import { useSsoAccounts, useSsoProviders } from './queries';
import { RegisterAccountDialog } from './register-account-dialog';

const dateTime = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' });

async function copy(text: string, what: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${what} disalin`);
  } catch {
    toast.error(`${what} tidak bisa disalin`, { description: 'Salin manual dari kolomnya.' });
  }
}

/** Alamat yang diminta pengelola IdP saat mendaftarkan Admin sebagai aplikasi SAML. */
function ServiceProviderInfo() {
  const sp = data.sso.serviceProvider();
  const rows = [
    { label: 'Entity ID / metadata', value: sp.metadataUrl },
    { label: 'ACS (Reply URL)', value: sp.acsUrl },
  ];
  return (
    <section className="grid gap-2 rounded-md border border-line bg-surface p-4">
      <h3 className="font-bold">Data untuk pengelola IdP</h3>
      <p className="text-ink-muted">
        Daftarkan Admin sebagai aplikasi SAML di IdP dengan alamat berikut. NameID berupa email,
        atau kirim atribut <code className="font-mono">email</code>. Untuk LDAP/Active Directory,
        pakai IdP yang membaca direktori itu (ADFS, Microsoft Entra ID, atau Keycloak).
      </p>
      <dl className="grid gap-2">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-wrap items-center gap-2">
            <dt className="w-44 text-ink-muted">{row.label}</dt>
            <dd className="min-w-0 flex-1 break-all font-mono text-sm">{row.value}</dd>
            <Button size="sm" onClick={() => void copy(row.value, row.label)}>
              Salin
            </Button>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ProvidersTable({ onAdd }: { onAdd: () => void }) {
  const providers = useSsoProviders();
  const [removing, setRemoving] = useState<SsoProvider | null>(null);
  const table = useTableState({ filters: [] });
  const result = providers.data
    ? queryRows(providers.data, table.state, {
        text: (p) => [p.entityId, ...p.domains],
        filters: {},
      })
    : undefined;
  const columns: DataColumn<SsoProvider>[] = [
    {
      id: 'domains',
      header: 'Domain email',
      className: 'font-bold',
      cell: (p) => p.domains.join(', '),
    },
    {
      id: 'entity',
      header: 'IdP (EntityID)',
      className: 'break-all font-mono text-sm',
      cell: (p) => p.entityId,
    },
    {
      id: 'accounts',
      header: 'Akun',
      className: 'text-right font-mono tabular-nums',
      cell: (p) => p.accounts,
    },
    {
      id: 'actions',
      header: 'Aksi',
      className: 'text-right',
      cell: (p) => (
        <Button size="sm" variant="ghost" className="text-danger" onClick={() => setRemoving(p)}>
          Hapus
        </Button>
      ),
    },
  ];
  return (
    <>
      <DataTable
        label="Penyedia SSO"
        columns={columns}
        rows={result?.rows}
        rowKey={(p) => p.id}
        total={result?.total ?? 0}
        table={table}
        search={{ placeholder: 'Cari domain atau IdP' }}
        error={providers.error?.message ?? null}
        onRetry={() => void providers.refetch()}
        actions={
          <Button variant="primary" onClick={onAdd}>
            Tambah penyedia
          </Button>
        }
        empty={
          <EmptyState
            title="Belum ada penyedia SSO"
            description="Semua pengguna masuk dengan email dan password."
          />
        }
      />
      {removing ? (
        <RemoveProviderDialog provider={removing} onClose={() => setRemoving(null)} />
      ) : null}
    </>
  );
}

function AccountsTable({ providers }: { providers: SsoProvider[] }) {
  const accounts = useSsoAccounts();
  const [registering, setRegistering] = useState(false);
  const table = useTableState({ filters: [] });
  const result = accounts.data
    ? queryRows(accounts.data, table.state, {
        text: (a) => [a.fullName, a.email],
        filters: {},
      })
    : undefined;
  const columns: DataColumn<SsoAccount>[] = [
    { id: 'name', header: 'Nama', className: 'font-bold', cell: (a) => a.fullName },
    { id: 'email', header: 'Email', cell: (a) => a.email },
    { id: 'role', header: 'Role', cell: (a) => ROLE_LABELS[a.role] },
    {
      id: 'status',
      header: 'Status',
      cell: (a) =>
        a.isActive ? (
          <StatusDot tone="ok">Aktif</StatusDot>
        ) : (
          <StatusDot tone="neutral">Nonaktif</StatusDot>
        ),
    },
    {
      id: 'last',
      header: 'Terakhir masuk',
      cell: (a) =>
        a.lastSignInAt ? (
          dateTime.format(new Date(a.lastSignInAt))
        ) : (
          <span className="text-ink-muted">Belum pernah</span>
        ),
    },
  ];
  return (
    <>
      <DataTable
        label="Akun SSO"
        columns={columns}
        rows={result?.rows}
        rowKey={(a) => a.userId}
        total={result?.total ?? 0}
        table={table}
        search={{ placeholder: 'Cari nama atau email' }}
        error={accounts.error?.message ?? null}
        onRetry={() => void accounts.refetch()}
        actions={
          <Button
            variant="primary"
            disabled={providers.length === 0}
            onClick={() => setRegistering(true)}
          >
            Daftarkan akun SSO
          </Button>
        }
        empty={
          <EmptyState
            title="Belum ada akun SSO"
            description="Daftarkan email beserta role-nya; email yang tidak terdaftar ditolak saat masuk."
          />
        }
      />
      {registering ? (
        <RegisterAccountDialog providers={providers} onClose={() => setRegistering(false)} />
      ) : null}
    </>
  );
}

/** Pengaturan → SSO (Super Admin): penyedia SAML dan akun yang boleh masuk lewat SSO. */
export function SsoSettings() {
  const providers = useSsoProviders();
  const [adding, setAdding] = useState(false);
  return (
    <div className="grid gap-6">
      <p className="text-ink-muted">
        Pengguna masuk dengan akun kantornya lewat IdP SAML. Role, status aktif, kuota pengguna, dan
        verifikasi dua langkah tetap diatur di Admin. Akun SSO dinonaktifkan atau dihapus di menu
        Pengguna.
      </p>
      <ServiceProviderInfo />
      <section className="grid gap-2">
        <h3 className="font-bold">Penyedia</h3>
        <ProvidersTable onAdd={() => setAdding(true)} />
      </section>
      <section className="grid gap-2">
        <h3 className="font-bold">Akun SSO</h3>
        <AccountsTable providers={providers.data ?? []} />
      </section>
      {adding ? <AddProviderDialog onClose={() => setAdding(false)} /> : null}
    </div>
  );
}
