import type { VenueId } from '@indoor/domain';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@indoor/ui';
import { useId } from 'react';
import { useAccessGroups } from './queries';

const PUBLIC = 'public';

/**
 * Pilihan "Kelompok akses" untuk jalur, konektor, atau area: publik (semua pengunjung) atau satu
 * kelompok. Kelompok dikelola di Pengaturan → Kelompok akses.
 */
export function AccessGroupSelect({
  venueId,
  value,
  disabled,
  onChange,
  subject,
}: {
  venueId: VenueId;
  value: string | null | undefined;
  disabled: boolean;
  onChange: (groupId: string | null) => void;
  /** Yang ditandai, untuk teks bantuan: "jalur ini", "konektor ini", "area ini". */
  subject: string;
}) {
  const id = useId();
  const groups = useAccessGroups(venueId).data ?? [];
  const current = value ?? null;
  const known = current === null || groups.some((g) => g.id === current);
  return (
    <div className="grid gap-1">
      <label htmlFor={id} className="font-bold">
        Kelompok akses
      </label>
      <Select
        value={known ? (current ?? PUBLIC) : ''}
        disabled={disabled}
        onValueChange={(next) => onChange(next === PUBLIC ? null : next)}
      >
        <SelectTrigger id={id}>
          <SelectValue placeholder="Kelompok tidak dikenal" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={PUBLIC}>Publik (semua pengunjung)</SelectItem>
          {groups.map((group) => (
            <SelectItem key={group.id} value={group.id}>
              {group.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-ink-muted text-sm">
        {current
          ? `Hanya anggota kelompok ini yang mendapat rute lewat ${subject}; pengunjung umum tidak melihatnya.`
          : groups.length
            ? `Pilih kelompok agar ${subject} hanya untuk anggotanya, misalnya lorong servis.`
            : 'Buat kelompok di Pengaturan → Kelompok akses untuk jalur khusus staf.'}
      </p>
    </div>
  );
}
