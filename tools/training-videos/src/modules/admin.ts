// Modul 1 · Super Admin dan Admin: venue, pengguna, publish, lisensi, kesehatan sistem.
import type { TrainingModule } from '../script.ts';
import { nav, openLogin, signIn, type Target } from './common.ts';

export function adminModule(target: Target): TrainingModule {
  return {
    file: 'modul-1-admin',
    title: 'Modul 1 · Super Admin dan Admin',
    viewport: { width: 1440, height: 900 },
    scenes: [
      {
        caption:
          'Selamat datang. Modul ini menunjukkan tugas Super Admin dan Admin: menyiapkan venue, mengelola pengguna, menerbitkan peta, serta memantau lisensi dan kesehatan sistem.',
        act: (page) => openLogin(page, target),
      },
      {
        caption:
          'Masuk di alamat Admin dengan email dan password. Akun baru diaktifkan lewat undangan email.',
        act: (page) => signIn(page, target.superAdmin, target.password),
      },
      {
        caption:
          'Dasbor merangkum keadaan venue aktif: lokasi, penutupan yang berlaku, dan versi yang sudah terbit.',
      },
      {
        caption:
          'Pemilih venue di kiri atas menentukan venue yang sedang dikerjakan. Semua menu mengikuti venue ini.',
        act: async (page) => {
          await page.getByRole('combobox', { name: 'Venue aktif' }).click();
        },
      },
      {
        caption: 'Tutup daftar dengan Esc. Kita lanjut ke menu Venue.',
        act: async (page) => {
          await page.keyboard.press('Escape');
          await nav(page, 'Venue');
        },
      },
      {
        caption:
          'Tab Gedung berisi gedung di venue ini beserta jumlah lantai dan footprint. Gedung default dibuka pertama oleh pengunjung.',
      },
      {
        caption:
          'Tombol Lantai membuka daftar lantai. Di sini Admin mengunggah denah (gambar, PDF, atau DXF) lalu mencocokkannya ke peta.',
        act: async (page) => {
          await page
            .getByRole('row', { name: /Terminal Keberangkatan/ })
            .getByRole('button', { name: 'Lantai' })
            .click();
        },
      },
      {
        caption:
          'Tab Semua venue dipakai untuk menambah venue baru atau mengubah alamat dan zona waktunya.',
        act: async (page) => {
          await page.keyboard.press('Escape');
          await page.getByRole('tab', { name: 'Semua venue' }).click();
        },
      },
      {
        caption:
          'Menu Pengguna khusus Super Admin. Setiap orang punya satu role: Admin, Editor, Operator, atau Viewer.',
        act: (page) => nav(page, 'Pengguna'),
      },
      {
        caption:
          'Tambah pengguna mengirim undangan. Pilih role sesuai tugasnya; berikan hak paling kecil yang cukup.',
        act: async (page) => {
          await page.getByRole('button', { name: 'Tambah pengguna' }).click();
        },
      },
      {
        caption:
          'Tombol Atur di kolom Hak akses membatasi pengguna ke venue tertentu, misalnya Editor yang hanya mengurus satu gedung.',
        act: async (page) => {
          await page.keyboard.press('Escape');
          await page
            .getByRole('row', { name: /Budi Santoso/ })
            .getByRole('button', { name: 'Atur' })
            .click();
        },
        holdMs: 8000,
      },
      {
        caption:
          'Pengguna yang keluar dari organisasi dinonaktifkan, bukan dihapus, agar jejak perubahannya tetap tercatat.',
        act: async (page) => {
          await page.keyboard.press('Escape');
        },
      },
      {
        caption:
          'Menu Publish: perubahan di editor belum terlihat pengunjung sampai diterbitkan. Versi published saat ini tampil di atas.',
        act: (page) => nav(page, 'Publish'),
      },
      {
        caption:
          'Tombol Terbitkan menjalankan validasi lebih dulu. Kesalahan wajib diperbaiki; peringatan boleh diterbitkan setelah ditinjau.',
        act: async (page) => {
          await page.getByRole('button', { name: 'Terbitkan' }).first().click();
        },
        holdMs: 9000,
      },
      {
        caption:
          'Lihat perubahan membandingkan draft dengan versi yang sedang terbit: lokasi, unit, dan jalur yang ditambah, diubah, atau dihapus.',
        act: async (page) => {
          await page.keyboard.press('Escape');
          await page.getByRole('button', { name: 'Lihat perubahan' }).click();
        },
        holdMs: 9000,
      },
      {
        caption:
          'Akses peta Publik atau Privat, tautan langsung, kode embed, dan riwayat versi ada di halaman yang sama. Versi lama bisa dipulihkan.',
        act: async (page) => {
          await page.keyboard.press('Escape');
          await page.mouse.wheel(0, 600);
        },
      },
      {
        caption:
          'Pengaturan berisi jenis fasilitas, tampilan, branding, instruksi arah, kelompok akses, dan sistem.',
        act: (page) => nav(page, 'Pengaturan'),
      },
      {
        caption:
          'Tab Branding mengatur logo dan warna aplikasi pengunjung; tab Kelompok akses membatasi area tertentu, misalnya khusus staf.',
        act: async (page) => {
          await page.getByRole('tab', { name: 'Branding' }).click();
        },
        holdMs: 9000,
      },
      {
        caption:
          'Tab Catatan adalah catatan audit: siapa mengubah apa dan kapan. Dipakai saat menelusuri perubahan.',
        act: async (page) => {
          await page.getByRole('tab', { name: 'Catatan' }).click();
        },
      },
      {
        caption:
          'Menu Lisensi menampilkan klien, masa berlaku, dan batas venue. Perpanjangan cukup dengan mengunggah berkas lisensi baru dari vendor.',
        act: (page) => nav(page, 'Lisensi'),
      },
      {
        caption:
          'Kesehatan sistem memeriksa database, penyimpanan, backup terakhir, dan laporan server. Bagikan halaman ini ke teknisi bila ada tanda merah.',
        act: (page) => nav(page, 'Kesehatan sistem'),
      },
      {
        caption: 'Catatan rilis versi terpasang juga ada di halaman ini, di bagian bawah.',
        act: async (page) => {
          await page.getByRole('heading', { name: /Catatan rilis/ }).scrollIntoViewIfNeeded();
        },
      },
      {
        caption:
          'Bantuan di setiap halaman membuka artikel yang relevan, dan Tur halaman memandu tombol demi tombol.',
        act: (page) => nav(page, 'Bantuan'),
      },
      {
        caption:
          'Latihan: tambah satu pengguna Editor, terbitkan venue, lalu cek riwayat versinya. Selesai, lanjutkan ke daftar periksa kelulusan Modul 1.',
        holdMs: 9000,
      },
    ],
  };
}
