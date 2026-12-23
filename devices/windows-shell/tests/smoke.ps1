# Uji asap di Windows sungguhan (CI windows-latest atau mesin teknisi): shell membuka Info Point,
# watchdog menyalakannya lagi setelah proses dibunuh, dan watchdog kedua tidak ikut berjalan.
# Pakai: pwsh tests/smoke.ps1 -Exe out/InfoPointShell.exe [-Screenshot bukti.png]
param(
  [Parameter(Mandatory)] [string] $Exe,
  [string] $Screenshot = ''
)
$ErrorActionPreference = 'Stop'
$Exe = (Resolve-Path $Exe).Path
$port = 8765
$site = Join-Path ([IO.Path]::GetTempPath()) "infopoint-smoke-$PID"
New-Item -ItemType Directory -Force (Join-Path $site 'ip/SMOKE') | Out-Null
Set-Content (Join-Path $site 'ip/SMOKE/index.html') '<!doctype html><title>Info Point</title><body style="margin:0;display:grid;place-items:center;height:100vh;font:48px sans-serif">Info Point SMOKE</body>'
$serverLog = Join-Path $site 'server.log'
$server = Start-Process python -ArgumentList '-m', 'http.server', $port, '--bind', '127.0.0.1', '--directory', $site -PassThru -RedirectStandardError $serverLog -WindowStyle Hidden

$configDir = Join-Path $env:ProgramData 'IndoorMap/InfoPointShell'
New-Item -ItemType Directory -Force $configDir | Out-Null
Set-Content (Join-Path $configDir 'config.json') "{ `"url`": `"http://127.0.0.1:$port/ip/SMOKE/`" }"

function Get-ShellProcess { @(Get-Process InfoPointShell -ErrorAction SilentlyContinue) }
function Wait-For([scriptblock] $condition, [string] $what, [int] $seconds = 60) {
  $deadline = (Get-Date).AddSeconds($seconds)
  while ((Get-Date) -lt $deadline) {
    if (& $condition) { return }
    Start-Sleep -Milliseconds 500
  }
  throw "Waktu habis menunggu: $what"
}
function Get-Child { Get-ShellProcess | Where-Object { $_.MainWindowHandle -ne [IntPtr]::Zero } | Select-Object -First 1 }
function Get-LoadCount { @(Select-String -Path $serverLog -Pattern 'GET /ip/SMOKE/' -ErrorAction SilentlyContinue).Count }

$failed = $false
$watchdog = $null
$started = Get-Date
try {
  $watchdog = Start-Process $Exe -ArgumentList '--watchdog' -PassThru
  Wait-For { Get-Child } 'jendela shell muncul'
  Wait-For { (Get-LoadCount) -ge 1 } 'halaman Info Point dimuat'
  $first = Get-Child
  Write-Host "OK  shell berjalan (PID $($first.Id)) dan memuat halaman"

  if ($Screenshot) {
    Start-Sleep -Seconds 3
    Add-Type -AssemblyName System.Windows.Forms, System.Drawing
    $bounds = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
    $bitmap = New-Object System.Drawing.Bitmap $bounds.Width, $bounds.Height
    [System.Drawing.Graphics]::FromImage($bitmap).CopyFromScreen($bounds.Location, [System.Drawing.Point]::Empty, $bounds.Size)
    $bitmap.Save($Screenshot)
    Write-Host "OK  tangkapan layar $Screenshot ($($bounds.Width)x$($bounds.Height))"
  }

  $second = Start-Process $Exe -ArgumentList '--watchdog' -PassThru
  if (-not $second.WaitForExit(10000)) { throw 'Watchdog kedua tidak berhenti sendiri' }
  Write-Host 'OK  watchdog kedua berhenti (satu instance)'

  $loadsBefore = Get-LoadCount
  Stop-Process -Id $first.Id -Force
  Wait-For { $c = Get-Child; $c -and $c.Id -ne $first.Id } 'shell dinyalakan ulang setelah crash' 30
  Wait-For { (Get-LoadCount) -gt $loadsBefore } 'halaman dimuat ulang setelah crash' 30
  Write-Host "OK  setelah proses dibunuh, watchdog menyalakan shell baru (PID $((Get-Child).Id))"
  if ($watchdog.HasExited) { throw 'Watchdog ikut berhenti' }
}
catch {
  $failed = $true
  Write-Host "GAGAL  $_"
  Get-ShellProcess | Format-Table Id, SessionId, MainWindowHandle, Responding, StartTime -AutoSize | Out-String | Write-Host
  if ($watchdog -and $watchdog.HasExited) { Write-Host "Watchdog keluar dengan kode $($watchdog.ExitCode)" }
  Get-WinEvent -FilterHashtable @{ LogName = 'Application'; Level = 1, 2; StartTime = $started } -ErrorAction SilentlyContinue |
    Select-Object -First 5 | ForEach-Object { Write-Host "[$($_.ProviderName)] $($_.Message)" }
  $log = Join-Path $env:LOCALAPPDATA 'IndoorMap/InfoPointShell/shell.log'
  if (Test-Path $log) { Get-Content $log | Write-Host } else { Write-Host "shell.log tidak ada: $log" }
}
finally {
  Get-ShellProcess | Stop-Process -Force -ErrorAction SilentlyContinue
  Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue
}
if ($failed) { exit 1 }
