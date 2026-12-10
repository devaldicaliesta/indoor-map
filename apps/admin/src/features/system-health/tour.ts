import type { AdminTour } from '../../app/tour';

export const SYSTEM_HEALTH_TOUR: AdminTour = {
  id: 'system-health',
  version: 2,
  steps: [
    {
      title: 'Kesehatan sistem',
      description:
        'Keadaan server instalasi ini, dilaporkan agen kesehatan di server. Masalah tampil sebagai peringatan merah di atas.',
    },
    {
      target: 'health-checks',
      title: 'Pemeriksaan',
      description:
        'Layanan, versi aplikasi, ruang disk, sertifikat HTTPS, backup terakhir, dan check-in lisensi terakhir.',
      side: 'bottom',
    },
    {
      target: 'health-backups',
      title: 'Riwayat backup',
      description: 'Backup terbaru beserta hasilnya. Backup yang gagal perlu diperiksa di server.',
      side: 'top',
    },
    {
      target: 'health-release-notes',
      title: 'Catatan rilis',
      description: 'Perubahan di versi yang terpasang dan beberapa versi sebelumnya.',
      side: 'top',
    },
    {
      target: 'health-refresh',
      title: 'Muat ulang',
      description: 'Baca lagi laporan terbaru dari server.',
      side: 'left',
    },
  ],
};
