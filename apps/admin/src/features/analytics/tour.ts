import type { AdminTour } from '../../app/tour';

export const ANALYTICS_TOUR: AdminTour = {
  id: 'analytics',
  version: 3,
  steps: [
    {
      title: 'Analitik',
      description:
        'Pemakaian peta oleh pengunjung venue ini. Datanya anonim: tanpa alamat IP, identitas, atau perangkat pengunjung.',
    },
    {
      target: 'analytics-tab-crowd',
      title: 'Ringkasan dan Keramaian',
      description:
        'Ringkasan berisi angka pemakaian. Keramaian menunjukkan tempat yang paling diminati, jalur yang paling sering dilewati rute, dan jam sibuk. Keramaian dihitung dari pencarian dan rute, bukan jumlah orang.',
      side: 'bottom',
    },
    {
      target: 'analytics-range',
      title: 'Periode',
      description: 'Pilih rentang hari terakhir. Tanggal dihitung dalam zona waktu venue.',
      side: 'bottom',
    },
    {
      target: 'analytics-totals',
      title: 'Ringkasan',
      description:
        'Kunjungan, pencarian, lokasi dibuka, dan rute dihitung, dengan grafik batang per hari. Tren harian lengkap ada di bawahnya.',
      side: 'bottom',
    },
    {
      target: 'analytics-ranked',
      title: 'Peringkat',
      description:
        'Lokasi dan pencarian teratas, pemakaian per Info Point dan QR, serta sumber, bahasa, dan perangkat dari semua aktivitas. Pencarian tanpa hasil menunjukkan nama atau alias yang perlu ditambahkan.',
      side: 'top',
    },
    {
      target: 'analytics-export',
      title: 'Export',
      description: 'Unduh periode ini sebagai CSV untuk diolah lagi, atau PDF untuk laporan.',
      side: 'left',
    },
    {
      target: 'analytics-tab-locations',
      title: 'Kinerja lokasi',
      description:
        'Setiap lokasi di peta terbit: berapa kali dibuka dan dituju rute, dibandingkan periode sebelumnya yang sama panjang. Lokasi yang tidak pernah dicari ikut tampil. Export CSV atau PDF untuk laporan ke pengelola atau penyewa.',
      side: 'bottom',
    },
    {
      target: 'crowd-filters',
      title: 'Periode dan gedung',
      description:
        'Pilih rentang hari dan gedung. Angka di bawah ambang anonimitas (Pengaturan → Sistem) tidak ditampilkan.',
      side: 'bottom',
    },
    {
      target: 'crowd-map',
      title: 'Peta keramaian',
      description:
        'Garis makin tebal dan gelap berarti ruas makin sering dilewati rute; lingkaran menunjukkan minat ke tempat. Arahkan kursor untuk angkanya. Ganti lantai di kanan peta; lantai bertanda punya data.',
      side: 'top',
    },
    {
      target: 'crowd-tables',
      title: 'Tabel',
      description:
        'Angka yang sama dengan peta untuk lantai yang tampil. Hitungan untuk tempat atau ruas yang sudah dihapus dari peta dicatat sebagai "di luar peta saat ini".',
      side: 'top',
    },
    {
      target: 'crowd-hours',
      title: 'Jam sibuk',
      description:
        'Aktivitas per hari dan jam menurut zona waktu venue. Pilih jenisnya: kunjungan, pencarian, lokasi dibuka, atau rute.',
      side: 'top',
    },
    {
      target: 'crowd-export',
      title: 'Export',
      description:
        'CSV dan PDF berisi angka yang sama dengan layar, lengkap dengan catatan bahwa ini bukan jumlah orang.',
      side: 'left',
    },
  ],
};
