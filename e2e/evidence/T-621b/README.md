# T-621b · Data keramaian di server — bukti

Task server tanpa UI (tab Keramaian dibuat di T-622), jadi buktinya test database dan integrasi,
bukan gambar. Dijalankan 2026-12-17 di sesi cloud dengan Supabase lokal (`supabase start`,
`supabase db reset`).

| Uji | Hasil |
| --- | --- |
| pgTAP `supabase/tests/analytics_crowd.test.sql` | 26 lulus |
| pgTAP seluruh suite (`supabase test db`) | 71 berkas, 1.926 lulus |
| Integrasi `packages/data/test/integration/analytics.test.ts` (lewat Edge Function `analytics`) | 3 lulus |
| Integrasi seluruh `packages/data` | 48 berkas, 150 lulus |
| Unit domain (`analytics.test.ts`, `crowd.test.ts`) | 863 lulus di paket domain |

| ID | Hasil | Di mana |
| --- | --- | --- |
| TC-CRW-02 | Lulus (I, D) | Ruas per rute dihitung sekali, dua rute = dua; kiriman lewat endpoint cocok dengan `crowdFacts` |
| TC-CRW-03 | Lulus (D, U) | `analytics_edge_daily` hanya `venue_id, day, snapshot_version, edge_id, count` |
| TC-CRW-04 | Lulus (D, I) | Angka di bawah ambang tidak keluar dari `crowd_facts`, juga lewat repository |
| TC-CRW-05 | Lulus (D) | Ambang 2 ditolak constraint; isian di Admin menyusul di T-622 |
| TC-CRW-06 | Lulus (D) | 16.30 UTC tercatat jam 23 hari Selasa (Asia/Jakarta) |
| TC-CRW-09 | Lulus (D) | Tanpa fitur `crowd_insights`: ruas tidak dikumpulkan dan `crowd_facts` ditolak |
| TC-CRW-11 | Lulus (U, D) | Lebih dari 300 ruas, id bukan UUID, ruas pada event selain rute, atau tanpa versi: dibuang (domain) dan ditolak utuh (SQL) |
| TC-SEC-84 | Lulus (D, I) | Admin dan Viewer membaca, Editor kosong, anon ditolak; hanya Super Admin mengubah ambang |

## Beban ingest

`analytics_ingest` dipanggil langsung lewat PostgREST oleh 20 pengirim paralel, masing-masing 100
kiriman berisi satu pencarian dan satu rute 40 ruas. Ruas diambil dari kumpulan 500 sehingga
banyak rute menambah baris yang sama, lebih berat dari venue sungguhan.

| Kiriman | Gagal | p50 | p95 | p99 | Kiriman/detik |
| --- | --- | --- | --- | --- | --- |
| Tanpa ruas | 0 / 4.000 | 19 ms | 37–39 ms | 52 ms | ±940 |
| Dengan ruas, versi awal | 56 / 4.000 | 24–26 ms | 1.043–2.002 ms | ±4.000 ms | ±70–80 |
| Dengan ruas, baris diurutkan | 0 / 4.000 | 25 ms | 52–54 ms | 67–73 ms | ±710 |

Versi awal saling deadlock (54 `deadlock detected` di log database) karena rute dengan ruas yang
tumpang tindih mengunci baris dalam urutan berbeda. Migrasi kini menyisipkan baris berurutan
menurut versi dan id edge. Kapasitas tetap jauh di atas batas laju Edge Function (600 kiriman per
menit per IP). Skenario k6 `tests/perf/k6/scenarios/visitor.js` kini mengirim rute 40 ruas dari
kumpulan 500; k6 tidak terpasang di sesi ini, jadi skenarionya belum dijalankan.
