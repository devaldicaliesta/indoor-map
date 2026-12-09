import type { AdminTour } from '../../app/tour';

export const VENUES_TOUR: AdminTour = {
  id: 'venues',
  version: 1,
  steps: [
    {
      title: 'Venue',
      description:
        'Susunan tempat: venue (misalnya satu kampus), gedung di dalamnya, lalu lantai setiap gedung. Peta digambar per lantai di Editor Peta.',
    },
    {
      target: 'venues-tabs',
      title: 'Gedung dan semua venue',
      description:
        'Tab Gedung berisi gedung venue yang dipilih di atas. Tab Semua venue untuk menambah venue, mengubah alamat dan zona waktunya.',
      side: 'bottom',
    },
    {
      target: 'buildings-add',
      requires: 'venue.edit',
      title: 'Tambah gedung',
      description:
        'Isi nama dan kode gedung, lalu gambar footprint-nya agar gedung tampil di tempat yang benar. Area Luar untuk jalan, taman, dan parkir selalu ada.',
      side: 'left',
    },
    {
      target: 'table-toolbar',
      title: 'Cari dan saring',
      description:
        'Cari nama atau kode gedung, lalu saring gedung yang footprint-nya belum digambar.',
      side: 'bottom',
    },
    {
      target: 'buildings-floors',
      requires: 'venue.edit',
      title: 'Lantai',
      description:
        'Membuka daftar lantai gedung. Tambah lantai dengan level (GF = 0, B1 = −1), tetapkan lantai default, dan unggah denah lewat tombol Denah sebagai acuan menggambar.',
      side: 'left',
    },
    {
      target: 'buildings-default',
      requires: 'venue.edit',
      title: 'Tampilan awal',
      description: 'Gedung default yang tampil pertama kali saat pengunjung membuka peta.',
      side: 'left',
    },
  ],
};
