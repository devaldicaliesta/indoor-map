import type { AdminTour } from '../../app/tour';

/**
 * Tur pengenalan saat pertama masuk Admin: alur dari venue kosong sampai QR, ditunjukkan lewat
 * menu di sidebar. Tur halaman menunggu tur ini selesai atau dilewati.
 */
export const ONBOARDING_TOUR: AdminTour = {
  id: 'onboarding',
  version: 1,
  steps: [
    {
      title: 'Selamat datang di Admin',
      description:
        'Tur singkat ini menunjukkan empat langkah dari venue kosong sampai peta bisa dibuka pengunjung. Setiap halaman juga punya tur sendiri.',
    },
    {
      target: 'nav-venues',
      requires: 'venue.edit',
      title: '1. Buat venue',
      description:
        'Buat venue, gedung, dan lantai, lalu unggah denah setiap lantai dan tempatkan di peta.',
      side: 'right',
    },
    {
      target: 'nav-map_editor',
      requires: 'map.edit',
      title: '2. Gambar peta',
      description:
        'Gambar unit, pintu, fasilitas, dan graf jalur per lantai. Lalu isi Lokasi agar tempat bisa dicari pengunjung.',
      side: 'right',
    },
    {
      target: 'nav-publish',
      requires: 'publish.validate',
      title: '3. Publish',
      description:
        'Perubahan tersimpan sebagai draft. Validasi lalu terbitkan agar pengunjung melihatnya.',
      side: 'right',
    },
    {
      target: 'nav-origin_points',
      requires: 'origin_point.edit',
      title: '4. Pasang QR',
      description:
        'Tambah titik asal di peta dan cetak QR-nya. Pengunjung yang memindai QR langsung tahu posisinya.',
      side: 'right',
    },
    {
      target: 'nav-help',
      title: 'Bantuan',
      description:
        'Artikel setiap menu dan tur ini bisa dibuka lagi di sini, juga tanpa internet. Tombol Bantuan di setiap halaman membuka artikel halaman itu.',
      side: 'right',
    },
  ],
};

export const HELP_TOUR: AdminTour = {
  id: 'help',
  version: 1,
  steps: [
    {
      title: 'Bantuan',
      description:
        'Panduan setiap menu Admin. Artikel ikut terpasang di server ini, jadi tetap terbuka tanpa internet.',
    },
    {
      target: 'help-contents',
      title: 'Daftar artikel',
      description:
        'Mulai cepat, artikel setiap menu yang bisa Anda buka, dan daftar istilah penting.',
      side: 'right',
    },
    {
      target: 'help-article',
      title: 'Isi artikel',
      description: 'Tautan di dalam artikel membuka artikel lain yang terkait.',
      side: 'left',
    },
    {
      target: 'help-onboarding',
      title: 'Tur pengenalan',
      description: 'Ulangi tur alur venue → peta → publish → QR yang tampil saat pertama masuk.',
      side: 'bottom',
    },
    {
      target: 'tour-button',
      title: 'Ulangi tur',
      description: 'Tur halaman ini bisa dibuka lagi kapan saja lewat tombol Tur halaman.',
      side: 'bottom',
    },
  ],
};
