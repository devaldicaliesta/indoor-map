/**
 * Tur setiap rute Visitor/Info Point, berkunci path di `router.tsx`. Test registri gagal bila ada
 * rute baru yang tidak tercatat di sini atau di `ROUTES_WITHOUT_TOUR`.
 */
export const ROUTE_TOURS: Record<string, readonly string[]> = {
  '/': ['home'],
  '/v/:venue': ['venue'],
  // Visitor dalam mode Info Point: "Cara pakai" hanya lewat tombol.
  '/ip/:code': ['info-point'],
  // Pratinjau draft dari Admin memakai peta venue yang sama, tanpa tur otomatis.
  '/preview': ['venue', 'info-point'],
};

export const ROUTES_WITHOUT_TOUR: Record<string, string> = {
  '/minimap/v/:venue':
    'gambar peta statis di website klien tanpa kontrol; diklik membuka Visitor yang punya tur',
  '/_map': 'pratinjau peta, hanya saat pengembangan',
  '*': 'halaman tidak ditemukan',
};
