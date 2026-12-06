import { cn } from '@indoor/ui';
import type { ReactNode } from 'react';
import { LanguagePicker } from '../components/language-picker';
import { SearchField } from '../components/search-field';
import { AccessibilityToggle } from '../infopoint/accessibility-toggle';
import { LOWERED_FRACTION, useLoweredLayout } from '../infopoint/info-point-mode';
import { Brand, MapArea } from './shell-parts';
import { useMediaQuery } from './use-media-query';

/**
 * Kerangka Info Point (05-desain-ui.md): potret = peta di atas, panel selebar layar di bawah;
 * lanskap = peta kiri, panel kanan selebar keyboard layar (10 tombol 60 px). Tombol mode
 * aksesibilitas selalu di dasar panel.
 *
 * Mode aksesibilitas di layar potret ("diturunkan"): peta memenuhi layar dan semua kontrol ada
 * di sepertiga bawah (jangkauan pengguna kursi roda); kolom kontrol peta di kanan panel,
 * selebar tombol 2D/3D. Kedua tata letak memakai pohon elemen yang sama agar peta, kolom cari,
 * dan lantai yang dipilih tidak dipasang ulang saat mode berganti.
 */
export function InfoPointShell({
  name,
  logoUrl,
  actions,
  map,
  search,
  children,
}: {
  name: string;
  logoUrl: string | null;
  actions?: ReactNode;
  map?: ReactNode;
  search?: ReactNode;
  children: ReactNode;
}) {
  const portrait = useMediaQuery('(orientation: portrait)');
  const lowered = useLoweredLayout();
  const tools = (
    <div className="flex shrink-0 gap-2">
      {actions}
      <LanguagePicker />
    </div>
  );
  return (
    <div
      className={cn(
        'h-dvh bg-canvas',
        lowered
          ? 'relative overflow-hidden'
          : portrait
            ? 'grid grid-rows-[minmax(0,1fr)_minmax(0,55dvh)]'
            : 'grid grid-cols-[1fr_760px]',
      )}
    >
      <main className={lowered ? 'absolute inset-0' : 'min-h-0 min-w-0'}>
        <MapArea>{map}</MapArea>
      </main>
      <aside
        className={cn(
          'flex min-h-0 flex-col bg-surface p-(--panel-padding)',
          lowered
            ? 'absolute bottom-0 left-0 right-[calc(2*var(--control-height)+24px)] gap-3 border-line border-t border-r'
            : cn('gap-4', portrait ? 'border-line border-t' : 'border-line border-l'),
        )}
        style={lowered ? { height: `${LOWERED_FRACTION * 100}dvh` } : undefined}
        data-layout={lowered ? 'lowered' : 'default'}
      >
        {lowered ? null : (
          <header className="flex items-center justify-between gap-3">
            <Brand name={name} logoUrl={logoUrl} />
            {tools}
          </header>
        )}
        {search ?? <SearchField />}
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">{children}</div>
        <footer className="flex items-center justify-between gap-2">
          <AccessibilityToggle />
          {lowered ? tools : null}
        </footer>
      </aside>
      {lowered ? (
        // Nama venue tetap terbaca di atas peta tanpa perlu disentuh.
        <div className="pointer-events-none absolute top-3 left-3 max-w-[calc(100%-1.5rem)] rounded-sm border border-line bg-surface px-4 py-2 shadow-float">
          <Brand name={name} logoUrl={logoUrl} />
        </div>
      ) : null}
    </div>
  );
}
