import type { AdminTour } from '../../app/tour';

export const PLACEMENTS_TOUR: AdminTour = {
  id: 'placements',
  version: 2,
  steps: [
    {
      title: 'Iklan & Sponsor',
      description:
        'Iklan dan sponsor yang Anda masukkan atas nama pengiklan. Tampil di Visitor dan Info Point dengan label Iklan atau Sponsor setelah disetujui Admin, tanpa perlu publish.',
    },
    {
      target: 'placements-add',
      requires: 'placement.edit',
      title: 'Tambah iklan',
      description:
        'Pilih tempat tayang, isi judul, pengiklan, jadwal, dan gambar, lalu tekan Ajukan agar Admin meninjaunya.',
      side: 'right',
    },
    {
      target: 'placements-tab-review',
      requires: 'placement.moderate',
      title: 'Menunggu persetujuan',
      description:
        'Iklan yang diajukan Editor menunggu di sini. Setujui, atau tolak dengan alasan yang terlihat oleh Editor.',
      side: 'bottom',
    },
    {
      target: 'placements-tab-report',
      title: 'Laporan',
      description:
        'Jumlah tayang dan klik setiap iklan dalam periode yang dipilih, untuk dilaporkan ke pengiklan.',
      side: 'bottom',
    },
    {
      target: 'table-toolbar',
      title: 'Cari dan saring',
      description:
        'Cari judul atau pengiklan, lalu saring per jenis, tempat tayang, status, atau tanggal tayang.',
      side: 'bottom',
    },
  ],
};
