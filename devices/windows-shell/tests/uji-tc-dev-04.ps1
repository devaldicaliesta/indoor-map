# Uji TC-DEV-04 (T-562) di Windows dengan desktop interaktif: shell sungguhan membuka aplikasi
# Visitor mode Info Point dari server uji (tests/server/mulai.ps1). Mencakup auto-start, pairing,
# penguncian, pemulihan crash, jaringan putus, mulai tanpa jaringan, dan pintasan keluar teknisi.
# MENGHAPUS data shell akun ini dan mengubah firewall serta resolusi layar: hanya untuk mesin uji.
# Pakai: pwsh tests/uji-tc-dev-04.ps1 -Exe out/InfoPointShell.exe -Server server/server.json -Bukti bukti
param(
  [Parameter(Mandatory)] [string] $Exe,
  [Parameter(Mandatory)] [string] $Server,
  [string] $Bukti = 'bukti',
  [int] $PutusDetik = 130
)
$ErrorActionPreference = 'Stop'
Import-Module (Join-Path $PSScriptRoot 'uji/Bantu.psm1') -Force
$Exe = (Resolve-Path $Exe).Path
$info = Get-Content $Server -Raw | ConvertFrom-Json
$dataLokal = Join-Path $env:LOCALAPPDATA 'IndoorMap/InfoPointShell'
$log = Join-Path $dataLokal 'shell.log'
$konfigurasi = Join-Path $env:ProgramData 'IndoorMap/InfoPointShell/config.json'
$kunciRun = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
$T = $Tombol

function Start-DariRun {
  $perintah = (Get-ItemProperty $kunciRun).IndoorMapInfoPoint
  Start-Process cmd.exe -ArgumentList "/s /c `"$perintah`"" -WindowStyle Hidden
}
function Wait-Peta([int] $detik = 60) {
  Wait-Sampai { $h = Get-Halaman; $h -and $h.peta } $detik
}
function Wait-PetaBaru([long] $asal, [int] $detik = 60) {
  Wait-Sampai { $h = Get-Halaman; $h -and $h.peta -and $h.asal -ne $asal } $detik
}
function Invoke-Pairing([string] $langkah, [string] $awalan = 'BDR-BERANGKAT', [string] $uji = 'Kode pairing dari Admin diketik di keyboard layar, peta terbuka') {
  Send-KetukUnsur '#pairing-code'
  Send-KeyboardLayar (Invoke-Admin kode $awalan)
  Send-KetukUnsur 'fieldset button' 'Pasangkan'
  $detik = Wait-Sampai { $h = Get-Halaman; $h -and $h.peta -and $h.kode -like "$awalan-*" } 45
  Write-Hasil $langkah $uji ($null -ne $detik) "peta tampil $detik detik setelah Pasangkan"
}
function Test-Rute([string] $langkah, [string] $keadaan) {
  try {
    Send-KetukUnsur 'input[type="search"], [role="searchbox"]'
    Send-KeyboardLayar 'SEWA'
    Send-KetukUnsur 'fieldset button' 'Cari'
    Send-KetukUnsur 'button' 'Rute ke sini'
    $detik = Wait-Sampai { Invoke-Halaman "!!document.querySelector('[aria-label=`"QR rute untuk HP`"]')" } 20
    Write-Hasil $langkah "Cari lokasi dan hitung rute $keadaan" ($null -ne $detik) 'Sewa Mobil, lewat keyboard layar'
  }
  catch { Write-Hasil $langkah "Cari lokasi dan hitung rute $keadaan" $false "$_" }
}

function Get-Keadaan {
  $h = Get-Halaman
  $anak = Get-Jendela
  [ordered]@{
    proses = $anak ? $anak.Id : 0
    depan = [Uji.Layar]::JendelaDepan()
    jendela = ([Uji.Layar]::JendelaTampak() | Sort-Object) -join '; '
    halaman = (Get-TargetDevTool).Count
    url = $h.url; asal = $h.asal; dpr = $h.dpr; skala = $h.skala; ukuran = $h.ukuran
    riwayat = $h.riwayat; cetak = $h.cetak; mundur = $h.mundur
  }
}
function Test-Terkunci([string] $nama, [scriptblock] $aksi, [switch] $Tombol) {
  $sebelum = Get-Keadaan
  $lama = Get-Halaman
  try { & $aksi } catch { Write-Hasil '3' $nama $false "masukan gagal dikirim: $_"; return }
  Start-Sleep -Milliseconds 1200
  $sesudah = Get-Keadaan
  $baru = Get-Halaman
  $beda = @($sebelum.Keys | Where-Object { "$($sebelum[$_])" -ne "$($sesudah[$_])" } | ForEach-Object { "$_`: $($sebelum[$_]) -> $($sesudah[$_])" })
  $masukan = $baru.sentuh -ne $lama.sentuh ? "sampai ke halaman: $($baru.sentuh)" : ($baru.tombol -and $Tombol ? "tombol terakhir di halaman: $($baru.tombol)" : '')
  Write-Hasil '3' $nama ($beda.Count -eq 0) ($beda.Count ? ($beda -join ' | ') : $masukan)
  if ($beda.Count) {
    Save-Layar "3-gagal-$($nama -replace '[^A-Za-z0-9]+', '-')"
    if ([Uji.Layar]::JendelaDepan() -ne 'InfoPointShell') { Send-Chord $T.Esc; Start-Sleep -Seconds 1 }
    Send-Ketuk 1500 1000
    Start-Sleep -Seconds 1
  }
}
function Send-Chord { [Uji.Masukan]::Tombol([uint16[]] $args) }

$sentuh = Initialize-Uji $Bukti
Write-Catatan '0' 'Lingkungan' ("{0}; WebView2 {1}; sentuhan suntikan {2}" -f (Get-CimInstance Win32_OperatingSystem).Caption,
  ((Get-ItemProperty 'HKLM:\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}' -ErrorAction SilentlyContinue).pv), $sentuh)
Stop-Semua
Remove-Item $dataLokal, $konfigurasi -Recurse -Force -ErrorAction SilentlyContinue

try {
  $jendela = Start-Process $Exe -ArgumentList '--configure' -PassThru
  Wait-Sampai { Get-Jendela } 30 | Out-Null
  Start-Sleep -Seconds 2
  [Uji.Masukan]::Ketik('https://situs-lain.example/')
  Send-Chord $T.Enter
  Start-Sleep -Seconds 1
  Save-Layar '1a-alamat-salah'
  Write-Hasil '1' '--configure menolak alamat yang bukan Info Point' (-not (Test-Path $konfigurasi) -and -not $jendela.HasExited)
  Send-Chord $T.Ctrl 0x41
  [Uji.Masukan]::Ketik($info.url)
  Send-Chord $T.Enter
  $jendela.WaitForExit(10000) | Out-Null
  $tersimpan = (Test-Path $konfigurasi) -and (Get-Content $konfigurasi -Raw | ConvertFrom-Json).url -eq $info.url
  Write-Hasil '1' '--configure menyimpan alamat Info Point' $tersimpan
  if (-not $tersimpan) {
    Get-Shell | Stop-Process -Force
    New-Item -ItemType Directory -Force (Split-Path $konfigurasi) | Out-Null
    @{ url = $info.url } | ConvertTo-Json | Set-Content $konfigurasi
  }

  $pasang = Start-Process $Exe -ArgumentList '--install-autostart' -PassThru
  Wait-Sampai { Get-Jendela } 30 | Out-Null
  Start-Sleep -Seconds 1
  Save-Layar '1b-autostart-terpasang'
  Send-Chord $T.Enter
  if (-not $pasang.WaitForExit(10000)) { $pasang.Kill() }
  $perintah = (Get-ItemProperty $kunciRun).IndoorMapInfoPoint
  Write-Hasil '1' '--install-autostart menulis kunci Run' ($perintah -eq "`"$Exe`" --watchdog") 'nilainya persis "<exe>" --watchdog'

  Start-DariRun
  $detik = Wait-Sampai { $h = Get-Halaman; $h -and $h.pairing } 90
  Write-Hasil '1' 'Perintah dari kunci Run membuka Info Point (layar pairing)' ($null -ne $detik) "$detik detik sejak perintah dijalankan"
  $anak = Get-Jendela
  Save-Layar '1c-layar-pairing'
  Write-Hasil '1' 'Jendela shell menutup seluruh layar' ([Uji.Layar]::JendelaTampak() -match '^InfoPointShell:.* 1920x1080$' ? $true : $false) (([Uji.Layar]::JendelaTampak()) -join '; ')

  Invoke-Pairing '2' 'BDR-DATANG' 'Kode milik Info Point lain membuka Info Point itu'
  Stop-Semua
  Start-DariRun
  Wait-Sampai { $h = Get-Halaman; $h -and $h.pairing } 60 | Out-Null
  Invoke-Pairing '2'
  Start-Sleep -Seconds 3
  Stop-Semua
  Start-DariRun
  $detik = Wait-Peta 45
  Write-Hasil '2' 'Semua proses dimatikan paksa 3 detik setelah pairing: pairing tetap berlaku' ($null -ne $detik) "peta tampil $detik detik setelah dinyalakan"
  if ($null -eq $detik) { Invoke-Pairing '2' }
  Start-Sleep -Seconds 4
  Save-Layar '2a-setelah-pairing'
  $h = Get-Halaman
  Write-Hasil '2' 'Aplikasi Visitor sungguhan dengan peta WebGL' ($h.peta -and -not $h.tanpaWebgl -and $h.versi) "versi peta $($h.versi)"
  Write-Hasil '2' 'Admin menerima heartbeat (Online)' ($null -ne (Wait-Sampai { Test-Daring } 45)) (Invoke-Admin status)
  Test-Rute '2' 'dengan jaringan'
  Start-Sleep -Seconds 2
  Save-Layar '2b-rute'
  $detik = Wait-Sampai { (Get-StatusAdmin).versi -eq 1 } 45
  Write-Hasil '2' 'Admin mencatat versi peta yang dimuat' ($null -ne $detik) (Invoke-Admin status)
  Stop-Semua
  Start-Sleep -Seconds 3
  Start-DariRun
  $detik = Wait-Peta 90
  $h = Get-Halaman
  Write-Hasil '2' 'Semua proses dimatikan paksa lalu dinyalakan lagi: pairing tetap berlaku' ($null -ne $detik -and -not $h.pairing) "peta tampil $detik detik setelah dinyalakan"
  $detik = Wait-HeartbeatBaru
  Write-Hasil '2' 'Admin menunjukkan Online lagi' ($null -ne $detik) (Invoke-Admin status)
  Start-Sleep -Seconds 2
  Save-Layar '2c-setelah-nyala-ulang'

  Add-Penanda
  Send-Ketuk 500 420
  Start-Sleep -Seconds 1
  Write-Catatan '3' 'Sentuhan pertama' "$((Get-Halaman).sentuh); jendela depan: $([Uji.Layar]::JendelaDepan())"
  $chord = [ordered]@{
    'Alt+F4' = $T.Alt, $T.F4; 'F5' = , $T.F5; 'Ctrl+R' = $T.Ctrl, 0x52; 'Ctrl+Shift+R' = $T.Ctrl, $T.Shift, 0x52
    'Ctrl+W' = $T.Ctrl, 0x57; 'Ctrl+F4' = $T.Ctrl, $T.F4; 'Ctrl+N' = $T.Ctrl, 0x4E; 'Ctrl+Shift+N' = $T.Ctrl, $T.Shift, 0x4E
    'Ctrl+T' = $T.Ctrl, 0x54; 'F12' = , $T.F12; 'Ctrl+Shift+I' = $T.Ctrl, $T.Shift, 0x49; 'Ctrl+P' = $T.Ctrl, 0x50
    'Ctrl+S' = $T.Ctrl, 0x53; 'Ctrl+O' = $T.Ctrl, 0x4F; 'Ctrl+U' = $T.Ctrl, 0x55; 'Ctrl+F' = $T.Ctrl, 0x46
    'Ctrl+L' = $T.Ctrl, 0x4C; 'Ctrl+J' = $T.Ctrl, 0x4A; 'Ctrl+H' = $T.Ctrl, 0x48; 'F1' = , $T.F1; 'F3' = , $T.F3; 'F6' = , $T.F6
    'F7' = , $T.F7; 'F11' = , $T.F11; 'Esc' = , $T.Esc; 'Alt+Spasi' = $T.Alt, $T.Spasi; 'Tombol menu' = , $T.Menu
    'Shift+F10' = $T.Shift, 0x79; 'Ctrl+Plus' = $T.Ctrl, $T.Plus; 'Ctrl+Minus' = $T.Ctrl, $T.Minus; 'Ctrl+0' = $T.Ctrl, 0x30
    'Alt+Kiri' = $T.Alt, $T.Kiri; 'Alt+Kanan' = $T.Alt, $T.Kanan; 'Alt+Home' = $T.Alt, $T.Home
    'Tombol Mundur browser' = , $T.Mundur; 'Tombol Beranda browser' = , $T.Beranda
  }
  foreach ($nama in $chord.Keys) {
    $kunci = [uint16[]] $chord[$nama]
    Test-Terkunci $nama { [Uji.Masukan]::Tombol($kunci) } -Tombol
  }
  Test-Terkunci 'Klik kanan di peta' { [Uji.Masukan]::Klik(500, 500, 'kanan') }
  Test-Terkunci 'Klik kanan di panel' { [Uji.Masukan]::Klik(1500, 1000, 'kanan') }
  Test-Terkunci 'Ctrl+roda di panel (zoom halaman)' { [Uji.Masukan]::Roda(1500, 900, 4, $true) }
  Test-Terkunci 'Tombol mundur di tetikus' { [Uji.Masukan]::Klik(1500, 900, 'samping1') }
  Test-Terkunci 'Halaman membuka situs lain di tab yang sama' { Invoke-Halaman "location.href = 'https://example.com/'" }
  Test-Terkunci 'Halaman membuka situs lain di jendela baru' { Invoke-Halaman "window.open('https://example.com/')" }
  Test-Terkunci 'Halaman membuka file lokal' { Invoke-Halaman "location.href = 'file:///C:/Windows/win.ini'" }
  $ditolak = @(Select-String -Path $log -Pattern 'Navigasi keluar origin ditolak: https://example.com/').Count
  Write-Hasil '3' 'Penolakan navigasi tercatat di shell.log' ($ditolak -ge 1) "$ditolak baris"
  Save-Layar '3a-setelah-keyboard'
  if ($sentuh) {
    $titik = { param($x, $y) [Uji.Masukan+Titik]::new($x, $y) }
    $geser = { param($x1, $y1, $x2, $y2) [Uji.Masukan]::Gestur(@(& $titik $x1 $y1), @(& $titik $x2 $y2), 350, 0) }
    Test-Terkunci 'Geser dari tepi kiri' { & $geser 0 500 700 500 }
    Test-Terkunci 'Geser dari tepi kanan' { & $geser 1919 500 1200 500 }
    Test-Terkunci 'Geser dari tepi atas' { & $geser 900 0 900 600 }
    Test-Terkunci 'Geser dari tepi bawah' { & $geser 900 1079 900 500 }
    foreach ($jari in 3, 4) {
      foreach ($arah in 'bawah', 'atas', 'kiri') {
        $awal = @(0..($jari - 1) | ForEach-Object { & $titik (700 + 90 * $_) 540 })
        $dx = $arah -eq 'kiri' ? -400 : 0
        $dy = @{ bawah = 400; atas = -400; kiri = 0 }[$arah]
        $akhir = @($awal | ForEach-Object { & $titik ($_.X + $dx) ($_.Y + $dy) })
        Test-Terkunci "Geser $jari jari ke $arah" { [Uji.Masukan]::Gestur($awal, $akhir, 300, 0) }
      }
    }
    Test-Terkunci 'Geser mendatar di panel (kembali/maju)' { & $geser 1250 1000 1850 1000; & $geser 1850 1000 1250 1000 }
    Test-Terkunci 'Tekan lama di peta' { [Uji.Masukan]::Gestur(@(& $titik 500 500), @(& $titik 500 500), 0, 2000) }
    Test-Terkunci 'Tekan lama di panel' { [Uji.Masukan]::Gestur(@(& $titik 1500 300), @(& $titik 1500 300), 0, 2000) }
    Save-Layar '3b-tekan-lama'
    Test-Terkunci 'Cubit membesar di panel' { [Uji.Masukan]::Gestur(@((& $titik 1500 800), (& $titik 1560 860)), @((& $titik 1250 560), (& $titik 1800 1040)), 500, 0) }
    Test-Terkunci 'Cubit membesar di peta (hanya peta yang membesar)' { [Uji.Masukan]::Gestur(@((& $titik 500 500), (& $titik 560 560)), @((& $titik 250 250), (& $titik 900 900)), 500, 0) }
    Start-Sleep -Seconds 1
    Save-Layar '3c-setelah-cubit'
  }
  try {
    Send-KetukUnsur 'button' 'Informasi peta'
    Start-Sleep -Seconds 1
    Save-Layar '3d-dialog-informasi'
    Test-Terkunci 'Tautan "Lisensi komponen sumber terbuka" di dialog Informasi peta' { Send-KetukUnsur 'a[href="/third-party-notices.txt"]'; Start-Sleep -Seconds 2 }
    Save-Layar '3e-setelah-tautan-lisensi'
    $ditolak = @(Select-String -Path $log -Pattern 'Jendela baru ditolak: .*/third-party-notices.txt').Count
    Write-Hasil '3' 'Penolakan tautan lisensi tercatat di shell.log' ($ditolak -ge 1) "$ditolak baris"
  }
  catch { Write-Hasil '3' 'Tautan di dialog Informasi peta' $false "$_" }
  if ((Get-Halaman).url -notlike "https://$($info.visitor)/ip/*") { Stop-Semua; Start-DariRun; Wait-Peta 60 | Out-Null }

  $asal = (Get-Halaman).asal
  $anak = Get-Jendela
  $jam = [Diagnostics.Stopwatch]::StartNew()
  Stop-Process -Id $anak.Id -Force
  $jendelaBaru = Wait-Sampai { $j = Get-Jendela; $j -and $j.Id -ne $anak.Id } 60
  $peta = Wait-PetaBaru $asal 60
  $detik = [Math]::Round($jam.Elapsed.TotalSeconds, 1)
  Write-Hasil '4' 'Proses InfoPointShell.exe berjendela dibunuh: tampil lagi' ($null -ne $peta) "jendela baru $jendelaBaru detik, peta siap $detik detik"
  Write-Hasil '4' 'Jendela tampil lagi dalam 5 detik' ($null -ne $jendelaBaru -and $jendelaBaru -le 5) "$jendelaBaru detik"
  Start-Sleep -Seconds 2
  Save-Layar '4a-setelah-proses-dibunuh'

  $asal = (Get-Halaman).asal
  $anak = Get-Jendela
  $render = Get-ProsesWebView 'renderer'
  $render | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  $peta = Wait-PetaBaru $asal 60
  Write-Hasil '4' 'Proses render WebView2 dibunuh: halaman dimuat ulang di shell yang sama' ($null -ne $peta -and (Get-Jendela).Id -eq $anak.Id) "$($render.Count) proses render, peta siap $peta detik"
  Start-Sleep -Seconds 2
  Save-Layar '4b-setelah-render-dibunuh'

  $asal = (Get-Halaman).asal
  Get-ProsesWebView 'gpu-process' | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  Start-Sleep -Seconds 6
  $h = Get-Halaman
  Save-Layar '4c-setelah-gpu-dibunuh'
  Write-Catatan '4' 'Proses GPU WebView2 dibunuh' "peta=$($h.peta), dimuat ulang=$($h.asal -ne $asal); gambar 4c"

  $asal = (Get-Halaman).asal
  $anak = Get-Jendela
  $jam = [Diagnostics.Stopwatch]::StartNew()
  Get-ProsesWebView '' | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  $peta = Wait-PetaBaru $asal 60
  Write-Hasil '4' 'Proses browser WebView2 dibunuh: watchdog membuat shell baru' ($null -ne $peta -and (Get-Jendela).Id -ne $anak.Id) "peta siap $([Math]::Round($jam.Elapsed.TotalSeconds, 1)) detik"

  $asal = (Get-Halaman).asal
  $anak = Get-Jendela
  $jam = [Diagnostics.Stopwatch]::StartNew()
  [Uji.Layar]::Bekukan($anak)
  $peta = Wait-PetaBaru $asal 130
  Write-Hasil '4' 'Jendela dibekukan: watchdog menggantinya' ($null -ne $peta -and (Get-Jendela).Id -ne $anak.Id) "peta siap $([Math]::Round($jam.Elapsed.TotalSeconds, 1)) detik setelah dibekukan"

  Wait-Sampai { Test-Daring } 45 | Out-Null
  $asal = (Get-Halaman).asal
  Set-Kabel $info.ip $true
  $jam = [Diagnostics.Stopwatch]::StartNew()
  $terputus = $false
  try { Invoke-WebRequest "https://$($info.visitor)/" -TimeoutSec 5 | Out-Null } catch { $terputus = $true }
  Write-Hasil '5' 'Jaringan diputus: server tidak terjangkau' $terputus "kartu fisik yang masih menyala: $(@(Get-NetAdapter -Physical | Where-Object Status -EQ 'Up').Count)"
  while ($jam.Elapsed.TotalSeconds -lt $PutusDetik) { Start-Sleep -Seconds 1 }
  $h = Get-Halaman
  Write-Hasil '5' "Setelah $PutusDetik detik putus halaman tetap hidup" ($h.peta -and $h.asal -eq $asal) "tanpa muat ulang; navigator.onLine=$($h.daring)"
  Test-Rute '5' 'saat jaringan putus'
  Start-Sleep -Seconds 2
  Save-Layar '5a-rute-saat-putus'
  $s = Get-StatusAdmin
  Write-Hasil '5' 'Admin menganggap perangkat Offline selama putus (diam > 120 detik)' ($s.diam -gt 120) "heartbeat terakhir $($s.diam) detik lalu"
  Set-Kabel $info.ip $false
  $detik = Wait-HeartbeatBaru 90
  Write-Hasil '5' 'Jaringan tersambung: Online lagi tanpa disentuh' ($null -ne $detik) "heartbeat baru $detik detik setelah tersambung"

  Stop-Semua
  Set-Jaringan $info.ip $true
  Start-DariRun
  $detik = Wait-Peta 90
  $h = Get-Halaman
  Write-Hasil '6' 'Mulai tanpa jaringan: peta dari cache' ($null -ne $detik -and -not $h.pairing) "peta siap $detik detik, versi $($h.versi), service worker $($h.sw)"
  Test-Rute '6' 'setelah mulai tanpa jaringan'
  Start-Sleep -Seconds 2
  Save-Layar '6a-mulai-tanpa-jaringan'
  Set-Jaringan $info.ip $false
  $detik = Wait-HeartbeatBaru
  Write-Hasil '6' 'Jaringan pulih: Online lagi tanpa disentuh' ($null -ne $detik) "heartbeat baru $detik detik setelah pulih"

  Stop-Semua
  Remove-Item (Join-Path $dataLokal 'WebView2') -Recurse -Force
  Set-Jaringan $info.ip $true
  Start-DariRun
  $detik = Wait-Sampai { @(Select-String -Path $log -Pattern 'Gagal memuat').Count -gt 0 } 60
  Start-Sleep -Seconds 3
  Save-Layar '6b-belum-pernah-termuat'
  $teks = Get-TeksDi 960 524
  Write-Hasil '6' 'Belum pernah termuat, tanpa jaringan: layar menampilkan "Menyambungkan ke peta..."' ($teks -like '*Menyambungkan ke peta*') "gagal memuat tercatat setelah $detik detik; di tengah layar $teks"
  Send-Chord $T.Ctrl $T.Alt $T.Shift 0x51
  $detik = Wait-Sampai { -not (Get-Shell) } 20
  Write-Hasil '7' 'Ctrl+Alt+Shift+Q juga berlaku saat layar "Menyambungkan ke peta..."' ($null -ne $detik) "$detik detik"
  Stop-Semua
  Start-DariRun
  Start-Sleep -Seconds 20
  Set-Jaringan $info.ip $false
  $detik = Wait-Sampai { $h = Get-Halaman; $h -and $h.pairing } 60
  Write-Hasil '6' 'Jaringan pulih: termuat sendiri tanpa disentuh' ($null -ne $detik) "$detik detik setelah jaringan pulih"
  Save-Layar '6c-termuat-sendiri'
  Invoke-Pairing '6'

  Start-Sleep -Seconds 10
  Stop-Semua
  Set-Jaringan $info.ip $true
  Start-DariRun
  $detik = Wait-Peta 45
  $h = Get-Halaman
  Save-Layar '6d-mulai-kedua-tanpa-jaringan'
  Write-Hasil '6' 'Baru sekali termuat lalu mulai tanpa jaringan: peta dari cache' ($null -ne $detik) "$detik detik; layar: $($h.teks)"
  Set-Jaringan $info.ip $false
  $detik = Wait-HeartbeatBaru
  Write-Hasil '6' 'Baru sekali termuat, jaringan pulih: peta tetap tampil dan Online lagi tanpa disentuh' ($null -ne $detik -and (Get-Halaman).peta) "heartbeat baru $detik detik setelah pulih"

  Send-Ketuk 500 420
  Start-Sleep -Seconds 1
  Save-Layar '7a-sebelum-keluar'
  Send-Chord $T.Ctrl $T.Alt $T.Shift 0x51
  $detik = Wait-Sampai { -not (Get-Shell) } 20
  Write-Hasil '7' 'Ctrl+Alt+Shift+Q menghentikan shell dan watchdog' ($null -ne $detik) "$detik detik"
  $muncul = Wait-Sampai { Get-Shell } 75
  Write-Hasil '7' 'Tidak menyala lagi selama 75 detik' ($null -eq $muncul)
  Save-Layar '7b-setelah-keluar'
  $catatan = Get-Content $log -Raw
  Write-Hasil '7' 'shell.log mencatat keluar oleh teknisi' ($catatan -match 'Teknisi keluar' -and $catatan -match 'watchdog berhenti')

  $hapus = Start-Process $Exe -ArgumentList '--remove-autostart' -PassThru
  Wait-Sampai { Get-Jendela } 30 | Out-Null
  Start-Sleep -Seconds 1
  Send-Chord $T.Enter
  if (-not $hapus.WaitForExit(10000)) { $hapus.Kill() }
  Write-Hasil '7' '--remove-autostart menghapus kunci Run' ($null -eq (Get-ItemProperty $kunciRun).IndoorMapInfoPoint)
}
catch {
  Write-Hasil '-' 'Uji terhenti' $false "$_ $($_.ScriptStackTrace)"
  Save-Layar 'terhenti'
}
finally {
  Set-Kabel $info.ip $false
  Set-Jaringan $info.ip $false
  Stop-Semua
  if (Test-Path $log) { Copy-Item $log (Join-Path $Bukti 'shell.log') }
  $gagal = Export-Hasil 'TC-DEV-04'
}
exit ([int]($gagal -gt 0))
