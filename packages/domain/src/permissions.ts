import { hasModulePermission, type PermissionHolder } from './module-permissions';
import { APP_ROLES, type AppRole, type PermissionModule, type Profile } from './profile';

/**
 * Matriks akses per role (docs/spec/05-user-flow.md "Struktur menu Admin").
 * Satu sumber untuk UI; server menegakkan aturan yang sama lewat RLS dan fungsi `app.*`.
 */
export const ADMIN_MODULES = [
  'dashboard',
  'venues',
  'map_editor',
  'locations',
  'media',
  'closures',
  'events',
  'placements',
  'origin_points',
  'publish',
  'analytics',
  'settings',
  'users',
  'integrations',
  'license',
  'system_health',
] as const;
export type AdminModule = (typeof ADMIN_MODULES)[number];

/** `edit`: boleh mengubah; `read`: hanya melihat. Role tanpa entri tidak melihat modulnya. */
export type ModuleAccess = 'edit' | 'read';

const MODULE_ACCESS: Record<AdminModule, Partial<Record<AppRole, ModuleAccess>>> = {
  dashboard: { super_admin: 'read', admin: 'read', editor: 'read', viewer: 'read' },
  venues: { super_admin: 'edit', admin: 'edit', editor: 'read', viewer: 'read' },
  map_editor: {
    super_admin: 'edit',
    admin: 'edit',
    editor: 'edit',
    operator: 'read',
    viewer: 'read',
  },
  locations: { super_admin: 'edit', admin: 'edit', editor: 'edit', viewer: 'read' },
  media: { super_admin: 'edit', admin: 'edit', editor: 'edit', viewer: 'read' },
  closures: {
    super_admin: 'edit',
    admin: 'edit',
    operator: 'edit',
    editor: 'read',
    viewer: 'read',
  },
  events: { super_admin: 'edit', admin: 'edit', editor: 'edit', viewer: 'read' },
  placements: { super_admin: 'edit', admin: 'edit', editor: 'edit', viewer: 'read' },
  origin_points: { super_admin: 'edit', admin: 'edit', editor: 'edit', viewer: 'read' },
  // Editor hanya menjalankan validasi; tombol Publish/Rollback diatur per aksi.
  publish: { super_admin: 'edit', admin: 'edit', editor: 'edit', viewer: 'read' },
  analytics: { super_admin: 'edit', admin: 'edit', viewer: 'read' },
  settings: { super_admin: 'edit', admin: 'edit', editor: 'read', viewer: 'read' },
  users: { super_admin: 'edit' },
  integrations: { super_admin: 'edit' },
  license: { super_admin: 'edit' },
  system_health: { super_admin: 'edit' },
};

export function moduleAccess(role: AppRole, module: AdminModule): ModuleAccess | null {
  return MODULE_ACCESS[module][role] ?? null;
}

export function visibleModules(role: AppRole): { module: AdminModule; access: ModuleAccess }[] {
  return ADMIN_MODULES.flatMap((module) => {
    const access = moduleAccess(role, module);
    return access ? [{ module, access }] : [];
  });
}

/** Aksi yang tombolnya disembunyikan per role; server tetap menegakkan lewat RLS/`app.*`. */
export const ADMIN_ACTIONS = [
  'venue.edit',
  'map.edit',
  'route.edit',
  'location.edit',
  'media.edit',
  'closure.manage',
  'event.edit',
  'placement.edit',
  'placement.moderate',
  'origin_point.edit',
  'info_point.device',
  'publish.validate',
  'publish.publish',
  'publish.rollback',
  'publish.export',
  'settings.edit',
  'settings.system',
  'user.manage',
  'integration.manage',
  'license.manage',
] as const;
export type AdminAction = (typeof ADMIN_ACTIONS)[number];

const ACTION_ROLES: Record<AdminAction, readonly AppRole[]> = {
  'venue.edit': ['super_admin', 'admin'],
  'map.edit': ['super_admin', 'admin', 'editor'],
  'route.edit': ['super_admin', 'admin', 'editor'],
  'location.edit': ['super_admin', 'admin', 'editor'],
  'media.edit': ['super_admin', 'admin', 'editor'],
  'closure.manage': ['super_admin', 'admin', 'operator'],
  'event.edit': ['super_admin', 'admin', 'editor'],
  'placement.edit': ['super_admin', 'admin', 'editor'],
  // Menyetujui atau menolak iklan (TC-SEC-83); server: `app.can_moderate_placements()`.
  'placement.moderate': ['super_admin', 'admin'],
  'origin_point.edit': ['super_admin', 'admin', 'editor'],
  // Pairing, cabut, reload, dan "Wajib pairing" perangkat Info Point (TC-SEC-77).
  'info_point.device': ['super_admin', 'admin'],
  'publish.validate': ['super_admin', 'admin', 'editor'],
  'publish.publish': ['super_admin', 'admin'],
  'publish.rollback': ['super_admin', 'admin'],
  'publish.export': ['super_admin', 'admin'],
  'settings.edit': ['super_admin', 'admin'],
  'settings.system': ['super_admin'],
  'user.manage': ['super_admin'],
  'integration.manage': ['super_admin'],
  'license.manage': ['super_admin'],
};

export function can(role: AppRole, action: AdminAction): boolean {
  return ACTION_ROLES[action].includes(role);
}

const ACTION_MODULE: Partial<Record<AdminAction, PermissionModule>> = {
  'map.edit': 'map',
  'route.edit': 'routes',
  'location.edit': 'locations',
  'closure.manage': 'closures',
  'publish.validate': 'publish',
  'publish.publish': 'publish',
  'publish.rollback': 'publish',
  'publish.export': 'publish',
  'user.manage': 'users',
};

export function canUser(user: PermissionHolder, action: AdminAction): boolean {
  const module = ACTION_MODULE[action];
  return can(user.role, action) && (module === undefined || hasModulePermission(user, module));
}

/**
 * Aksi yang mengubah konten venue. Server menolaknya selama lisensi tidak berlaku, termasuk
 * masa tenggang (`app.can_edit`, `can_manage`, `can_manage_closures` mensyaratkan
 * `app.license_active`). Validasi, pengguna, pengaturan sistem, dan lisensi tetap terbuka agar
 * perpanjangan bisa dipasang.
 */
const LICENSE_GATED_ACTIONS: ReadonlySet<AdminAction> = new Set<AdminAction>([
  'venue.edit',
  'map.edit',
  'route.edit',
  'location.edit',
  'media.edit',
  'closure.manage',
  'event.edit',
  'placement.edit',
  'placement.moderate',
  'origin_point.edit',
  'info_point.device',
  'publish.publish',
  'publish.rollback',
  'settings.edit',
  'integration.manage',
]);

/** `false` bila aksi ini dikunci karena lisensi tidak berlaku (Admin hanya-baca). */
export function licenseAllows(action: AdminAction, licenseActive: boolean): boolean {
  return licenseActive || !LICENSE_GATED_ACTIONS.has(action);
}

/** Yang menentukan akses pengguna: role dan apakah ia menjangkau semua venue (T-611a). */
export type AdminUser = Pick<Profile, 'role' | 'allVenues'> &
  Partial<Pick<Profile, 'modulePermissions'>>;

/** Admin venue = pengguna trial ter-hosting: role `admin`, hanya venue keanggotaannya. */
function isVenueAdmin(user: AdminUser): boolean {
  return user.role === 'admin' && !user.allVenues;
}

/**
 * Seperti `moduleAccess`, ditambah satu pengecualian: Admin venue melihat modul Pengguna dalam
 * mode baca (anggota venue-nya) untuk mengundang anggota. Server: `user_invite_check` (0046).
 */
const MODULE_PERMISSIONS: Partial<Record<AdminModule, readonly PermissionModule[]>> = {
  map_editor: ['map', 'routes'],
  locations: ['locations'],
  closures: ['closures'],
  publish: ['publish'],
  users: ['users'],
};

export function moduleAccessFor(user: AdminUser, module: AdminModule): ModuleAccess | null {
  if (module === 'users' && isVenueAdmin(user)) return 'read';
  const access = moduleAccess(user.role, module);
  const required = MODULE_PERMISSIONS[module];
  if (access !== 'edit' || !required) return access;
  return required.some((m) => hasModulePermission(user, m)) ? 'edit' : 'read';
}

export function visibleModulesFor(
  user: AdminUser,
): { module: AdminModule; access: ModuleAccess }[] {
  return ADMIN_MODULES.flatMap((module) => {
    const access = moduleAccessFor(user, module);
    return access ? [{ module, access }] : [];
  });
}

/** Super Admin mengundang ke instalasi; Admin venue mengundang ke venue-nya (batas trial). */
export function canInviteUsers(user: AdminUser): boolean {
  return user.role === 'super_admin' || (isVenueAdmin(user) && hasModulePermission(user, 'users'));
}

/** Role yang boleh diberikan saat mengundang: Admin venue tidak pernah membuat Super Admin. */
export function invitableRoles(user: AdminUser): readonly AppRole[] {
  return isVenueAdmin(user) ? APP_ROLES.filter((role) => role !== 'super_admin') : APP_ROLES;
}
