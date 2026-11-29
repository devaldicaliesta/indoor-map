import { describe, expect, it } from 'vitest';
import {
  ADMIN_ACTIONS,
  APP_ROLES,
  can,
  canInviteUsers,
  canUser,
  grantableModules,
  hasModulePermission,
  moduleAccessFor,
  modulesBeyondRole,
  normalizeModulePermissions,
  PERMISSION_MODULES,
  type PermissionModule,
} from '../src';

const editor = (modulePermissions: PermissionModule[] | null) => ({
  role: 'editor' as const,
  allVenues: true,
  modulePermissions,
});

describe('grantableModules', () => {
  it('modul yang bisa diberikan tidak melebihi role', () => {
    expect(grantableModules('admin')).toEqual([
      'locations',
      'map',
      'routes',
      'closures',
      'publish',
      'users',
    ]);
    expect(grantableModules('editor')).toEqual(['locations', 'map', 'routes', 'publish']);
    expect(grantableModules('operator')).toEqual(['closures']);
    expect(grantableModules('viewer')).toEqual([]);
  });

  it('Super Admin tidak pernah dibatasi', () => {
    expect(grantableModules('super_admin')).toEqual([]);
    for (const module of PERMISSION_MODULES) {
      expect(hasModulePermission({ role: 'super_admin', modulePermissions: [] }, module)).toBe(
        true,
      );
    }
  });
});

describe('modulesBeyondRole', () => {
  it('Viewer diberi izin publish ditolak', () => {
    expect(modulesBeyondRole('viewer', ['publish'])).toEqual(['publish']);
  });

  it('Editor tidak bisa diberi Penutupan atau Pengguna', () => {
    expect(modulesBeyondRole('editor', ['locations', 'closures', 'users'])).toEqual([
      'closures',
      'users',
    ]);
    expect(modulesBeyondRole('operator', ['closures'])).toEqual([]);
  });
});

describe('normalizeModulePermissions', () => {
  it('urutan tetap dan tanpa duplikat', () => {
    expect(normalizeModulePermissions(['routes', 'map', 'map', 'locations'])).toEqual([
      'locations',
      'map',
      'routes',
    ]);
  });
});

describe('canUser', () => {
  it('hanya lokasi: tidak bisa mengubah peta, rute, atau publish', () => {
    const user = editor(['locations']);
    expect(canUser(user, 'location.edit')).toBe(true);
    expect(canUser(user, 'map.edit')).toBe(false);
    expect(canUser(user, 'route.edit')).toBe(false);
    expect(canUser(user, 'publish.validate')).toBe(false);
    expect(canUser(user, 'event.edit')).toBe(true);
  });

  it('tanpa batasan sama dengan role', () => {
    for (const role of APP_ROLES) {
      for (const action of ADMIN_ACTIONS) {
        expect(canUser({ role, modulePermissions: null }, action)).toBe(can(role, action));
      }
    }
  });

  it('izin tidak pernah melebihi role', () => {
    const viewer = { role: 'viewer' as const, modulePermissions: [...PERMISSION_MODULES] };
    for (const action of ADMIN_ACTIONS) {
      expect(canUser(viewer, action)).toBe(can('viewer', action));
    }
  });
});

describe('moduleAccessFor', () => {
  it('modul tanpa izin terlihat dalam mode baca', () => {
    const user = editor(['locations']);
    expect(moduleAccessFor(user, 'locations')).toBe('edit');
    expect(moduleAccessFor(user, 'map_editor')).toBe('read');
    expect(moduleAccessFor(user, 'publish')).toBe('read');
    expect(moduleAccessFor(user, 'events')).toBe('edit');
  });

  it('Editor Peta tetap bisa diubah bila memegang Peta atau Rute', () => {
    expect(moduleAccessFor(editor(['routes']), 'map_editor')).toBe('edit');
    expect(moduleAccessFor(editor(['map']), 'map_editor')).toBe('edit');
    expect(moduleAccessFor(editor([]), 'map_editor')).toBe('read');
  });

  it('modul yang tidak dilihat role tetap tersembunyi', () => {
    expect(moduleAccessFor(editor([]), 'users')).toBeNull();
  });
});

describe('canInviteUsers', () => {
  it('Admin venue tanpa izin Pengguna tidak bisa mengundang', () => {
    const venueAdmin = { role: 'admin' as const, allVenues: false };
    expect(canInviteUsers({ ...venueAdmin, modulePermissions: null })).toBe(true);
    expect(canInviteUsers({ ...venueAdmin, modulePermissions: ['map'] })).toBe(false);
  });
});
