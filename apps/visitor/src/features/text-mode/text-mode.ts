import { create } from 'zustand';
import { useInfoPointMode } from '../../infopoint/info-point-mode';

const KEY = 'panduarah.textMode';

function read(): boolean {
  try {
    return window.localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

// Pilihan per perangkat, tanpa cookie, seperti bahasa dan opt-out analitik.
const store = create<{ on: boolean }>(() => ({ on: read() }));

/**
 * Mode teks: peta tidak digambar, panel cari dan langkah rute memenuhi layar untuk pembaca layar
 * dan pengunjung yang tidak memakai peta. Info Point tidak ikut karena layarnya milik venue.
 */
export function useTextMode(): boolean {
  const on = store((s) => s.on);
  const infoPoint = useInfoPointMode();
  return on && infoPoint === null;
}

export function setTextMode(on: boolean): void {
  try {
    if (on) window.localStorage.setItem(KEY, '1');
    else window.localStorage.removeItem(KEY);
  } catch {
    // Penyimpanan diblokir: mode tetap berlaku sampai halaman ditutup.
  }
  store.setState({ on });
}
