import type { AdminModule } from '@indoor/domain';

/** Istilah yang sering membingungkan pengguna baru; tampil sebagai tooltip dan di halaman Bantuan. */
export const GLOSSARY = {
  draft: {
    term: 'Draft',
    definition:
      'Perubahan yang sudah tersimpan tetapi belum terlihat pengunjung. Draft terlihat di Visitor setelah diterbitkan di Publish.',
  },
  published: {
    term: 'Versi published',
    definition:
      'Versi peta yang sedang dibaca Visitor dan Info Point. Setiap publish membuat versi baru; versi lama bisa diterbitkan ulang (rollback).',
  },
  validation: {
    term: 'Validasi',
    definition:
      'Pemeriksaan draft sebelum terbit. Error (misalnya graf jalur terputus) menolak publish; Peringatan boleh diterima.',
  },
  location: {
    term: 'Lokasi',
    definition:
      'Tempat yang dicari pengunjung, misalnya ruangan atau layanan. Lokasi ditautkan ke unit yang digambar di Editor Peta.',
  },
  unit: {
    term: 'Unit',
    definition:
      'Ruang yang digambar sebagai poligon di Editor Peta, dengan kode unit. Satu unit bisa ditautkan ke lokasi.',
  },
  path: {
    term: 'Graf jalur',
    definition:
      'Garis yang boleh dilalui pengunjung. Rute dihitung di sepanjang jalur ini, jadi setiap pintu unit perlu terhubung ke jalur.',
  },
  connector: {
    term: 'Konektor',
    definition:
      'Penghubung antarlantai atau ke luar gedung: lift, eskalator, tangga, dan pintu gedung.',
  },
  closure: {
    term: 'Penutupan',
    definition:
      'Ruang, konektor, atau jalur yang sementara tidak bisa dilewati. Rute langsung menghindarinya tanpa publish.',
  },
  origin: {
    term: 'Titik asal',
    definition:
      'Posisi "Anda di sini" beserta arah hadap pengunjung, lewat QR yang ditempel atau layar Info Point.',
  },
  georeference: {
    term: 'Georeferensi',
    definition:
      'Menempatkan gambar denah di atas peta dunia dengan posisi, ukuran, dan sudut yang benar, agar koordinat gambar peta tepat.',
  },
} as const satisfies Record<string, { term: string; definition: string }>;

export type GlossaryTerm = keyof typeof GLOSSARY;

/** Istilah utama setiap menu, ditampilkan sebagai tooltip di samping judul halaman. */
export const MODULE_TERMS: Partial<Record<AdminModule, GlossaryTerm>> = {
  locations: 'location',
  closures: 'closure',
  origin_points: 'origin',
  publish: 'draft',
};
