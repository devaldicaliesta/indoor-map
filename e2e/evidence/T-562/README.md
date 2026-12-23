# T-562 · Shell Windows (WPF) — bukti

Kode: `devices/windows-shell/` (lihat README di sana).

## Otomatis

| Pemeriksaan | Di mana | Hasil |
| --- | --- | --- |
| 36 unit test (validasi alamat, origin, jeda watchdog, argumen, kode keluar) | `dotnet test`, Linux | lulus (2026-12-23) |
| Build exe win-x64 self-contained | `dotnet publish`, Linux | berhasil, ±65 MB |
| Uji asap: shell membuka Info Point, watchdog kedua ditolak, proses dibunuh → shell baru + halaman dimuat ulang, tangkapan layar | `tests/smoke.ps1` di runner `windows-latest` (workflow `windows-shell.yml`) | lihat artefak `info-point-shell` di run workflow PR |

## TC-DEV-04 · manual di perangkat Windows (menunggu pemilik/teknisi)

Catat: versi Windows, model layar sentuh, versi WebView2 Runtime, alamat Info Point.

| # | Langkah | Hasil yang diharapkan | Bukti |
| --- | --- | --- | --- |
| 1 | Pasang mengikuti README langkah 1–6, nyalakan ulang | Tanpa disentuh, layar langsung ke Info Point layar penuh | `01-menyala.jpg` |
| 2 | Pairing dengan kode dari Admin, lalu nyalakan ulang | Pairing tetap berlaku, Admin menunjukkan Online | `02-pairing.jpg` |
| 3 | Coba keluar dengan sentuhan: geser dari tepi, tekan lama, cubit | Tetap di Info Point | `03-terkunci.jpg` |
| 4 | Task Manager → akhiri `InfoPointShell.exe` (yang berjendela) | Dalam ±5 detik Info Point tampil lagi | `04-pulih-crash.jpg` |
| 5 | Cabut kabel jaringan, tunggu 2 menit, pasang lagi | Peta tetap bisa dipakai saat putus; Admin Online lagi setelah tersambung | `05-jaringan.jpg` |
| 6 | Cabut jaringan, nyalakan ulang perangkat | Peta tampil dari cache; bila belum pernah termuat, "Menyambungkan ke peta…" lalu termuat sendiri setelah jaringan pulih | `06-boot-offline.jpg` |
| 7 | Ctrl+Alt+Shift+Q dari keyboard | Shell dan watchdog berhenti, tidak menyala lagi | `07-keluar.jpg` |

Hasil: — (diisi setelah uji)
