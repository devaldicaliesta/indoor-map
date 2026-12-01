import type { VenueId } from '@indoor/domain';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@indoor/ui';
import { useAccessGroups } from '../../access-groups/queries';
import { useTestRouteStore } from './test-route-store';

const PUBLIC = 'public';

/**
 * Rute untuk siapa: pengunjung umum (tanpa jalur terbatas) atau anggota satu kelompok akses.
 * Tidak tampil bila venue belum punya kelompok.
 */
export function AudienceSelect({ venueId }: { venueId: VenueId }) {
  const groups = useAccessGroups(venueId).data ?? [];
  const accessGroup = useTestRouteStore((s) => s.accessGroup);
  if (groups.length === 0) return null;
  const known = accessGroup === null || groups.some((g) => g.id === accessGroup);
  return (
    <div className="grid grid-cols-[auto_1fr] items-center gap-2">
      <label htmlFor="test-route-audience" className="text-ink-muted text-sm">
        Rute untuk
      </label>
      <Select
        value={known ? (accessGroup ?? PUBLIC) : PUBLIC}
        onValueChange={(value) =>
          useTestRouteStore.getState().setAccessGroup(value === PUBLIC ? null : value)
        }
      >
        <SelectTrigger id="test-route-audience">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={PUBLIC}>Pengunjung umum</SelectItem>
          {groups.map((group) => (
            <SelectItem key={group.id} value={group.id}>
              Anggota {group.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
