import type { AdminTour } from '../../app/tour';

export const GEOREFERENCE_TOUR: AdminTour = {
  id: 'georeference',
  version: 1,
  steps: [
    {
      title: 'Tempatkan denah',
      description:
        'Letakkan gambar denah tepat di atas peta dunia agar unit yang digambar di Editor Peta berada di koordinat yang benar.',
    },
    {
      target: 'georef-map',
      title: 'Geser dan ubah ukuran',
      description:
        'Tarik denah untuk menggeser, tarik sudut kuning untuk mengubah ukuran. Garis footprint gedung membantu menyelaraskan.',
      side: 'right',
    },
    {
      target: 'georef-reference',
      title: 'Lantai lain sebagai acuan',
      description: 'Tampilkan lantai lain gedung ini agar dinding dan tangga antarlantai sejajar.',
      side: 'left',
    },
    {
      target: 'georef-opacity',
      title: 'Opasitas',
      description: 'Buat denah tembus pandang untuk melihat peta di bawahnya.',
      side: 'left',
    },
    {
      target: 'georef-size',
      title: 'Ukuran dalam meter',
      description: 'Isi lebar dan tinggi denah bila diketahui. Gembok menjaga proporsi gambar.',
      side: 'left',
    },
    {
      target: 'georef-calibration',
      requires: 'venue.edit',
      title: 'Kalibrasi skala',
      description:
        'Klik dua titik di denah yang jaraknya diketahui, misalnya dua ujung dinding, lalu isi jarak sebenarnya. Ukuran denah menyesuaikan.',
      side: 'left',
    },
    {
      target: 'georef-save',
      requires: 'venue.edit',
      title: 'Simpan posisi',
      description: 'Posisi baru dipakai sebagai acuan di Editor Peta setelah disimpan.',
      side: 'bottom',
    },
  ],
};
