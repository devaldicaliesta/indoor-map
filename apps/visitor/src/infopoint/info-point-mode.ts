import { createContext, useContext } from 'react';
import { useMediaQuery } from '../app/use-media-query';

/** Layar Info Point yang sedang tampil; `null` di Visitor biasa. */
export interface InfoPointMode {
  code: string;
  /** Mode aksesibilitas: kontras tinggi, huruf besar, dan (potret) kontrol di sepertiga bawah. */
  accessible: boolean;
  setAccessible: (on: boolean) => void;
}

export const InfoPointModeContext = createContext<InfoPointMode | null>(null);

/** Di Info Point titik asal tetap dan pencarian memakai keyboard layar. */
export const useInfoPointMode = () => useContext(InfoPointModeContext);

/** Bagian bawah layar potret yang terjangkau dari kursi roda; semua kontrol masuk ke sini. */
export const LOWERED_FRACTION = 1 / 3;

/** Tata letak diturunkan: mode aksesibilitas aktif di layar potret. */
export function useLoweredLayout() {
  const accessible = useInfoPointMode()?.accessible ?? false;
  const portrait = useMediaQuery('(orientation: portrait)');
  return accessible && portrait;
}
