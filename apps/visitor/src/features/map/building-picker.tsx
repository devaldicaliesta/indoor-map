import type { SnapshotBuilding } from '@indoor/domain';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@indoor/ui';
import { useTranslation } from 'react-i18next';

/** Pemilih gedung, hanya bila venue punya lebih dari satu gedung. */
export function BuildingPicker({
  buildings,
  value,
  onChange,
  compact = false,
  className,
}: {
  buildings: readonly SnapshotBuilding[];
  value: string | null;
  onChange: (buildingId: string) => void;
  /** Kolom kontrol sempit: tombol menampilkan kode gedung, daftar tetap nama lengkap. */
  compact?: boolean;
  className?: string;
}) {
  const { t } = useTranslation();
  if (buildings.length < 2 || !value) return null;
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={t('map.building')} className={className}>
        {compact ? (
          <SelectValue>{buildings.find((b) => b.id === value)?.code}</SelectValue>
        ) : (
          <SelectValue />
        )}
      </SelectTrigger>
      <SelectContent>
        {buildings.map((building) => (
          <SelectItem key={building.id} value={building.id}>
            {building.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
