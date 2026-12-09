import type { AdminTour } from '../../app/tour';

export const ANALYTICS_TOUR: AdminTour = {
  id: 'analytics',
  version: 1,
  steps: [
    {
      title: 'Analitik',
      description:
        'Pemakaian peta oleh pengunjung venue ini. Datanya anonim: tanpa alamat IP, identitas, atau perangkat pengunjung.',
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
        'Lokasi dan pencarian teratas, pemakaian per Info Point dan QR, sumber kunjungan, bahasa, dan perangkat. Pencarian tanpa hasil menunjukkan nama atau alias yang perlu ditambahkan.',
      side: 'top',
    },
    {
      target: 'analytics-export',
      title: 'Export',
      description: 'Unduh periode ini sebagai CSV untuk diolah lagi, atau PDF untuk laporan.',
      side: 'left',
    },
  ],
};
