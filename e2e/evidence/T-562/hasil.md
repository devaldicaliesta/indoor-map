### TC-DEV-04

| Langkah | Uji | Hasil | Rincian |
| --- | --- | --- | --- |
| 0 | Lingkungan | catatan | Microsoft Windows Server 2025 Datacenter; WebView2 158.0.4370.61; sentuhan suntikan True |
| 1 | --configure menolak alamat yang bukan Info Point | lulus |  |
| 1 | --configure menyimpan alamat Info Point | lulus |  |
| 1 | --install-autostart menulis kunci Run | lulus | nilainya persis "<exe>" --watchdog |
| 1 | Perintah dari kunci Run membuka Info Point (layar pairing) | lulus | 10.7 detik sejak perintah dijalankan |
| 1 | Jendela shell menutup seluruh layar | lulus | InfoPointShell:HwndWrapper[InfoPointShell;;*] 1920x1080; WindowsTerminal:CASCADIA_HOSTING_WINDOW_CLASS 1044x635; explorer:Shell_TrayWnd 1920x48; explorer:Progman 1920x1080 |
| 2 | Kode milik Info Point lain membuka Info Point itu | lulus | peta tampil 0.6 detik setelah Pasangkan |
| 2 | Kode pairing dari Admin diketik di keyboard layar, peta terbuka | lulus | peta tampil 0.4 detik setelah Pasangkan |
| 2 | Semua proses dimatikan paksa 3 detik setelah pairing: pairing tetap berlaku | lulus | peta tampil 1.9 detik setelah dinyalakan |
| 2 | Aplikasi Visitor sungguhan dengan peta WebGL | lulus | versi peta 1 |
| 2 | Admin menerima heartbeat (Online) | lulus | {"dipasangkan" : true, "diam" : 5, "versi" : 0} |
| 2 | Cari lokasi dan hitung rute dengan jaringan | lulus | Sewa Mobil, lewat keyboard layar |
| 2 | Admin mencatat versi peta yang dimuat | lulus | {"dipasangkan" : true, "diam" : 1, "versi" : 1} |
| 2 | Semua proses dimatikan paksa lalu dinyalakan lagi: pairing tetap berlaku | lulus | peta tampil 2 detik setelah dinyalakan |
| 2 | Admin menunjukkan Online lagi | lulus | {"dipasangkan" : true, "diam" : 0, "versi" : 1} |
| 3 | Sentuhan pertama | catatan | touch@500,420; jendela depan: InfoPointShell |
| 3 | Alt+F4 | lulus | tombol terakhir di halaman: Alt+F4 |
| 3 | F5 | lulus | tombol terakhir di halaman: F5 |
| 3 | Ctrl+R | lulus | tombol terakhir di halaman: Ctrl+KeyR |
| 3 | Ctrl+Shift+R | lulus | tombol terakhir di halaman: Ctrl+Shift+KeyR |
| 3 | Ctrl+W | lulus | tombol terakhir di halaman: Ctrl+KeyW |
| 3 | Ctrl+F4 | lulus | tombol terakhir di halaman: Ctrl+F4 |
| 3 | Ctrl+N | lulus | tombol terakhir di halaman: Ctrl+KeyN |
| 3 | Ctrl+Shift+N | lulus | tombol terakhir di halaman: Ctrl+Shift+KeyN |
| 3 | Ctrl+T | lulus | tombol terakhir di halaman: Ctrl+KeyT |
| 3 | F12 | lulus | tombol terakhir di halaman: F12 |
| 3 | Ctrl+Shift+I | lulus | tombol terakhir di halaman: Ctrl+Shift+KeyI |
| 3 | Ctrl+P | lulus | tombol terakhir di halaman: Ctrl+KeyP |
| 3 | Ctrl+S | lulus | tombol terakhir di halaman: Ctrl+KeyS |
| 3 | Ctrl+O | lulus | tombol terakhir di halaman: Ctrl+KeyO |
| 3 | Ctrl+U | lulus | tombol terakhir di halaman: Ctrl+KeyU |
| 3 | Ctrl+F | lulus | tombol terakhir di halaman: Ctrl+KeyF |
| 3 | Ctrl+L | lulus | tombol terakhir di halaman: Ctrl+KeyL |
| 3 | Ctrl+J | lulus | tombol terakhir di halaman: Ctrl+KeyJ |
| 3 | Ctrl+H | lulus | tombol terakhir di halaman: Ctrl+KeyH |
| 3 | F1 | lulus | tombol terakhir di halaman: F1 |
| 3 | F3 | lulus | tombol terakhir di halaman: F3 |
| 3 | F6 | lulus | tombol terakhir di halaman: F6 |
| 3 | F7 | lulus | tombol terakhir di halaman: F7 |
| 3 | F11 | lulus | tombol terakhir di halaman: F11 |
| 3 | Esc | lulus | tombol terakhir di halaman: Escape |
| 3 | Alt+Spasi | lulus | tombol terakhir di halaman: Alt+AltLeft |
| 3 | Tombol menu | lulus | tombol terakhir di halaman: ContextMenu |
| 3 | Shift+F10 | lulus | tombol terakhir di halaman: Shift+F10 |
| 3 | Ctrl+Plus | lulus | tombol terakhir di halaman: Ctrl+Equal |
| 3 | Ctrl+Minus | lulus | tombol terakhir di halaman: Ctrl+Minus |
| 3 | Ctrl+0 | lulus | tombol terakhir di halaman: Ctrl+Digit0 |
| 3 | Alt+Kiri | lulus | tombol terakhir di halaman: Alt+ArrowLeft |
| 3 | Alt+Kanan | lulus | tombol terakhir di halaman: Alt+ArrowRight |
| 3 | Alt+Home | lulus | tombol terakhir di halaman: Alt+Home |
| 3 | Tombol Mundur browser | lulus | tombol terakhir di halaman: BrowserBack |
| 3 | Tombol Beranda browser | lulus | tombol terakhir di halaman: BrowserHome |
| 3 | Klik kanan di peta | lulus | sampai ke halaman: touch@500,420 mouse@500,500 |
| 3 | Klik kanan di panel | lulus | sampai ke halaman: touch@500,420 mouse@500,500 mouse@1500,1000 |
| 3 | Ctrl+roda di panel (zoom halaman) | lulus |  |
| 3 | Tombol mundur di tetikus | lulus | sampai ke halaman: mouse@500,500 mouse@1500,1000 mouse@1500,900 |
| 3 | Halaman membuka situs lain di tab yang sama | lulus |  |
| 3 | Halaman membuka situs lain di jendela baru | lulus |  |
| 3 | Halaman membuka file lokal | lulus |  |
| 3 | Penolakan navigasi tercatat di shell.log | lulus | 1 baris |
| 3 | Geser dari tepi kiri | lulus | sampai ke halaman: mouse@1500,1000 mouse@1500,900 touch@0,500 |
| 3 | Geser dari tepi kanan | lulus | sampai ke halaman: mouse@1500,900 touch@0,500 touch@1919,500 |
| 3 | Geser dari tepi atas | lulus | sampai ke halaman: touch@0,500 touch@1919,500 touch@900,0 |
| 3 | Geser dari tepi bawah | lulus | sampai ke halaman: touch@1919,500 touch@900,0 touch@900,1079 |
| 3 | Geser 3 jari ke bawah | lulus | sampai ke halaman: touch@700,540 touch@790,540 touch@880,540 |
| 3 | Geser 3 jari ke atas | lulus |  |
| 3 | Geser 3 jari ke kiri | lulus |  |
| 3 | Geser 4 jari ke bawah | lulus | sampai ke halaman: touch@790,540 touch@880,540 touch@970,540 |
| 3 | Geser 4 jari ke atas | lulus |  |
| 3 | Geser 4 jari ke kiri | lulus |  |
| 3 | Geser mendatar di panel (kembali/maju) | lulus | sampai ke halaman: touch@970,540 touch@1250,1000 touch@1850,1000 |
| 3 | Tekan lama di peta | lulus | sampai ke halaman: touch@1250,1000 touch@1850,1000 touch@500,500 |
| 3 | Tekan lama di panel | lulus | sampai ke halaman: touch@1850,1000 touch@500,500 touch@1500,300 |
| 3 | Cubit membesar di panel | lulus | sampai ke halaman: touch@1500,300 touch@1500,800 touch@1560,860 |
| 3 | Cubit membesar di peta (hanya peta yang membesar) | lulus | sampai ke halaman: touch@1560,860 touch@500,500 touch@560,560 |
| 3 | Tautan "Lisensi komponen sumber terbuka" di dialog Informasi peta | lulus | sampai ke halaman: touch@560,560 touch@1734,54 touch@960,710 |
| 3 | Penolakan tautan lisensi tercatat di shell.log | lulus | 1 baris |
| 4 | Proses InfoPointShell.exe berjendela dibunuh: tampil lagi | lulus | jendela baru 2.7 detik, peta siap 4 detik |
| 4 | Jendela tampil lagi dalam 5 detik | lulus | 2.7 detik |
| 4 | Proses render WebView2 dibunuh: halaman dimuat ulang di shell yang sama | lulus | 1 proses render, peta siap 3 detik |
| 4 | Proses GPU WebView2 dibunuh | catatan | peta=True, dimuat ulang=False; gambar 4c |
| 4 | Proses browser WebView2 dibunuh: watchdog membuat shell baru | lulus | peta siap 5 detik |
| 4 | Jendela dibekukan: watchdog menggantinya | lulus | peta siap 90.6 detik setelah dibekukan |
| 5 | Jaringan diputus: server tidak terjangkau | lulus | kartu fisik yang masih menyala: 0 |
| 5 | Setelah 130 detik putus halaman tetap hidup | lulus | tanpa muat ulang; navigator.onLine=True |
| 5 | Cari lokasi dan hitung rute saat jaringan putus | lulus | Sewa Mobil, lewat keyboard layar |
| 5 | Admin menganggap perangkat Offline selama putus (diam > 120 detik) | lulus | heartbeat terakhir 140 detik lalu |
| 5 | Jaringan tersambung: Online lagi tanpa disentuh | lulus | heartbeat baru 9.9 detik setelah tersambung |
| 6 | Mulai tanpa jaringan: peta dari cache | lulus | peta siap 2 detik, versi 1, service worker True |
| 6 | Cari lokasi dan hitung rute setelah mulai tanpa jaringan | lulus | Sewa Mobil, lewat keyboard layar |
| 6 | Jaringan pulih: Online lagi tanpa disentuh | lulus | heartbeat baru 23.8 detik setelah pulih |
| 6 | Belum pernah termuat, tanpa jaringan: layar menampilkan "Menyambungkan ke peta..." | lulus | gagal memuat tercatat setelah 3.4 detik; di tengah layar TextBlock: Menyambungkan ke peta… Connecting to the map… |
| 7 | Ctrl+Alt+Shift+Q juga berlaku saat layar "Menyambungkan ke peta..." | lulus | 0.2 detik |
| 6 | Jaringan pulih: termuat sendiri tanpa disentuh | lulus | 11.8 detik setelah jaringan pulih |
| 6 | Kode pairing dari Admin diketik di keyboard layar, peta terbuka | lulus | peta tampil 0.4 detik setelah Pasangkan |
| 6 | Baru sekali termuat lalu mulai tanpa jaringan: peta dari cache | lulus | 2.2 detik |
| 6 | Baru sekali termuat, jaringan pulih: peta tetap tampil dan Online lagi tanpa disentuh | lulus | heartbeat baru 29.6 detik setelah pulih |
| 7 | Ctrl+Alt+Shift+Q menghentikan shell dan watchdog | lulus | 0.2 detik |
| 7 | Tidak menyala lagi selama 75 detik | lulus |  |
| 7 | shell.log mencatat keluar oleh teknisi | lulus |  |
| 7 | --remove-autostart menghapus kunci Run | lulus |  |

### TC-DEV-04 langkah 1: masuk akun kios

| Langkah | Uji | Hasil | Rincian |
| --- | --- | --- | --- |
| 1 | Akun kios adalah pengguna biasa | lulus |  |
| 1 | Akun kios masuk pertama kali | lulus | desktop siap 27.6 detik |
| 1 | --install-autostart oleh akun kios menulis kunci Run akun itu | lulus | "C:\Program Files\IndoorMap\InfoPointShell\InfoPointShell.exe" --watchdog; 4 detik setelah dijalankan |
| 1 | Setelah masuk, Windows menjalankan watchdog dari kunci Run | lulus | induk explorer, pemilik kios, sesi 3 |
| 1 | Tanpa disentuh, layar langsung ke Info Point | lulus | 6.2 detik setelah desktop akun kios mulai |
| 2 | Pairing di sesi akun kios | lulus | tombol keyboard layar ditekan lewat skrip |
| 2 | Keluar dan masuk lagi segera setelah pairing: langsung ke peta | lulus | 8.1 detik sejak menyambung |
