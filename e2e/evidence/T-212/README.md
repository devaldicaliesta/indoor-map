# T-212 · QR titik asal — bukti E2E

Spec: `e2e/tests/admin/verify/T-212-origin-qr.spec.ts` (fixture `fullVenue`, role Editor; URL publik Visitor diarahkan ke Visitor lokal selama test lalu dikembalikan). Hasil: **lulus 3 run beruntun** (2026-10-02).

| Gambar | Langkah |
| --- | --- |
| [01](01-dialog-tambah.png) | Tambah titik asal: nama, GF Gedung Utama, klik peta, Putar +15° dua kali → 30 |
| [02](02-daftar.png) | Tersimpan dan menempel ke jalur; diubah ke 90°. "PDF A6" dan "PNG" mengunduh `qr-lobi-umum-selatan.pdf/.png` dengan signature `%PDF` / PNG |
| [03](03-visitor-dari-qr.png) | "Coba" (tautan yang sama dengan isi QR, `?o=<kode>`) membuka Visitor: "Anda di sini: Lobi Ümum Selatan", lantai GF, peta diputar sesuai arah hadap 90° (gedung yang mendatar di Admin tampil tegak, garis arah ke atas) |
| [04](04-dihapus.png) | Hapus dengan konfirmasi: baris hilang, "Lobi Utama" milik fixture tetap ada |

Isi QR tidak didekode di test (tanpa dependensi pembaca QR); tautannya sama dengan tombol "Coba" (`originPointUrl`, diuji unit di `packages/domain/test/origin-point.test.ts`).

## Simulasi kamera HP (2026-12-27)

Kartu A6 dari `qrCardPdf` dirender 600 dpi, lalu "difoto" oleh kamera tiruan (sudut pandang 69°,
seperti kamera utama HP) pada resolusi video 1920 × 1080 dan foto 12 MP: jarak, kemiringan, cahaya
redup, goyang, tidak fokus, dan pantulan lampu. Hasilnya dibaca tiga pustaka: Apple Vision (pustaka
pembaca QR bawaan iOS dan macOS; di runner macOS 26), ZXing-C++ 3.2, dan OpenCV 5.1. Dua panjang
alamat diuji: 78 karakter (37 modul) dan 118 karakter (45 modul).
Skrip: [simulasi-kamera/](simulasi-kamera/), run
[52071273017](https://github.com/devaldicaliesta/indoor-map/actions/runs/52071273017).

![Contoh gambar simulasi](05-simulasi-kamera.png)

Terbaca Apple Vision **dan** ZXing (alamat pendek / panjang):

| Keadaan | Video 1080p | Foto 12 MP |
| --- | --- | --- |
| Jarak terjauh, tegak lurus | 1 m / 75 cm | 1,5 m / 2 m |
| Miring 45° (juga ditambah 20° dari atas), 40 cm | ya / ya | ya / ya |
| Miring 60°, 40 cm | ya / hanya ZXing | ya / ya |
| Miring 70°, 40 cm | hanya ZXing | hanya ZXing |
| Redup | ya / ya | ya / ya |
| Sangat redup | hanya Vision / tidak | ya / ya |
| Goyang, pantulan lampu di sebagian QR | ya / ya | ya / ya |
| Tidak fokus | ya / tidak | ya / ya |

Dari 80 gambar: Vision membaca 57, ZXing 63, OpenCV 40; Vision tidak pernah memberi isi yang salah.
Batas jarak lain dihitung dari ukuran modul, tidak diuji: stiker 5 × 5 cm ± 35 cm, papan A3 ± 1,5 m.

Ini simulasi, bukan HP sungguhan: tinta printer, kertas mengilap, dan autofokus tidak ikut ditiru.
Uji satu lembar cetakan dengan HP tetap dianjurkan sebelum QR dipasang di venue.

## Temuan

Tidak ada.
