// Modul 3 · Operator: menutup dan membuka kembali lift dari HP, dampaknya di aplikasi pengunjung.
import { expect, type Page } from '@playwright/test';
import type { TrainingModule } from '../script.ts';
import { DEMO_ACCOUNTS, openLogin, signIn, type Target } from './common.ts';

const REASON = 'Perawatan lift (latihan)';
const SCHEDULED = 'Pembersihan eskalator (latihan)';

/** Tanggal lokal `YYYY-MM-DDTHH:mm` beberapa hari lagi, untuk kolom datetime-local. */
function inDays(days: number, time: string): string {
  return `${new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10)}T${time}`;
}
const row = (page: Page) =>
  page.getByRole('row').filter({ hasText: REASON }).filter({ hasText: 'Sedang berlaku' }).first();

async function openVisitor(page: Page, target: Target) {
  await page.goto(new URL(`/v/${target.venueId}`, target.visitorUrl).href);
  await expect(page.getByTestId('venue-map')).toHaveAttribute('data-ready', 'true', {
    timeout: 30_000,
  });
}

export function operatorModule(target: Target): TrainingModule {
  return {
    file: 'modul-3-operator',
    title: 'Modul 3 · Operator',
    viewport: { width: 412, height: 915 },
    device: { isMobile: true, hasTouch: true },
    scenes: [
      {
        caption:
          'Operator menutup lift, eskalator, atau area sementara langsung dari HP. Rute pengunjung memutar otomatis tanpa publish.',
        act: (page) => openLogin(page, target),
      },
      {
        caption: 'Buka alamat Admin di browser HP dan masuk dengan akun Operator.',
        act: (page) => signIn(page, DEMO_ACCOUNTS.operator, target.password),
      },
      {
        caption:
          'Operator langsung masuk ke Penutupan. Ciutkan menu agar tabel lebih lega di layar HP.',
        act: async (page) => {
          await expect(page).toHaveURL(/\/closures/);
          await page.getByRole('button', { name: 'Ciutkan menu' }).click();
        },
      },
      {
        caption:
          'Pilih yang ditutup di kolom Konektor atau area. Ketik untuk mencari, misalnya lift.',
        act: async (page) => {
          await page.getByLabel('Konektor atau area').click();
          await page.keyboard.type('Lift Keb', { delay: 80 });
        },
      },
      {
        caption: 'Pilih Lift Keberangkatan, lalu tekan Tutup sementara.',
        act: async (page) => {
          await page.getByRole('option', { name: /^Lift Keberangkatan/ }).click();
          await page.getByRole('button', { name: 'Tutup sementara' }).click();
        },
      },
      {
        caption:
          'Bagian Dampak menjelaskan akibatnya: rute aksesibel ke lantai atas tidak tersedia selama lift ditutup.',
        holdMs: 8000,
      },
      {
        caption:
          'Alasan wajib diisi dan tampil ke pengunjung. Waktu selesai boleh kosong: penutupan berlaku sampai diakhiri.',
        act: async (page) => {
          await page
            .getByRole('dialog')
            .getByLabel('Alasan')
            .pressSequentially(REASON, { delay: 60 });
        },
      },
      {
        caption:
          'Simpan penutupan. Statusnya Sedang berlaku dan langsung dipakai aplikasi pengunjung.',
        act: async (page) => {
          await page.getByRole('button', { name: 'Simpan penutupan' }).click();
          await expect(page.getByText('Penutupan disimpan')).toBeVisible();
          await row(page).scrollIntoViewIfNeeded();
        },
        holdMs: 8000,
      },
      {
        caption:
          'Kolom Status menunjukkan Terjadwal, Sedang berlaku, atau Selesai. Saring daftar dengan Status atau kotak cari bila penutupan sudah banyak.',
        holdMs: 9000,
      },
      {
        caption:
          'Begini dari sisi pengunjung: peta venue yang sama. Rute dihitung tanpa lift yang ditutup.',
        act: (page) => openVisitor(page, target),
        holdMs: 8000,
      },
      {
        caption: 'Pengunjung mencari tujuan di lantai atas, misalnya Lounge Bisnis di L2.',
        act: async (page) => {
          await page
            .getByRole('searchbox', { name: 'Cari lokasi' })
            .pressSequentially('Lounge Bisnis', { delay: 90 });
          await page
            .locator('#search-results li')
            .filter({ hasText: 'Lounge Bisnis' })
            .first()
            .getByRole('button')
            .click();
        },
        holdMs: 8000,
      },
      {
        caption:
          'Rute ke sini menanyakan posisi pengunjung. Di lapangan cukup pindai QR titik asal; di sini kita pilih Check-in Mandiri 1 di lantai GF.',
        act: async (page) => {
          await page.locator('article').getByRole('button', { name: 'Rute ke sini' }).click();
          await page
            .getByRole('searchbox', { name: 'Cari lokasi' })
            .pressSequentially('Check-in Mandiri 1', {
              delay: 60,
            });
          await page
            .locator('#search-results li')
            .filter({ hasText: 'Check-in Mandiri 1' })
            .first()
            .getByRole('button')
            .click();
          await page.locator('article').getByRole('button', { name: 'Saya di sini' }).click();
          await expect(page.getByRole('region', { name: 'Rute' })).toBeVisible();
        },
        holdMs: 10_000,
      },
      {
        caption:
          'Rute biasa memutar lewat eskalator dan menampilkan alasan penutupan. Dengan Rute aksesibel (kursi roda), lantai atas tertutup sementara selama lift ditutup.',
        act: async (page) => {
          await page
            .getByRole('region', { name: 'Rute' })
            .getByText('Rute aksesibel (kursi roda)')
            .click();
        },
        holdMs: 11_000,
      },
      {
        caption: 'Lift sudah selesai dirawat? Kembali ke Penutupan di Admin.',
        act: async (page) => {
          await page.goto(new URL('/closures', target.adminUrl).href);
          await row(page).scrollIntoViewIfNeeded();
        },
      },
      {
        caption:
          'Perkiraan selesai berubah? Ubah waktu selesai tanpa membuat penutupan baru. Di sini kita tutup saja dialognya.',
        act: async (page) => {
          await row(page).getByRole('button', { name: 'Ubah waktu selesai' }).click();
        },
        holdMs: 7000,
      },
      {
        caption: 'Tekan Akhiri sekarang. Status berubah menjadi Selesai dan rute normal kembali.',
        act: async (page) => {
          await page.keyboard.press('Escape');
          await row(page).getByRole('button', { name: 'Akhiri sekarang' }).click();
          await expect(page.getByText('Penutupan diakhiri')).toBeVisible();
        },
        holdMs: 8000,
      },
      {
        caption:
          'Penutupan juga bisa dijadwalkan. Contoh: eskalator dibersihkan lusa pukul 08.00 sampai 12.00.',
        act: async (page) => {
          await page.getByLabel('Konektor atau area').click();
          await page.keyboard.type('Eskalator ke L', { delay: 80 });
          await page.getByRole('option', { name: /^Eskalator ke Lounge/ }).click();
          await page.getByRole('button', { name: 'Tutup sementara' }).click();
          const dialog = page.getByRole('dialog');
          await dialog.getByLabel('Alasan').pressSequentially(SCHEDULED, { delay: 50 });
          await dialog.getByLabel('Mulai').fill(inDays(2, '08:00'));
          await dialog.getByLabel('Selesai (opsional)').fill(inDays(2, '12:00'));
        },
        holdMs: 8000,
      },
      {
        caption:
          'Setelah disimpan statusnya Terjadwal. Pengunjung belum terdampak sampai waktu mulai tiba.',
        act: async (page) => {
          await page.getByRole('button', { name: 'Simpan penutupan' }).click();
          await page
            .getByRole('row')
            .filter({ hasText: SCHEDULED })
            .first()
            .scrollIntoViewIfNeeded();
        },
        holdMs: 8000,
      },
      {
        caption: 'Jadwal batal? Tekan Batalkan. Penutupan terjadwal hilang dari daftar.',
        act: async (page) => {
          await page
            .getByRole('row')
            .filter({ hasText: SCHEDULED })
            .first()
            .getByRole('button', { name: 'Batalkan' })
            .click();
          await expect(page.getByText('Penutupan dibatalkan')).toBeVisible();
        },
        holdMs: 7000,
      },
      {
        caption:
          'Menutup ruas jalur tertentu dilakukan Editor lewat klik kanan jalur di Editor Peta. Operator hanya bisa melihat peta.',
      },
      {
        caption:
          'Ragu dengan istilahnya? Ikon i di samping judul menjelaskan arti Penutupan, dan Bantuan membuka panduan lengkapnya.',
        act: async (page) => {
          await page.getByRole('button', { name: 'Arti Penutupan' }).click();
        },
        holdMs: 9000,
      },
      {
        caption:
          'Latihan: tutup satu eskalator dengan alasan dan waktu selesai, cek rute di HP, lalu akhiri. Lanjutkan ke daftar periksa kelulusan Modul 3.',
        act: async (page) => {
          await page.keyboard.press('Escape');
        },
        holdMs: 9000,
      },
    ],
  };
}
