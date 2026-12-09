import type { AdminTour } from '../../app/tour';

// Satu tur untuk kedua tab: langkah tab yang tidak dibuka dibuang, jadi tombol Tur halaman di tab
// Info Point menampilkan langkah Info Point.
export const ORIGIN_POINTS_TOUR: AdminTour = {
  id: 'origin-points',
  version: 1,
  steps: [
    {
      title: 'Titik Asal dan Info Point',
      description:
        'Titik asal adalah posisi pengunjung saat membuka peta: QR yang ditempel di dinding atau layar Info Point yang terpasang tetap.',
    },
    {
      target: 'origin-tabs',
      title: 'QR titik asal dan Info Point',
      description:
        'Tab QR titik asal untuk QR cetak. Tab Info Point untuk layar sentuh: buka tab itu lalu tekan Tur halaman untuk turnya.',
      side: 'bottom',
    },
    {
      target: 'origin-add',
      requires: 'origin_point.edit',
      title: 'Tambah titik asal',
      description:
        'Pilih posisi di peta dan arah hadap pengunjung, agar peta di Visitor menghadap sama dengan pengunjung.',
      side: 'left',
    },
    {
      target: 'origin-boards',
      title: 'Cetak QR',
      description:
        'Cetak papan untuk semua titik asal satu lantai sekaligus. Per titik asal tersedia PDF A6, PNG, dan papan di kolom Aksi.',
      side: 'bottom',
    },
    {
      target: 'origin-stickers',
      title: 'Stiker QR lokasi',
      description:
        'Stiker untuk ditempel di depan ruangan, membuka lokasi itu langsung di Visitor.',
      side: 'bottom',
    },
    {
      target: 'info-points-add',
      requires: 'origin_point.edit',
      title: 'Tambah Info Point',
      description:
        'Info Point adalah layar sentuh di venue yang membuka Visitor dengan posisi tetap, lengkap dengan tampilan idle dan playlist.',
      side: 'left',
    },
    {
      target: 'info-points-pairing',
      requires: 'info_point.device',
      title: 'Pairing perangkat',
      description:
        'Wajib pairing membatasi Info Point hanya untuk layar yang sudah dipasangkan. Pairing, muat ulang, dan cabut perangkat ada di menu Aksi lain setiap baris.',
      side: 'bottom',
    },
    {
      target: 'table-toolbar',
      title: 'Cari dan saring',
      description:
        'Cari nama atau kode, lalu saring per lantai dan keterkaitan ke jalur, atau status perangkat di tab Info Point.',
      side: 'bottom',
    },
  ],
};
