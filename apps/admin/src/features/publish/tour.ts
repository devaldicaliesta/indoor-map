import type { AdminTour } from '../../app/tour';

export const PUBLISH_TOUR: AdminTour = {
  id: 'publish',
  version: 1,
  steps: [
    {
      title: 'Publish',
      description:
        'Perubahan di Editor Peta dan Lokasi tersimpan sebagai draft. Pengunjung baru melihatnya setelah draft diterbitkan di sini.',
    },
    {
      target: 'publish-validation',
      requires: 'publish.validate',
      title: 'Validasi dulu',
      description:
        'Validasi memeriksa draft, misalnya unit yang tumpang tindih, kode unit ganda, atau graf jalur yang terputus. Error wajib diperbaiki sebelum terbit; Peringatan boleh diterima.',
      side: 'top',
    },
    {
      target: 'publish-changes',
      requires: 'publish.validate',
      title: 'Ringkasan perubahan',
      description: 'Lihat apa saja yang berubah dibanding versi yang sedang dibaca pengunjung.',
      side: 'top',
    },
    {
      target: 'publish-preview',
      requires: 'publish.validate',
      title: 'Pratinjau',
      description: 'Coba draft di tampilan Visitor sebelum terbit, termasuk cari lokasi dan rute.',
      side: 'top',
    },
    {
      target: 'publish-button',
      requires: 'publish.publish',
      title: 'Terbitkan',
      description:
        'Membuat versi baru yang langsung dibaca Visitor dan Info Point. Bila ada Error, penerbitan ditolak dan temuannya ditampilkan.',
      side: 'left',
    },
    {
      target: 'publish-active',
      title: 'Versi published',
      description:
        'Versi yang sedang dibaca pengunjung. Export mengunduh versi ini sebagai GeoJSON atau IMDF untuk GIS dan sistem lain.',
      side: 'bottom',
    },
    {
      target: 'publish-privacy',
      requires: 'venue.edit',
      title: 'Akses peta',
      description:
        'Publik: siapa pun yang punya tautan bisa membuka peta. Privat: hanya pengguna yang masuk dan punya akses ke venue ini.',
      side: 'top',
    },
    {
      target: 'publish-embed',
      title: 'Bagikan dan embed',
      description:
        'Salin tautan langsung, kode embed peta, atau minimap satu lokasi untuk dipasang di website pengelola gedung.',
      side: 'top',
    },
    {
      target: 'publish-history',
      title: 'Riwayat versi',
      description:
        'Semua versi yang pernah terbit. Bila versi baru bermasalah, Rollback menerbitkan ulang versi lama.',
      side: 'top',
    },
  ],
};
