import type { AdminTour } from '../../app/tour';

export const SETTINGS_TOUR: AdminTour = {
  id: 'settings',
  version: 1,
  steps: [
    {
      title: 'Pengaturan',
      description:
        'Pengaturan venue yang dipilih dikelompokkan per tab. Tab yang dibuka tersimpan di alamat halaman.',
    },
    {
      target: 'settings-tab-facility-types',
      title: 'Jenis fasilitas',
      description:
        'Jenis fasilitas venue ini, misalnya toilet, musala, ATM, atau APAR, beserta ikonnya.',
      side: 'bottom',
    },
    {
      target: 'settings-tab-display',
      title: 'Tampilan',
      description: 'Mode awal Visitor (2D atau 3D), tinggi 3D, dan warna per jenis fitur peta.',
      side: 'bottom',
    },
    {
      target: 'settings-tab-branding',
      title: 'Branding',
      description: 'Logo, nama, dan warna venue yang tampil di Visitor dan Info Point.',
      side: 'bottom',
    },
    {
      target: 'settings-tab-labels',
      title: 'Label istilah',
      description:
        'Nama menu dan istilah venue ini, misalnya “Lokasi” menjadi “Ruang & Layanan”, di Admin dan Visitor.',
      side: 'bottom',
    },
    {
      target: 'settings-tab-instructions',
      title: 'Instruksi',
      description:
        'Teks setiap langkah rute dalam Bahasa Indonesia dan Inggris, lengkap dengan contoh kalimatnya.',
      side: 'bottom',
    },
    {
      target: 'settings-tab-access-groups',
      title: 'Kelompok akses',
      description:
        'Jalur, konektor, atau area yang hanya dipakai rute anggota kelompok, misalnya lorong servis untuk staf.',
      side: 'bottom',
    },
    {
      target: 'settings-tab-system',
      requires: 'settings.system',
      title: 'Sistem',
      description:
        'Pengaturan seluruh instalasi: alamat Visitor, peta dasar, server email, privasi data, analitik, dan verifikasi dua langkah.',
      side: 'bottom',
    },
    {
      target: 'settings-tab-sso',
      requires: 'settings.system',
      title: 'SSO',
      description:
        'Masuk dengan akun kantor lewat IdP SAML: penyedia per domain email dan akun yang boleh masuk beserta role-nya.',
      side: 'bottom',
    },
    {
      target: 'settings-tab-audit',
      requires: 'settings.system',
      title: 'Catatan',
      description:
        'Catatan audit: siapa mengubah apa dan kapan, beserta nilai sebelum dan sesudahnya.',
      side: 'bottom',
    },
  ],
};
