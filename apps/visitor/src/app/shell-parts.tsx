import { Badge, BrandSymbol, isDemoMode } from '@indoor/ui';
import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';

export function MapArea({ children }: { children?: ReactNode }) {
  const { t } = useTranslation();
  return (
    <section aria-label={t('map.label')} className="h-full w-full bg-canvas">
      {children}
    </section>
  );
}

/** Logo venue; nama venue selalu tertulis di dekatnya, jadi gambarnya dekoratif. */
export function Logo({ url, className }: { url: string; className: string }) {
  // Berkas logo bisa sudah diganti di draft sebelum publish berikutnya; tanda bawaan dipakai.
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <img src={url} alt="" className={className} onError={() => setFailed(true)} />;
}

export function Brand({ name, logoUrl }: { name: string; logoUrl: string | null }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      {logoUrl ? (
        <Logo key={logoUrl} url={logoUrl} className="h-8 w-auto max-w-28 shrink-0 object-contain" />
      ) : (
        // Venue tanpa logo memakai ikon bawaan PanduArah; nama venue tetap yang dibacakan.
        <BrandSymbol label="" className="h-7" />
      )}
      {/* Penanda demo di bawah nama agar nama venue tidak terpotong di panel sempit. */}
      <div className="grid min-w-0 justify-items-start">
        <h1 className="max-w-full truncate font-bold">{name}</h1>
        <DemoBadge />
      </div>
    </div>
  );
}

const demo = isDemoMode();

/** Penanda server demo penjualan vendor (deploy/demo.sh); di server klien tidak pernah tampil. */
export function DemoBadge({ className }: { className?: string }) {
  const { t } = useTranslation();
  if (!demo) return null;
  return (
    <Badge variant="signal" className={className}>
      {t('demo.badge')}
    </Badge>
  );
}
