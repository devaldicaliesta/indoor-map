# Alat bantu uji TC-DEV-04: masukan sungguhan (SendInput dan suntikan sentuhan), layar, jaringan, dan
# pembacaan halaman lewat DevTools Protocol. Halaman hanya dibaca lewat protokol itu; semua tindakan
# pengunjung dan teknisi dikirim sebagai masukan Windows.
$ErrorActionPreference = 'Stop'
Add-Type -Path (Join-Path $PSScriptRoot 'Masukan.cs')
Add-Type -AssemblyName System.Windows.Forms, System.Drawing

$PortDevTools = 9333
$NamaAturan = 'Uji Info Point putus'
$script:Hasil = [System.Collections.Generic.List[object]]::new()
$script:Folder = '.'
$script:Sentuh = $false
$Tombol = @{
  Ctrl = 0x11; Alt = 0x12; Shift = 0x10; Win = 0x5B; Esc = 0x1B; Enter = 0x0D; Tab = 0x09; Spasi = 0x20
  Kiri = 0x25; Kanan = 0x27; F1 = 0x70; F3 = 0x72; F4 = 0x73; F5 = 0x74; F6 = 0x75; F7 = 0x76; F11 = 0x7A; F12 = 0x7B
  Plus = 0xBB; Minus = 0xBD; Mundur = 0xA6; Beranda = 0xAC; Menu = 0x5D; Home = 0x24
}

function Initialize-Uji([string] $folder) {
  $script:Folder = (New-Item -ItemType Directory -Force $folder).FullName
  $env:WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS = "--remote-debugging-port=$PortDevTools"
  Set-NetFirewallProfile -Profile Domain, Public, Private -Enabled True -DefaultOutboundAction Allow
  Write-Host "Layar 1920x1080: $([Uji.Layar]::Atur(1920, 1080))"
  Start-Sleep -Seconds 2
  try {
    [Uji.Masukan]::SiapkanSentuhan()
    $script:Sentuh = $true
  }
  catch { Write-Host "Suntikan sentuhan tidak tersedia: $($_.Exception.Message)" }
  $script:Sentuh
}

function Write-Hasil([string] $langkah, [string] $uji, [bool] $lulus, [string] $rinci = '') {
  $script:Hasil.Add([pscustomobject]@{ langkah = $langkah; uji = $uji; hasil = $lulus ? 'lulus' : 'GAGAL'; rinci = $rinci })
  Write-Host ('{0}  [{1}] {2}{3}' -f ($lulus ? 'OK   ' : 'GAGAL'), $langkah, $uji, ($rinci ? " - $rinci" : ''))
}
function Write-Catatan([string] $langkah, [string] $uji, [string] $rinci) {
  $script:Hasil.Add([pscustomobject]@{ langkah = $langkah; uji = $uji; hasil = 'catatan'; rinci = $rinci })
  Write-Host "INFO   [$langkah] $uji - $rinci"
}
function Get-Hasil { $script:Hasil }

function Wait-Sampai([scriptblock] $syarat, [int] $detik = 60) {
  $jam = [Diagnostics.Stopwatch]::StartNew()
  while ($jam.Elapsed.TotalSeconds -lt $detik) {
    if (& $syarat) { return [Math]::Round($jam.Elapsed.TotalSeconds, 1) }
    Start-Sleep -Milliseconds 200
  }
  $null
}

function Save-Layar([string] $nama) {
  $batas = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
  $gambar = [System.Drawing.Bitmap]::new($batas.Width, $batas.Height)
  $kanvas = [System.Drawing.Graphics]::FromImage($gambar)
  $kanvas.CopyFromScreen($batas.Location, [System.Drawing.Point]::Empty, $batas.Size)
  $gambar.Save((Join-Path $script:Folder "$nama.png"))
  $kanvas.Dispose()
  $gambar.Dispose()
}

function Get-HalamanDevTools {
  try {
    @((Invoke-RestMethod "http://127.0.0.1:$PortDevTools/json/list" -TimeoutSec 3) | Where-Object type -EQ 'page')
  }
  catch { @() }
}

function Invoke-Halaman([string] $js) {
  $halaman = Get-HalamanDevTools | Select-Object -First 1
  if (-not $halaman) { return $null }
  $soket = [System.Net.WebSockets.ClientWebSocket]::new()
  $batas = [Threading.CancellationTokenSource]::new(8000)
  try {
    $soket.ConnectAsync($halaman.webSocketDebuggerUrl, $batas.Token).GetAwaiter().GetResult()
    $pesan = @{ id = 1; method = 'Runtime.evaluate'; params = @{ expression = $js; returnByValue = $true; awaitPromise = $true } } |
      ConvertTo-Json -Depth 5 -Compress
    $soket.SendAsync([Text.Encoding]::UTF8.GetBytes($pesan), 'Text', $true, $batas.Token).GetAwaiter().GetResult()
    $isi = [IO.MemoryStream]::new()
    $penyangga = [byte[]]::new(65536)
    do {
      $bagian = $soket.ReceiveAsync($penyangga, $batas.Token).GetAwaiter().GetResult()
      $isi.Write($penyangga, 0, $bagian.Count)
    } until ($bagian.EndOfMessage)
    ([Text.Encoding]::UTF8.GetString($isi.ToArray()) | ConvertFrom-Json).result.result.value
  }
  catch { $null }
  finally {
    $soket.Dispose()
    $batas.Dispose()
  }
}

function Get-Halaman {
  $json = Invoke-Halaman @'
JSON.stringify((() => {
  const peta = document.querySelector('[data-testid="venue-map"]');
  const layar = document.querySelector('[data-info-point-code]');
  const uji = window.__uji ?? {};
  return {
    url: location.href, asal: Math.round(performance.timeOrigin), dpr: devicePixelRatio,
    skala: visualViewport.scale, ukuran: `${innerWidth}x${innerHeight}`, riwayat: history.length,
    cetak: uji.cetak ?? 0, mundur: uji.mundur ?? 0, menu: uji.menu ?? 0,
    tombol: (uji.tombol ?? []).at(-1) ?? '', sentuh: (uji.sentuh ?? []).slice(-3).join(' '),
    peta: peta?.dataset.ready === 'true', tanpaWebgl: !!document.querySelector('[data-testid="map-unavailable"]'),
    pairing: !!document.querySelector('#pairing-code'), kode: layar?.dataset.infoPointCode ?? '',
    versi: layar?.dataset.version ?? '', daring: navigator.onLine,
    sw: !!navigator.serviceWorker?.controller, teks: (document.body?.innerText ?? '').replace(/\s+/g, ' ').slice(0, 160),
  };
})())
'@
  if ($json) { $json | ConvertFrom-Json }
}

function Add-Penanda {
  Invoke-Halaman @'
(() => {
  if (window.__uji) return;
  const uji = (window.__uji = { cetak: 0, mundur: 0, menu: 0, tombol: [], sentuh: [] });
  addEventListener('beforeprint', () => uji.cetak++);
  addEventListener('popstate', () => uji.mundur++);
  addEventListener('contextmenu', () => uji.menu++, true);
  addEventListener('keydown', (e) => uji.tombol.push([e.ctrlKey && 'Ctrl', e.altKey && 'Alt', e.shiftKey && 'Shift', e.code].filter(Boolean).join('+')), true);
  addEventListener('pointerdown', (e) => uji.sentuh.push(`${e.pointerType}@${Math.round(e.clientX)},${Math.round(e.clientY)}`), true);
  history.pushState(history.state, '', location.href);
})()
'@ | Out-Null
}

function Get-Shell { @(Get-Process InfoPointShell -ErrorAction SilentlyContinue) }
function Get-Jendela { Get-Shell | Where-Object { $_.MainWindowHandle -ne [IntPtr]::Zero } | Select-Object -First 1 }
function Get-ProsesWebView([string] $jenis) {
  @(Get-CimInstance Win32_Process -Filter "Name='msedgewebview2.exe'" | Where-Object {
      $cocok = [regex]::Match($_.CommandLine, '--type=([a-z-]+)')
      $jenis ? ($cocok.Success -and $cocok.Groups[1].Value -eq $jenis) : -not $cocok.Success
    })
}
function Stop-Semua {
  Get-Shell | Sort-Object { $_.MainWindowHandle -ne [IntPtr]::Zero } | Stop-Process -Force -ErrorAction SilentlyContinue
  Get-Process msedgewebview2 -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
  Wait-Sampai { -not (Get-Shell) -and -not (Get-Process msedgewebview2 -ErrorAction SilentlyContinue) } 15 | Out-Null
}

function Send-Ketuk([int] $x, [int] $y) {
  if ($script:Sentuh) { [Uji.Masukan]::Ketuk($x, $y) } else { [Uji.Masukan]::Klik($x, $y, 'kiri') }
}
function Get-Letak([string] $pemilih, [string] $teks = '') {
  $json = Invoke-Halaman @"
(() => {
  const teks = $($teks | ConvertTo-Json);
  const isi = (e) => (e.getAttribute('aria-label') ?? e.innerText).trim();
  const e = [...document.querySelectorAll($($pemilih | ConvertTo-Json))].find((e) => (!teks || isi(e) === teks) && e.getClientRects().length);
  if (!e) return null;
  e.scrollIntoView({ block: 'nearest' });
  const r = e.getBoundingClientRect();
  return JSON.stringify({ x: Math.round((r.x + r.width / 2) * devicePixelRatio), y: Math.round((r.y + r.height / 2) * devicePixelRatio) });
})()
"@
  if ($json) { $json | ConvertFrom-Json }
}
function Send-KetukElemen([string] $pemilih, [string] $teks = '', [int] $detik = 15) {
  $script:letak = $null
  if ($null -eq (Wait-Sampai { $script:letak = Get-Letak $pemilih $teks; $script:letak } $detik)) {
    throw "Elemen tidak tampil: $pemilih '$teks'"
  }
  Start-Sleep -Milliseconds 150
  $script:letak = Get-Letak $pemilih $teks
  Send-Ketuk $script:letak.x $script:letak.y
  Start-Sleep -Milliseconds 150
}
function Send-KeyboardLayar([string] $teks) {
  foreach ($huruf in $teks.ToCharArray()) { Send-KetukElemen 'fieldset button' ($huruf -eq ' ' ? 'Spasi' : "$huruf") }
}

function Set-Jaringan([string] $ip, [bool] $putus) {
  Remove-NetFirewallRule -DisplayName $NamaAturan -ErrorAction SilentlyContinue
  if ($putus) {
    New-NetFirewallRule -DisplayName $NamaAturan -Direction Outbound -RemoteAddress $ip -Action Block | Out-Null
  }
}

Export-ModuleMember -Function * -Variable Tombol
