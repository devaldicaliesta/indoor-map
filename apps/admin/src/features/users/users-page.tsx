import {
  APP_ROLES,
  canInviteUsers,
  grantableModules,
  invitableRoles,
  type ModuleAccess,
  type Profile,
} from '@indoor/domain';
import {
  Button,
  type DataColumn,
  DataTable,
  EmptyState,
  type FilterDef,
  queryRows,
  StatusDot,
  toast,
} from '@indoor/ui';
import { useState } from 'react';
import { useCan } from '../../app/auth/can';
import { useCurrentProfile } from '../../app/auth/current-profile';
import { ModulePage, ModuleRoute } from '../../app/module-route';
import { ROLE_LABELS } from '../../app/navigation';
import { useTableState } from '../../hooks/use-table-state';
import { InviteUserDialog } from './invite-user-dialog';
import { modulePermissionSummary, PermissionsDialog } from './permissions-dialog';
import { useMfaUserIds, useUpdateUser, useUsers } from './queries';
import { RoleSelect } from './role-select';
import { UserDataMenu } from './user-data-menu';

function lockedUntilText(profile: Profile): string | null {
  if (!profile.lockedUntil || new Date(profile.lockedUntil) <= new Date()) return null;
  return new Date(profile.lockedUntil).toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

type UserState = 'aktif' | 'terkunci' | 'nonaktif';

function userState(profile: Profile): UserState {
  if (!profile.isActive) return 'nonaktif';
  return lockedUntilText(profile) ? 'terkunci' : 'aktif';
}

const FILTERS: FilterDef[] = [
  {
    kind: 'multi',
    key: 'role',
    label: 'Role',
    options: APP_ROLES.map((value) => ({ value, label: ROLE_LABELS[value] })),
  },
  {
    kind: 'multi',
    key: 'status',
    label: 'Status',
    options: [
      { value: 'aktif', label: 'Aktif' },
      { value: 'terkunci', label: 'Terkunci' },
      { value: 'nonaktif', label: 'Nonaktif' },
    ],
  },
];

function UserStatus({ profile }: { profile: Profile }) {
  const lockedUntil = lockedUntilText(profile);
  if (!profile.isActive) return <StatusDot tone="neutral">Nonaktif</StatusDot>;
  if (lockedUntil)
    return (
      <StatusDot tone="warn" hollow>
        Terkunci s.d. {lockedUntil}
      </StatusDot>
    );
  return <StatusDot tone="ok">Aktif</StatusDot>;
}

function PermissionsCell({ profile }: { profile: Profile }) {
  const [open, setOpen] = useState(false);
  const summary = modulePermissionSummary(profile);
  if (grantableModules(profile.role).length === 0) {
    return <span className="text-ink-muted">{summary}</span>;
  }
  return (
    <div className="flex items-center gap-2">
      <span className={profile.modulePermissions === null ? 'text-ink-muted' : undefined}>
        {summary}
      </span>
      <Button
        size="sm"
        variant="ghost"
        aria-label={`Atur hak akses ${profile.fullName}`}
        data-tour="users-permissions"
        disabled={!profile.isActive}
        onClick={() => setOpen(true)}
      >
        Atur
      </Button>
      {open ? <PermissionsDialog profile={profile} onClose={() => setOpen(false)} /> : null}
    </div>
  );
}

/** `read`: Admin venue melihat anggota venue-nya tanpa mengubah role atau status. */
function UsersTable({ access }: { access: ModuleAccess }) {
  const users = useUsers();
  const me = useCurrentProfile().data;
  const update = useUpdateUser();
  const table = useTableState({ filters: FILTERS });
  const manageData = useCan('user.manage');
  const mfaUsers = useMfaUserIds(manageData);

  function change(
    profile: Profile,
    patch: Parameters<typeof update.mutate>[0]['patch'],
    done: string,
  ) {
    update.mutate(
      { userId: profile.userId, patch },
      {
        onSuccess: () => toast.success(done),
        onError: (error) => toast.error('Perubahan tidak disimpan', { description: error.message }),
      },
    );
  }

  const result = users.data
    ? queryRows(users.data, table.state, {
        text: (profile) => [profile.fullName, profile.email],
        filters: {
          role: (profile, values) => values.includes(profile.role),
          status: (profile, values) => values.includes(userState(profile)),
        },
      })
    : undefined;

  const editable = access === 'edit';
  const columns: DataColumn<Profile>[] = [
    {
      id: 'name',
      header: 'Nama',
      className: 'font-bold',
      cell: (profile) => (
        <>
          {profile.fullName}
          {profile.userId === me?.userId ? (
            <span className="ml-2 font-normal text-ink-muted text-xs">(Anda)</span>
          ) : null}
        </>
      ),
    },
    { id: 'email', header: 'Email', className: 'font-mono', cell: (profile) => profile.email },
    {
      id: 'role',
      header: 'Role',
      cell: (profile) =>
        editable ? (
          <RoleSelect
            label={`Role ${profile.fullName}`}
            value={profile.role}
            disabled={!profile.isActive}
            onChange={(role) => change(profile, { role }, `Role ${profile.fullName} diubah.`)}
          />
        ) : (
          ROLE_LABELS[profile.role]
        ),
    },
    { id: 'status', header: 'Status', cell: (profile) => <UserStatus profile={profile} /> },
  ];
  if (manageData && editable) {
    columns.push({
      id: 'permissions',
      header: 'Hak akses',
      cell: (profile) => <PermissionsCell profile={profile} />,
    });
  }
  if (manageData) {
    columns.push({
      id: 'mfa',
      header: '2FA',
      cell: (profile) =>
        mfaUsers.data?.has(profile.userId) ? (
          <StatusDot tone="ok">Aktif</StatusDot>
        ) : mfaUsers.data ? (
          <span className="text-ink-muted">—</span>
        ) : null,
    });
  }
  if (editable) {
    columns.push({
      id: 'actions',
      header: 'Aksi',
      className: 'text-right',
      cell: (profile) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            size="sm"
            variant={profile.isActive ? 'secondary' : 'ghost'}
            onClick={() =>
              change(
                profile,
                { isActive: !profile.isActive },
                profile.isActive
                  ? `${profile.fullName} dinonaktifkan.`
                  : `${profile.fullName} diaktifkan kembali.`,
              )
            }
          >
            {profile.isActive ? 'Nonaktifkan' : 'Aktifkan'}
          </Button>
          {manageData ? (
            <UserDataMenu
              profile={profile}
              isSelf={profile.userId === me?.userId}
              hasMfa={mfaUsers.data?.has(profile.userId) ?? false}
            />
          ) : null}
        </div>
      ),
    });
  }

  return (
    <DataTable
      label="Pengguna"
      columns={columns}
      rows={result?.rows}
      rowKey={(profile) => profile.userId}
      total={result?.total ?? 0}
      table={table}
      search={{ placeholder: 'Cari nama atau email' }}
      filters={FILTERS}
      error={users.error?.message ?? null}
      onRetry={() => void users.refetch()}
      empty={
        <EmptyState
          title="Belum ada pengguna"
          description="Undang pengguna Admin lewat tombol Tambah pengguna."
        />
      }
    />
  );
}

export function UsersPage() {
  const me = useCurrentProfile().data;
  return (
    <ModuleRoute module="users">
      {(access) => (
        <ModulePage
          module="users"
          access={access}
          actions={
            me && canInviteUsers(me) ? <InviteUserDialog roles={invitableRoles(me)} /> : null
          }
        >
          <UsersTable access={access} />
        </ModulePage>
      )}
    </ModuleRoute>
  );
}
