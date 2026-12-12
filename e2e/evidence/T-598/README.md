# Bukti T-598 · Notifikasi email operasional

Gambar dibuat ulang 2026-12-12 dengan Supabase lokal, Admin di desktop 1440 × 900, email di
Mailpit. Pengingat lisensi dijalankan dengan memanggil fungsi job langsung pada tanggal palsu, tanpa
menunggu jam sungguhan.
Spec: `e2e/tests/license/f2/T-598-notifications.spec.ts`, 2 lulus.

| Berkas | Test case | Isi |
| --- | --- | --- |
| `01-preferensi-editor.png` | TC-OPS-18 | Editor membuka menu akun → Notifikasi email dan mematikan "Peta diterbitkan"; dialog menjelaskan bahwa email keamanan akun dan peringatan server untuk Super Admin selalu dikirim |
| `02-email-publish.png` | TC-OPS-18 | Setelah publish, pengguna lain yang masih berlangganan menerima "Peta … diterbitkan" (versi, penerbit, waktu) dengan tautan "Berhenti menerima email jenis ini"; Editor yang mematikannya tidak menerima |
| `03-konfirmasi-berhenti.png` | TC-OPS-18 | Tautan berhenti dari email membuka halaman konfirmasi tanpa perlu masuk: "Berhenti menerima email?" untuk jenis "Peta diterbitkan" saja |
| `04-berhenti.png` | TC-OPS-18 | "Langganan dihentikan", dengan petunjuk menyalakan lagi lewat menu akun |
| `05-email-pengingat-lisensi.png` | TC-OPS-19 | Pengingat H-30, H-7, H-1 ke Super Admin, masing-masing sekali per tahap; isi H-1 menyebut tanggal berakhir, masa tenggang 14 hari, dan langkah perpanjangan |

Perbaikan spec: gambar kini diambil dengan animasi dituntaskan dulu (`animations: 'disabled'`).
