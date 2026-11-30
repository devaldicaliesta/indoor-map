# T-531 · Hak akses granular — bukti E2E

Spec: `e2e/tests/admin/f2/T-531-granular-permissions.spec.ts`, proyek `admin`. Hasil lokal
2026-11-29: **2 lulus**, diulang 3 kali berturut-turut (`--repeat-each=3 --workers=1`): 6 lulus.
Test case: TC-ADM-01, TC-ADM-02, TC-SEC-71. Pengguna uji dibuat lewat undangan dan dihapus setelah
test, sehingga akun seed bersama tidak ikut dibatasi.

| Berkas | Langkah |
| --- | --- |
| [01](01-atur-hanya-lokasi.png) | Super Admin membuka **Atur hak akses** Editor undangan: "Hanya modul tertentu", hanya Lokasi dicentang. Pilihan hanya modul role Editor (Lokasi, Peta, Rute, Publish); Penutupan dan Pengguna tidak ditawarkan |
| [02](02-tabel-pengguna-hak-akses.png) | Kolom **Hak akses** di tabel Pengguna berisi "Lokasi" setelah disimpan |
| [03](03-audit-hak-akses.png) | Log audit (Pengaturan → Catatan): "Hak akses diubah", sasaran pengguna, "Sesuai role → Lokasi" |
| [04](04-editor-peta-terkunci.png) | Editor "hanya lokasi" masuk: Editor Peta dan Publish bertanda "baca", semua alat gambar dan jalur nonaktif, status "Mode baca" |
| [05](05-lokasi-tetap-bisa-diubah.png) | Halaman Lokasi tetap bisa diubah (tombol Tambah lokasi aktif) |
| [06](06-respons-server-ditolak.json) | Lewat API (repository, sesi Editor itu): simpan fitur peta dan hapus unit ditolak `forbidden`; unit tetap ada |
| [07](07-viewer-tanpa-pengaturan.png) | Viewer: "Sesuai role", tanpa tombol Atur (tidak ada modul yang bisa diberikan) |
| [08](08-izin-melebihi-role.json) | Super Admin memberi Viewer izin Publish: ditolak saat disimpan ("Role ini tidak bisa diberi izin modul: Publish."); Admin mengubah izin pengguna lain: `forbidden`; nilai di database tidak berubah |

| ID | Hasil |
| --- | --- |
| TC-ADM-01 | Lulus (D: pgTAP `granular_permissions` 30 pemeriksaan per modul; I: `granular-permissions.test.ts`; E) |
| TC-ADM-02 | Lulus (D, I, E) |
| TC-SEC-71 (izin granular) | Lulus (D, I, E) |
