import type { AdminTour } from '../../app/tour';
import type { EditorState } from './store/editor-store';

export const EDITOR_TOUR: AdminTour = {
  id: 'editor',
  version: 1,
  steps: [
    {
      title: 'Editor Peta',
      description:
        'Gambar unit, koridor, pintu, fasilitas, dan graf jalur per lantai. Setiap perubahan tersimpan otomatis sebagai draft; pengunjung baru melihatnya setelah Publish.',
    },
    {
      target: 'editor-floors',
      title: 'Gedung dan lantai',
      description:
        'Pilih gedung (atau Area Luar) dan lantai yang digambar. Satu lantai hanya bisa disunting satu orang dalam satu waktu.',
      side: 'bottom',
    },
    {
      target: 'editor-reference',
      title: 'Lantai acuan',
      description:
        'Tampilkan lantai lain sebagai bayangan agar tangga, lift, dan dinding antarlantai sejajar.',
      side: 'bottom',
    },
    {
      target: 'editor-tool-select',
      title: 'Pilih (V)',
      description:
        'Klik fitur untuk memilih dan mengubah bentuknya. Shift+klik memilih beberapa fitur untuk digeser, diputar, atau dihapus bersama.',
      side: 'right',
    },
    {
      target: 'editor-tool-polygon',
      requires: 'map.edit',
      title: 'Alat gambar',
      description:
        'Poligon (P) untuk unit, koridor, dan area; Garis (L) untuk dinding; Titik (T) untuk pintu dan fasilitas. Esc membatalkan gambar yang belum selesai, Ctrl+Z mengurungkan.',
      side: 'right',
    },
    {
      target: 'editor-tool-path',
      requires: 'route.edit',
      title: 'Graf jalur dan konektor',
      description:
        'Jalur (J) adalah garis yang dilalui rute pengunjung. Konektor (K) menghubungkan lantai: lift, eskalator, tangga, dan pintu gedung.',
      side: 'right',
    },
    {
      target: 'editor-scan',
      requires: 'map.edit',
      title: 'Scan denah',
      description:
        'Deteksi dinding dan ruang dari gambar denah lantai ini, lalu pilih hasil yang dimasukkan sebagai fitur.',
      side: 'right',
    },
    {
      target: 'editor-lists',
      title: 'Fitur, titik masuk, dan uji rute',
      description:
        'Daftar fitur lantai ini, titik masuk unit yang belum terhubung ke jalur, dan uji rute antara dua tempat sebelum publish.',
      side: 'right',
    },
    {
      target: 'editor-properties',
      title: 'Properti',
      description:
        'Jenis, kode unit, tinggi, dan lokasi yang ditautkan untuk fitur terpilih. Pilih satu fitur di peta untuk mengisinya.',
      side: 'left',
    },
    {
      target: 'editor-draft',
      title: 'Validasi dan draft',
      description:
        'Export peta lantai untuk dicetak, temuan validasi geometri (klik untuk menuju fiturnya), dan status simpan draft.',
      side: 'bottom',
    },
    {
      target: 'editor-snap',
      requires: 'map.edit',
      title: 'Snap',
      description:
        'Titik menempel ke vertex, tepi, dan sudut siku fitur lain. Tahan Alt untuk mematikannya sementara.',
      side: 'top',
    },
  ],
};

/**
 * Pengguna sedang mengerjakan sesuatu di peta: alat gambar aktif (mungkin dengan gambar yang belum
 * selesai) atau fitur/elemen graf terpilih untuk disunting. Tur otomatis tidak boleh menyela.
 */
export function isEditorBusy(
  state: Pick<EditorState, 'tool' | 'selectedIds' | 'graphSelection'>,
): boolean {
  return state.tool !== 'select' || state.selectedIds.length > 0 || state.graphSelection !== null;
}
