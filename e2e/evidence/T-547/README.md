# Bukti T-547 · Import vektor CAD

TC-MPX-07: denah DXF contoh menjadi unit draft yang lolos validasi geometri.

Dijalankan 2026-12-11 di Supabase lokal (`supabase start`, migrasi sampai 0091) dengan
`cad-converter` dari kode branch ini (`VITE_CAD_CONVERTER_URL`), lisensi dev dengan `cad_import`.

## Cara kerja yang diuji

Untuk denah aktif yang berasal dari DXF, panel **Scan denah** di Editor Peta punya sumber
**Vektor DXF**. Admin mengunduh DXF asli denah aktif, menampilkan layernya (layer bernama
dinding/wall dicentang otomatis), lalu `cad-converter` `POST /vectors` mengambil dinding dari
layer dinding dan ruang dari polyline tertutup di layer ruang, atau dari daerah yang tertutup
dinding bila layer ruang kosong. Koordinatnya dalam piksel gambar denah yang dirender dari
layer denah aktif, sehingga penempatannya memakai georeferensi denah dan pemeriksaan bentuk yang
sama dengan scan gambar (T-548), lalu diimpor sebagai draft (satu langkah urungkan).

## E2E (`e2e/tests/license/T-547-cad-vector-import.spec.ts`, 1 lulus)

`denah-contoh.dxf` (40 × 20 m, mm; ruang tidak digambar sebagai poligon) diunggah lewat Admin
dengan layer DINDING dan PINTU, ditempatkan 40 × 20 m di gedung uji. Sumber Vektor DXF:
DINDING tercentang otomatis, GRID tidak. Ambil vektor menghasilkan 6 ruang dan 6 dinding,
semuanya keyakinan tinggi dan terpilih; diimpor sebagai 12 fitur draft (6 unit dengan kode unik,
6 dinding) dan ringkasan editor menunjukkan **Geometri valid** tanpa perapian tambahan.

Regresi di proses yang sama: `T-548-floor-plan-scan.spec.ts` (2) dan `cad-floor-plan.spec.ts`
(2) lulus.

| Gambar | Isi |
| --- | --- |
| `01-pilih-layer.png` | Panel Scan denah, sumber Vektor DXF: layer dinding dan layer ruang |
| `02-pratinjau-vektor.png` | Hasil: 6 ruang dan 6 dinding di peta dan daftar |
| `03-draft-lolos-validasi.png` | Setelah impor: fitur draft, status Geometri valid |

## Test lain

- Python `tests/test_vectors.py` (6) dan `test_server.py` (`/vectors`, lisensi tanpa
  `cad_import` 403): bingkai sama dengan `/render`, sumbu y ke bawah, ruang dari dinding dan
  dari layer ruang, bukaan pintu 90 cm tetap memisahkan ruang, dinding di dalam blok ikut
  terbaca, layer wajib.
- Domain: `suggestWallLayers`; dinding keliling tertutup diukur sepanjang garis.
- Data `cad-converter.test.ts`: parameter `frame`/`wall`/`room`, balasan rusak ditolak.
