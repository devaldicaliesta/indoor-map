import type { AdminTour } from '../../app/tour';

export const EVENTS_TOUR: AdminTour = {
  id: 'events',
  version: 1,
  steps: [
    {
      title: 'Event & Promo',
      description:
        'Acara dan promosi venue, misalnya seminar atau diskon. Tampil di Visitor sesuai jadwalnya, tanpa perlu publish.',
    },
    {
      target: 'events-add',
      requires: 'event.edit',
      title: 'Tambah event',
      description:
        'Isi judul dan ringkasan (ID/EN), jadwal beserta pengulangannya, gambar, lalu tautkan ke lokasi atau titik di peta.',
      side: 'right',
    },
    {
      target: 'table-toolbar',
      title: 'Cari dan saring',
      description:
        'Cari judul atau ringkasan, lalu saring per jenis, status, tanggal, atau lokasi.',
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
