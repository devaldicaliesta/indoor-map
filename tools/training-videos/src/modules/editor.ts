// Modul 2 · Editor: menggambar peta, jalur dan konektor, lokasi, impor, lalu validasi.
import { expect, type Page } from '@playwright/test';
import type { TrainingModule } from '../script.ts';
import { DEMO_ACCOUNTS, nav, openLogin, signIn, type Target } from './common.ts';

const canvas = (page: Page) => page.getByTestId('editor-map');
const tool = (page: Page, name: string) =>
  page.getByRole('toolbar', { name: 'Alat gambar' }).getByRole('button', { name });

/** Klik titik relatif terhadap pusat kanvas (area kosong di bawah koridor lantai demo). */
async function drawSquare(page: Page) {
  const box = await canvas(page).boundingBox();
  if (!box) throw new Error('Kanvas editor tidak terlihat');
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2 + 170;
  const corners = [
    [-60, -40],
    [60, -40],
    [60, 40],
    [-60, 40],
    [-60, -40],
  ] as const;
  for (const [dx, dy] of corners) {
    await page.mouse.move(cx + dx, cy + dy, { steps: 12 });
    await page.mouse.click(cx + dx, cy + dy);
  }
}

export function editorModule(target: Target): TrainingModule {
  return {
    file: 'modul-2-editor',
    title: 'Modul 2 · Editor',
    viewport: { width: 1440, height: 900 },
    scenes: [
      {
        caption:
          'Modul ini untuk Editor: menggambar peta lantai, menyambungkan jalur dan konektor, serta mengisi lokasi.',
        act: (page) => openLogin(page, target),
      },
      {
        caption:
          'Masuk dengan akun Editor. Menu yang tidak menjadi tugas Editor ditandai baca atau tidak tampil.',
        act: (page) => signIn(page, DEMO_ACCOUNTS.editor, target.password),
      },
      {
        caption:
          'Buka Editor Peta. Semua perubahan tersimpan otomatis sebagai draft dan belum terlihat pengunjung sampai diterbitkan.',
        act: async (page) => {
          await nav(page, 'Editor Peta');
          await expect(canvas(page)).toHaveAttribute('data-ready', 'true', { timeout: 30_000 });
        },
      },
      {
        caption:
          'Pilih gedung dan lantai di bilah atas. Satu lantai disunting satu orang dalam satu waktu; yang lain melihat mode baca.',
      },
      {
        caption:
          'Alat di kiri: Pilih (V), Poligon (P), Garis (L), Titik (T), Jalur (J), dan Konektor (K). Snap ke sudut aktif; tahan Alt untuk mematikannya.',
        holdMs: 9000,
      },
      {
        caption:
          'Gambar unit dengan Poligon: klik tiap sudut, lalu klik titik pertama untuk menutup bentuk.',
        act: async (page) => {
          await tool(page, 'Poligon').click();
          await drawSquare(page);
        },
        holdMs: 7000,
      },
      {
        caption:
          'Salah gambar? Ctrl+Z membatalkan, Esc keluar dari alat. Di sini latihan kita batalkan.',
        act: async (page) => {
          await page.keyboard.press('Escape');
          await page.keyboard.press('Control+z');
          await tool(page, 'Pilih').click();
        },
      },
      {
        caption:
          'Daftar fitur di kiri mengelompokkan unit, koridor, lift, eskalator, tangga, dan fasilitas. Klik satu untuk melihat propertinya.',
        act: async (page) => {
          await page.getByRole('button', { name: /^Unit/ }).first().click();
          await page.getByRole('tabpanel').getByRole('button').nth(1).click();
        },
        holdMs: 8000,
      },
      {
        caption:
          'Panel kanan berisi properti: kode unit, kategori, dan aksesibilitas. Kode unit dipakai untuk menautkan lokasi.',
      },
      {
        caption:
          'Jalur (J) adalah garis yang dilalui rute. Konektor (K) menghubungkan lantai: lift, eskalator, tangga, atau pintu gedung.',
        act: async (page) => {
          await page.keyboard.press('Escape');
        },
      },
      {
        caption:
          'Tab Titik masuk menampilkan pintu unit yang belum tersambung ke jalur. Daftar kosong berarti semua unit bisa dicapai.',
        act: async (page) => {
          await page.getByRole('tab', { name: 'Titik masuk' }).click();
        },
      },
      {
        caption:
          'Tab Uji rute mencoba rute antara dua titik sebelum diterbitkan, termasuk antarlantai.',
        act: async (page) => {
          await page.getByRole('tab', { name: 'Uji rute' }).click();
        },
      },
      {
        caption:
          'Menu Lokasi berisi tempat yang dicari pengunjung: nama, tipe, kategori, jam buka, dan unit tempatnya berada.',
        act: (page) => nav(page, 'Lokasi'),
      },
      {
        caption:
          'Tambah lokasi membuka formulir. Tambahkan alias agar pencarian dengan kata lain tetap menemukannya.',
        act: async (page) => {
          await page.getByRole('button', { name: 'Tambah lokasi' }).click();
        },
        holdMs: 8000,
      },
      {
        caption:
          'Untuk ratusan lokasi, pakai Import: unduh template CSV atau Excel, isi, lalu unggah kembali.',
        act: async (page) => {
          await page.keyboard.press('Escape');
          await page.getByRole('button', { name: 'Import' }).click();
        },
        holdMs: 8000,
      },
      {
        caption:
          'Media menyimpan logo dan foto lokasi. Event & Promo menampilkan acara di aplikasi pengunjung.',
        act: async (page) => {
          await page.keyboard.press('Escape');
          await nav(page, 'Media');
        },
      },
      {
        caption:
          'Titik Asal adalah QR di lapangan dan Info Point. Pengunjung yang memindai QR langsung tahu posisinya.',
        act: (page) => nav(page, 'Titik Asal'),
      },
      {
        caption:
          'Sebelum meminta Admin menerbitkan, buka Publish dan tekan Validasi untuk memeriksa sendiri. Validasi tidak menerbitkan apa pun.',
        act: async (page) => {
          await nav(page, 'Publish');
          await page.getByRole('button', { name: 'Validasi' }).click();
        },
        holdMs: 9000,
      },
      {
        caption:
          'Latihan: gambar tiga unit dan satu koridor, sambungkan lift, uji rute, tambah lokasi, lalu Validasi. Lanjutkan ke daftar periksa kelulusan Modul 2.',
        holdMs: 9000,
      },
    ],
  };
}
