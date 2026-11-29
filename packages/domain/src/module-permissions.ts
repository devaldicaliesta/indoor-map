import { type AppRole, PERMISSION_MODULES, type PermissionModule } from './profile';

const MODULE_ROLES: Record<PermissionModule, readonly AppRole[]> = {
  locations: ['super_admin', 'admin', 'editor'],
  map: ['super_admin', 'admin', 'editor'],
  routes: ['super_admin', 'admin', 'editor'],
  closures: ['super_admin', 'admin', 'operator'],
  publish: ['super_admin', 'admin', 'editor'],
  users: ['super_admin', 'admin'],
};

export interface PermissionHolder {
  role: AppRole;
  modulePermissions?: readonly PermissionModule[] | null;
}

export function grantableModules(role: AppRole): PermissionModule[] {
  if (role === 'super_admin') return [];
  return PERMISSION_MODULES.filter((module) => MODULE_ROLES[module].includes(role));
}

export function hasModulePermission(user: PermissionHolder, module: PermissionModule): boolean {
  if (!MODULE_ROLES[module].includes(user.role)) return false;
  if (user.role === 'super_admin' || !user.modulePermissions) return true;
  return user.modulePermissions.includes(module);
}

export function modulesBeyondRole(
  role: AppRole,
  modules: readonly PermissionModule[],
): PermissionModule[] {
  const allowed = grantableModules(role);
  return modules.filter((module) => !allowed.includes(module));
}

export function normalizeModulePermissions(
  modules: readonly PermissionModule[],
): PermissionModule[] {
  return PERMISSION_MODULES.filter((module) => modules.includes(module));
}
