import type { AdminTour } from '../../app/tour';

export const CLOSURES_TOUR: AdminTour = {
  id: 'closures',
  version: 1,
  steps: [
    {
      title: 'Penutupan',
      description:
        'Tutup sementara ruang, konektor, atau jalur, misalnya lift yang diperbaiki. Rute pengunjung langsung menghindarinya tanpa perlu publish.',
    },
    {
      target: 'closures-picker',
      requires: 'closure.manage',
      title: 'Tutup sementara',
      description:
        'Pilih konektor atau area, isi alasan dan waktunya. Untuk menutup ruas jalur, klik kanan jalurnya di Editor Peta.',
      side: 'bottom',
    },
    {
      target: 'table-toolbar',
      title: 'Cari dan saring',
      description:
        'Cari alasan, ruang, atau konektor, lalu saring per status (sedang berlaku, terjadwal, selesai) atau tanggal berlaku.',
      side: 'bottom',
    },
    {
      target: 'table-pagination',
      title: 'Halaman tabel',
      description: 'Atur jumlah baris per halaman dan pindah halaman.',
      side: 'top',
    },
  ],
};
