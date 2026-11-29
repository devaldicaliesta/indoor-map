# T-532 · Audit log lengkap — bukti E2E

Spec: `e2e/tests/admin/f2/T-532-audit-log.spec.ts`, proyek `admin`. Hasil lokal 2026-11-29:
**1 lulus**, diulang 3 kali berturut-turut (`--repeat-each=3 --workers=1`): 3 lulus.
Test case: TC-ADM-03, TC-ADM-04. Editor uji dibuat lewat undangan dan dihapus setelah test. Editor
mengubah data lewat API (sesinya sendiri): satu unit peta dibuat lalu kodenya diubah, satu tipe
lokasi dan satu kategori dibuat. Nama kategori dan nama Editor (diubah Super Admin) berisi formula
spreadsheet `=HYPERLINK("http://contoh.test","klik")`.

| Berkas | Langkah |
| --- | --- |
| [01](01-diff-modul-peta.png) | Super Admin: Pengaturan → Catatan, cari email Editor, filter **Modul: Peta**. Dua baris: "Data diubah" dan "Data ditambah" dengan pelaku Editor. "Lihat 1 perubahan" dibuka: kolom kode unit, sebelum `AUD-…-1`, sesudah `AUD-…-2` |
| [02](02-modul-lokasi.png) | Filter **Modul: Lokasi**: tipe lokasi dan kategori yang ditambah; rincian kategori berisi nama formula sebagai teks biasa |
| [03](03-ekspor-log-audit.csv) | **Export CSV** tanpa filter modul: satu baris per peristiwa yang cocok (sama dengan total tabel), kolom Waktu (UTC), Aksi, Modul, Pelaku, Email pelaku, Keterangan, Perubahan. Sel yang diawali `=`, `+`, `-`, `@` diberi awalan `'`, sehingga tidak ada sel yang dibaca sebagai formula |
| [04](04-ekspor-selesai.png) | Pemberitahuan "… peristiwa diekspor" setelah berkas diunduh |

| ID | Hasil |
| --- | --- |
| TC-ADM-03 | Lulus (D: pgTAP `audit_data_changes` 26 pemeriksaan, perubahan di setiap modul dengan pelaku, waktu, nilai sebelum dan sesudah; I: `audit-data-changes.test.ts`; E) |
| TC-ADM-04 | Lulus (D: retensi 30 hari dengan `app.purge_audit_events` waktu palsu; U: `audit-csv.test.ts`, `csv.test.ts` netralisasi formula; I: export hanya untuk Super Admin; E: berkas CSV) |
