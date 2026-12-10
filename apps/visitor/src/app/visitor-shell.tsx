import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { BottomSheet } from '../components/bottom-sheet';
import { LanguagePicker } from '../components/language-picker';
import { SearchField } from '../components/search-field';
import type { SheetSnap } from '../components/sheet-snap';
import { useInfoPointMode } from '../infopoint/info-point-mode';
import { InfoPointShell } from './info-point-shell';
import { Brand, DemoBadge, Logo, MapArea } from './shell-parts';
import { useMediaQuery } from './use-media-query';

// Lebar panel kiri desktop mengikuti pola Visitor di 05-desain-ui.md.
export const DESKTOP_QUERY = '(min-width: 1024px)';
/** Tinggi header mengambang di HP (padding 12 px + kontrol 44 px + padding 12 px). */
export const MOBILE_HEADER_PX = 68;

/** Kerangka Visitor: panel kiri di desktop, peta penuh + bottom sheet di HP. */
export function VisitorShell({
  title,
  logoUrl = null,
  actions,
  map,
  search,
  mobileHeader,
  sheet,
  textMode = false,
  children,
}: {
  title?: string;
  /** Logo venue dari branding; tanpa ini header memakai ikon bawaan PanduArah. */
  logoUrl?: string | null;
  /** Tombol tambahan di header, di samping pemilih bahasa (misalnya info versi peta). */
  actions?: ReactNode;
  /** Peta venue; tanpa ini area peta kosong (beranda, venue yang belum terbit). */
  map?: ReactNode;
  /** Kolom cari yang berfungsi; tanpa ini kolom cari hanya bentuk. */
  search?: ReactNode;
  /** Pengganti kolom cari di header HP, misalnya tombol kembali dari detail. */
  mobileHeader?: ReactNode;
  /** Tinggi sheet HP yang dikendalikan halaman; tanpa ini sheet mengatur dirinya sendiri. */
  sheet?: { snap: SheetSnap; onSnapChange: (snap: SheetSnap) => void };
  /** Mode teks: tanpa peta dan sheet, panel menjadi halaman satu kolom di HP dan desktop. */
  textMode?: boolean;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const infoPoint = useInfoPointMode();
  const name = title ?? t('app.name');

  if (infoPoint) {
    return (
      <InfoPointShell name={name} logoUrl={logoUrl} actions={actions} map={map} search={search}>
        {children}
      </InfoPointShell>
    );
  }

  if (textMode) {
    return (
      <div className="min-h-dvh bg-surface">
        <div className="mx-auto grid max-w-2xl gap-4 p-(--panel-padding)">
          {/* Dua baris: nama venue panjang tidak mendorong tombol keluar layar HP 360 px. */}
          <header className="grid gap-3">
            <Brand name={name} logoUrl={logoUrl} />
            <div className="flex flex-wrap gap-2">
              {actions}
              <LanguagePicker />
            </div>
          </header>
          {search ?? <SearchField />}
          <main className="min-w-0">{children}</main>
        </div>
      </div>
    );
  }

  if (isDesktop) {
    return (
      <div className="grid h-dvh grid-cols-[380px_1fr] bg-canvas">
        <aside className="flex min-h-0 flex-col gap-4 border-line border-r bg-surface p-(--panel-padding)">
          <header className="flex items-center justify-between gap-3">
            <Brand name={name} logoUrl={logoUrl} />
            <div className="flex shrink-0 gap-2">
              {actions}
              <LanguagePicker />
            </div>
          </header>
          {search ?? <SearchField />}
          <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">{children}</div>
        </aside>
        <main className="min-w-0">
          <MapArea>{map}</MapArea>
        </main>
      </div>
    );
  }

  return (
    <div className="relative h-dvh overflow-hidden bg-canvas">
      {/* Sheet penuh menutup seluruh peta: kontrolnya dikeluarkan dari Tab dan pembaca layar. */}
      <main className="absolute inset-0" inert={sheet?.snap === 'full'}>
        <MapArea>{map}</MapArea>
      </main>
      <header className="absolute inset-x-0 top-0 z-20 flex gap-2 p-3">
        {logoUrl && !mobileHeader ? (
          <div className="flex size-(--control-height) shrink-0 items-center justify-center rounded-sm border border-line bg-surface p-1 shadow-float empty:hidden">
            <Logo key={logoUrl} url={logoUrl} className="max-h-full max-w-full object-contain" />
          </div>
        ) : null}
        {mobileHeader ?? (
          <div className="min-w-0 flex-1 rounded-sm shadow-float">{search ?? <SearchField />}</div>
        )}
        {actions ? <div className="shrink-0 rounded-sm shadow-float">{actions}</div> : null}
        <LanguagePicker className="shadow-float" />
      </header>
      {/* HP tidak menampilkan Brand; penanda demo melayang tepat di bawah header. */}
      <div className="pointer-events-none absolute left-3 z-20" style={{ top: MOBILE_HEADER_PX }}>
        <DemoBadge className="shadow-float" />
      </div>
      <BottomSheet
        snap={sheet?.snap}
        onSnapChange={sheet?.onSnapChange}
        // Halaman tanpa peta hanya berisi pesan; sheet intip menyembunyikan arahan dan tombolnya.
        initialSnap={map ? 'peek' : 'half'}
      >
        <div className="grid gap-3 pt-1">
          {/* Halaman dengan kolom cari memakai sheet untuk chip dan hasil; nama venue tetap dibacakan. */}
          <h1 className={search ? 'sr-only' : 'font-bold text-lg'}>{name}</h1>
          {children}
        </div>
      </BottomSheet>
    </div>
  );
}
