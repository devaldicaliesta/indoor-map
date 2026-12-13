# Bukti T-595c · Vendor Portal: antrean permintaan trial on-premise

Gambar dibuat ulang 2026-12-12 dengan Supabase lokal, dasbor vendor dan Admin di desktop
1440 × 900, email di Mailpit. Instalasi uji mengajukan trial lewat endpoint yang sama dengan halaman
Aktivasi Admin.
Spec: `e2e/tests/vendor/T-595c-trial-queue.spec.ts` (gambar 01–04) dan
`e2e/tests/license/f2/T-595c-trial-queue.spec.ts` (gambar 05–06), masing-masing 1 lulus.

| Berkas | Test case | Isi |
| --- | --- | --- |
| `01-antrean.png` | TC-OPS-14 | Klien & Instalasi: "Permintaan trial on-premise (2 menunggu)", tiap baris berisi instansi, pemohon, email, ID instalasi, waktu, tombol Setujui dan Tolak |
| `02-setujui.png` | TC-OPS-14 | Dialog "Setujui trial RS Antrean …?": ID instalasi, email tujuan, lama trial 20 hari (batas 14–30) |
| `03-disetujui.png` | TC-OPS-14 | Setelah disetujui: baris "Disetujui" dengan penyetuju, klien dan instalasi tercatat otomatis dengan lisensi trial 12 Des 2026 – 1 Jan 2027, toast "dikirim ke …" |
| `04-ditolak.png` | TC-OPS-14 | Permintaan kedua ditolak dengan alasan "Data instansi belum bisa diverifikasi"; alasan tampil di baris, pemohon diberi tahu lewat email |
| `05-admin-menunggu.png` | TC-OPS-14 | Admin klien, halaman Pasang lisensi → Mulai trial: "Permintaan trial terkirim dan menunggu persetujuan vendor", berkas akan dikirim ke email pemohon. Di instalasi uji ini lisensi lama masih berlaku, maka ada juga catatan "Lisensi berlaku. Kembali ke Admin" |
| `06-admin-trial-terpasang.png` | TC-OPS-14 | Berkas dari email vendor dipasang di tab Unggah berkas: Admin menampilkan "Trial — sisa 14 hari (berakhir 26 Desember 2026)" dan batas data trial |

Perbaikan spec: gambar kini diambil dengan animasi dituntaskan dulu (`animations: 'disabled'`).
Sebelumnya `02` tertangkap saat dialog masih memudar masuk.
