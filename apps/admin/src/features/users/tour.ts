import type { AdminTour } from '../../app/tour';

export const USERS_TOUR: AdminTour = {
  id: 'users',
  version: 1,
  steps: [
    {
      title: 'Pengguna',
      description:
        'Akun yang bisa masuk ke Admin. Role menentukan menu dan tombol yang tersedia; server tetap menolak aksi di luar role.',
    },
    {
      target: 'users-invite',
      title: 'Tambah pengguna',
      description:
        'Undang lewat email dengan role tertentu. Pengguna menerima email undangan untuk membuat password sendiri.',
      side: 'left',
    },
    {
      target: 'table-toolbar',
      title: 'Cari dan saring',
      description: 'Cari nama atau email, lalu saring per role atau status aktif.',
      side: 'bottom',
    },
    {
      target: 'users-role',
      title: 'Ubah role',
      description:
        'Super Admin, Admin, Editor, Operator, atau Viewer. Pengguna yang tidak bertugas lagi cukup dinonaktifkan, datanya tetap tersimpan.',
      side: 'bottom',
    },
    {
      target: 'users-permissions',
      requires: 'user.manage',
      title: 'Hak akses per modul',
      description:
        'Batasi modul yang boleh diubah di dalam batas role, misalnya Editor yang hanya mengurus Lokasi. Modul lain tetap bisa dilihat.',
      side: 'bottom',
    },
    {
      target: 'users-data-menu',
      requires: 'user.manage',
      title: 'Data akun',
      description:
        'Ekspor data akun dan reset verifikasi dua langkah bila pengguna kehilangan perangkatnya.',
      side: 'left',
    },
  ],
};
