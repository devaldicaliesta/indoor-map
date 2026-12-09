import type { AdminTour } from '../../app/tour';

export const LICENSE_TOUR: AdminTour = {
  id: 'license',
  version: 1,
  steps: [
    {
      title: 'Lisensi',
      description:
        'Hak pakai PanduArah di server ini: masa berlaku, fitur paket, dan kuota. Lisensi diperiksa di server ini, jadi gangguan internet sementara tidak menghentikan sistem.',
    },
    {
      target: 'license-summary',
      title: 'Ringkasan lisensi',
      description:
        'Paket, masa berlaku, sisa hari, fitur, dan check-in terakhir. Sisa hari berwarna kuning saat tinggal 30 hari atau kurang.',
      side: 'bottom',
    },
    {
      target: 'license-checkin',
      title: 'Periksa sekarang',
      description:
        'Menghubungi vendor untuk mengambil perpanjangan atau perubahan paket. Pemeriksaan juga berjalan otomatis setiap 24 jam.',
      side: 'left',
    },
    {
      target: 'license-install',
      title: 'Pasang lisensi baru',
      description:
        'Masukkan kunci lisensi baru, atau unggah file lisensi dari vendor bila server tanpa internet.',
      side: 'left',
    },
    {
      target: 'license-usage',
      title: 'Pemakaian kuota',
      description:
        'Pemakaian per jenis dibanding batas paket, misalnya Info Point 7/10. Kuota yang penuh menonaktifkan tombol tambah terkait.',
      side: 'top',
    },
    {
      target: 'license-history',
      title: 'Riwayat lisensi',
      description: 'Semua lisensi yang pernah dipasang, terbaru dulu.',
      side: 'top',
    },
  ],
};

// Instalasi baru belum punya akun: tur hanya lewat tombol sampai Super Admin masuk, karena status
// "sudah dilihat" disimpan per akun.
export const ACTIVATION_TOUR: AdminTour = {
  id: 'activation',
  version: 1,
  steps: [
    {
      title: 'Aktivasi',
      description:
        'PanduArah butuh lisensi berlaku sebelum dipakai. Setelah lisensi terpasang pertama kali, buat akun Super Admin.',
    },
    {
      target: 'activation-instance',
      title: 'ID instalasi',
      description:
        'Lisensi diterbitkan khusus untuk ID ini. Salin dan kirim ke vendor saat meminta lisensi.',
      side: 'bottom',
    },
    {
      target: 'activation-eula',
      title: 'Persetujuan EULA',
      description: 'Baca dan setujui EULA sebelum memasang lisensi.',
      side: 'top',
    },
    {
      target: 'activation-tabs',
      title: 'Tiga cara memasang',
      description:
        'Mulai trial, masukkan kunci lisensi dari vendor (server terhubung internet), atau unggah berkas lisensi bila server tidak bisa menghubungi vendor.',
      side: 'bottom',
    },
  ],
};
