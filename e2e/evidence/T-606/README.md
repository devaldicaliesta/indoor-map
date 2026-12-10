# T-606 · Materi pelatihan klien — bukti

Uji manual (M, TC-KOM-07) di lingkungan cloud, 2026-12-10, memakai server demo dari T-604/T-605
(rilis uji `1.0.0` lalu `2026.1.0-rc.1`, domain `admin|peta|api.panduarah.test` → 127.0.0.1,
HTTPS `internal`, data `pnpm db:seed-demo:hosted`).

## Per peran

| Peran | Modul | Video (durasi) | Lembar ringkas |
| --- | --- | --- | --- |
| Super Admin, Admin | `docs/pelatihan/modul-1-admin.md` | `modul-1-admin.webm` (4:03) | `lembar-ringkas-admin.pdf` (1 hlm) |
| Editor | `docs/pelatihan/modul-2-editor.md` | `modul-2-editor.webm` (3:23) | `lembar-ringkas-editor.pdf` (1 hlm) |
| Operator | `docs/pelatihan/modul-3-operator.md` | `modul-3-operator.webm` (3:45) | `lembar-ringkas-operator.pdf` (1 hlm) |
| Teknisi | `docs/pelatihan/modul-4-teknisi.md` | `modul-4-teknisi.webm` (3:59) | `lembar-ringkas-teknisi.pdf` (1 hlm) |

Daftar periksa kelulusan: `docs/pelatihan/daftar-periksa-kelulusan.md`, dirujuk dari
`docs/legal/berita-acara-instalasi.md` (baris Pelatihan awal).

Video tidak disimpan di repo (±88 MB); cuplikan per ±20 detik ada di folder ini:
[admin](modul-1-admin.png), [editor](modul-2-editor.png), [operator](modul-3-operator.png),
[teknisi](modul-4-teknisi.png).

## Cara dibuat

- Lembar ringkas: `node tools/manuals/src/cli.ts --out <folder>`; CLI gagal bila lembar lebih dari
  satu halaman (diperiksa `pdfPageCount`, juga dicek `pdfinfo`: 1 halaman masing-masing).
- Video: `node tools/training-videos/src/cli.ts --out <folder>` terhadap server demo. Rekaman layar
  Playwright (Chromium, `recordVideo`) dengan teks penjelasan di layar, tanpa suara; CLI gagal bila
  durasi di luar 3–7 menit. Percobaan pertama Admin 157 dtk dan Editor 152 dtk ditolak CLI, lalu
  naskah ditambah materi (hak akses per venue, Lihat perubahan, Branding, penutupan terjadwal,
  Ubah waktu selesai) dan jeda baca diperpanjang.
- Admin, Editor: layar 1440×900. Operator: layar HP 412×915 (sentuh), Admin `/closures` lalu
  Visitor `/v/<venue>`.
- Teknisi: tampilan terminal yang memutar log asli server demo (`tools/training-videos/terminal/`):
  `sha256sum -c` arsip rc.1, `install.sh` (instalasi 1.0.0), `docker compose ps`, `backup.sh`,
  `restore.sh latest --yes` (27 dtk), `upgrade.sh` 1.0.0 → rc.1, `rollback.sh --yes` rc.1 → 1.0.0
  (28 dtk).

## Yang terlihat di video Operator

Lift Keberangkatan ditutup dari HP (Dampak: rute aksesibel ke L1 dan L2 tidak tersedia), status
Sedang berlaku; di Visitor rute Check-in Mandiri 1 (GF) → Lounge Bisnis (L2) menampilkan "Rute
memutar karena ada penutupan sementara: Perawatan lift (latihan)", dan dengan Rute aksesibel
(kursi roda) "Rute ke tujuan ini tertutup sementara". Penutupan lalu diakhiri; penutupan terjadwal
eskalator dibuat lalu dibatalkan.

## Temuan

- **Diperbaiki:** `restore.sh latest` di server demo memilih `backups/demo-awal` (nama huruf
  terurut setelah folder bertanggal), bukan backup terbaru, lalu gagal karena versi berbeda.
  Sekarang `latest` hanya memilih folder bertanggal `20*`; diuji ulang: pemulihan dari
  `20261210-063656` selesai, 27 dtk.
- **Dicatat, tidak diubah:** di layar HP 412 px halaman Penutupan tetap memakai sidebar Admin
  (diciutkan di video) dan tabel lebih lebar dari layar sehingga kolom aksi perlu digeser. Penutupan
  tetap bisa dikerjakan penuh dari HP.

## Lingkungan cloud

- Chromium mempercayai CA lokal Caddy server demo lewat NSS profil pengguna (`certutil`), tanpa
  mematikan verifikasi TLS.
- ffmpeg Playwright revisi 1013 belum ada di image; perekaman memakai ffmpeg sistem (VP9) di
  `/opt/pw-browsers/ffmpeg-1013`.
