// Bagian murni pembuat video pelatihan: bentuk naskah, batas durasi, teks di layar, dan
// tampilan terminal untuk modul Teknisi. Tanpa browser, agar bisa diuji dengan Vitest.
import type { BrowserContextOptions, Page } from '@playwright/test';

/** Satu adegan: teks di layar, aksi di aplikasi (boleh kosong), lalu jeda agar teks terbaca. */
export interface Scene {
  caption: string;
  act?: (page: Page) => Promise<void>;
  /** Jeda minimal setelah aksi, bila hasil aksinya perlu diamati lebih lama dari teksnya. */
  holdMs?: number;
}

export interface TrainingModule {
  /** Nama berkas video tanpa ekstensi, sama dengan rujukan di docs/pelatihan. */
  file: string;
  title: string;
  viewport: { width: number; height: number };
  /** Emulasi perangkat tambahan, mis. layar sentuh untuk modul Operator di HP. */
  device?: BrowserContextOptions;
  scenes: Scene[];
}

/** Batas durasi video per modul (T-606): 3–7 menit. */
export const MIN_SECONDS = 180;
export const MAX_SECONDS = 420;

/** Jeda bawaan: cukup untuk membaca teks ±25 kata dengan tenang. */
export function holdFor(caption: string): number {
  const words = caption.trim().split(/\s+/).length;
  return Math.max(5000, words * 600);
}

/** Lama adegan tetap tampil setelah aksinya selesai. */
export function sceneHold(scene: Scene): number {
  return Math.max(scene.holdMs ?? 0, holdFor(scene.caption));
}

export function durationProblem(seconds: number): string | null {
  if (seconds < MIN_SECONDS) return `terlalu pendek (${Math.round(seconds)} dtk < ${MIN_SECONDS})`;
  if (seconds > MAX_SECONDS) return `terlalu panjang (${Math.round(seconds)} dtk > ${MAX_SECONDS})`;
  return null;
}

/** Gambar teks di layar dari `window.__pelatihanCaption`. String agar bisa jadi init script. */
export const CAPTION_RENDERER = `(() => {
  const state = window.__pelatihanCaption;
  if (!state) return;
  const draw = () => {
    let box = document.getElementById('pelatihan-caption');
    if (!box) {
      box = document.createElement('div');
      box.id = 'pelatihan-caption';
      box.setAttribute('aria-hidden', 'true');
      box.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);' +
        'z-index:2147483647;box-sizing:border-box;width:max-content;max-width:min(92vw,1100px);' +
        'padding:12px 20px;border-radius:12px;background:rgba(15,23,42,.92);color:#fff;' +
        'font:500 clamp(15px,1.6vw,20px)/1.45 system-ui,sans-serif;' +
        'box-shadow:0 8px 30px rgba(0,0,0,.35);pointer-events:none;text-align:center';
      const head = document.createElement('div');
      head.style.cssText = 'font-size:13px;letter-spacing:.04em;opacity:.75;margin-bottom:4px';
      const text = document.createElement('div');
      box.append(head, text);
      document.body.append(box);
    }
    box.firstChild.textContent = state.title + ' · ' + state.step;
    box.lastChild.textContent = state.text;
  };
  if (document.body) draw();
  else document.addEventListener('DOMContentLoaded', draw, { once: true });
})()`;

export interface CaptionState {
  title: string;
  step: string;
  text: string;
}

/**
 * Skrip yang memasang teks adegan lalu menggambarnya. Juga didaftarkan sebagai init script agar
 * halaman hasil navigasi penuh langsung menampilkan teks adegan terbaru, bukan teks lama.
 */
export function captionScript(state: CaptionState): string {
  return `window.__pelatihanCaption = ${JSON.stringify(state)};${CAPTION_RENDERER}`;
}

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const escapeHtml = (value: string) => value.replace(/[&<>"]/g, (c) => ESCAPES[c] ?? c);

/** Buang kode warna ANSI dari log skrip; hanya tebal `==>` yang dipertahankan sebagai penanda. */
export function stripAnsi(line: string): string {
  // biome-ignore lint/suspicious/noControlCharactersInRegex: kode escape ANSI memang diawali ESC.
  return line.replace(/\u001b\[[0-9;]*m/g, '');
}

/** Halaman terminal kosong untuk diisi baris demi baris oleh perekam. */
export function terminalHtml(title: string): string {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
<style>
  html,body{margin:0;height:100%;background:#0b1020;color:#d7dde8}
  #term{box-sizing:border-box;height:100%;padding:28px 36px 150px;overflow:hidden;
    font:16px/1.5 ui-monospace,'DejaVu Sans Mono',monospace;white-space:pre-wrap}
  .prompt{color:#7dd3fc}.step{color:#fbbf24;font-weight:700}.cmd{color:#fff}
</style></head><body><div id="term"></div></body></html>`;
}

/** Kelas CSS baris log: langkah skrip (`==>`) disorot agar alurnya mudah diikuti. */
export function lineClass(line: string): string {
  return line.startsWith('==>') ? 'step' : '';
}
