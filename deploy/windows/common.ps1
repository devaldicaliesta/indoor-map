# Fungsi bersama skrip Windows Server. Di-dot-source, bukan dijalankan.
# PanduArah berjalan di distro WSL2 khusus ("PanduArah") berisi Ubuntu + Docker Engine; skrip
# Linux paket (install.sh, backup.sh, ...) dijalankan apa adanya di sana, dan skrip ini hanya
# menangani sisi Windows: WSL, Task Scheduler, firewall, dan penerusan port.
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
# Tanpa ini wsl.exe mencetak UTF-16 sehingga keluarannya tidak bisa dibandingkan sebagai teks.
$env:WSL_UTF8 = '1'
# Variabel otomasi install.sh/upgrade.sh (README Bagian 2) yang diisi di PowerShell ikut ke Linux.
$env:WSLENV = (@('ADMIN_DOMAIN', 'VISITOR_DOMAIN', 'API_DOMAIN', 'TLS_MODE', 'ACME_EMAIL',
    'LICENSE_VENDOR_URL', 'DATABASE_MODE', 'DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_ADMIN_USER',
    'DB_ADMIN_PASSWORD', 'DB_SSLMODE', 'RETENTION_DAYS') + @($env:WSLENV -split ':' | Where-Object { $_ })) -join ':'

$Distro = 'PanduArah'
$LinuxDir = '/opt/panduarah'
$WindowsHome = Join-Path $env:ProgramData 'PanduArah'
$ScriptsDir = Join-Path $WindowsHome 'windows'
$DistroDir = Join-Path $WindowsHome 'wsl'
$TaskFolder = '\PanduArah\'
$Ports = 80, 443

function Say([string] $Message) { Write-Host "==> $Message" }

function Fail([string] $Message) {
  Write-Host "GAGAL: $Message" -ForegroundColor Red
  exit 1
}

function Assert-Admin {
  $identity = [Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()
  if (-not $identity.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    Fail 'Jalankan PowerShell sebagai Administrator.'
  }
}

function Test-Distro {
  $names = & wsl.exe --list --quiet 2>$null
  return $LASTEXITCODE -eq 0 -and (@($names) -contains $Distro)
}

function Assert-Distro {
  if (-not (Test-Distro)) { Fail "Distro WSL $Distro belum ada. Jalankan install.ps1 lebih dulu." }
}

# Perintah Linux sebagai root di distro PanduArah; keluaran diteruskan apa adanya.
function Invoke-Linux {
  & wsl.exe -d $Distro -u root --exec @args | Out-Host
  return $LASTEXITCODE
}

# Skrip paket Linux dari folder instalasi. Terminal ikut diteruskan, jadi pertanyaan
# install.sh/restore.sh tetap bisa dijawab; Fail bila skrip gagal.
function Invoke-PackageScript([string] $Name, [string[]] $Arguments = @()) {
  & wsl.exe -d $Distro -u root --cd $LinuxDir --exec "./$Name" @Arguments
  if ($LASTEXITCODE -ne 0) { Fail "$Name berhenti dengan kode $LASTEXITCODE." }
}

function ConvertTo-LinuxPath([string] $WindowsPath) {
  $full = (Resolve-Path -LiteralPath $WindowsPath).ProviderPath
  if ($full.StartsWith('\\')) { Fail "WSL tidak bisa membuka share $full. Salin dulu ke disk server ini." }
  $linux = & wsl.exe -d $Distro -u root --exec wslpath -a -u $full
  if ($LASTEXITCODE -ne 0 -or -not $linux) { Fail "Path $full tidak bisa dibuka dari WSL. Salin dulu ke disk server ini." }
  return ($linux | Select-Object -First 1).Trim()
}

# install.sh dan health-report.sh --pasang-jadwal memasang cron di Linux; di Windows jadwalnya
# dipegang Task Scheduler (bisa dilihat TI), jadi cron dihapus agar backup tidak berjalan dua kali.
function Remove-LinuxCron {
  [void](Invoke-Linux rm -f /etc/cron.d/indoor-map-backup /etc/cron.d/indoor-map-health)
}

function Get-DistroAddress {
  $text = & wsl.exe -d $Distro -u root --exec hostname -I
  $address = "$text".Trim().Split(' ', [StringSplitOptions]::RemoveEmptyEntries) |
    Where-Object { $_ -match '^\d+\.\d+\.\d+\.\d+$' } | Select-Object -First 1
  if (-not $address) { Fail "Alamat IP distro $Distro tidak terbaca." }
  return $address
}

# WSL2 memakai NAT dan alamat distro berganti setiap boot; port 80/443 host diteruskan ulang ke
# alamat terbaru. Mode jaringan mirrored tidak tersedia di Windows Server.
function Update-PortProxy {
  $address = Get-DistroAddress
  foreach ($port in $Ports) {
    & netsh.exe interface portproxy delete v4tov4 listenport=$port listenaddress=0.0.0.0 2>$null | Out-Null
    & netsh.exe interface portproxy add v4tov4 listenport=$port listenaddress=0.0.0.0 connectport=$port connectaddress=$address | Out-Null
    if ($LASTEXITCODE -ne 0) { Fail "Penerusan port $port ke $address gagal." }
  }
  Say "Port $($Ports -join ', ') diteruskan ke $Distro ($address)."
}

function Install-FirewallRule {
  if (Get-NetFirewallRule -DisplayName 'PanduArah HTTP/HTTPS' -ErrorAction SilentlyContinue) { return }
  New-NetFirewallRule -DisplayName 'PanduArah HTTP/HTTPS' -Direction Inbound -Protocol TCP `
    -LocalPort $Ports -Action Allow -Profile Domain, Private | Out-Null
}

function Show-PublicNetwork {
  foreach ($network in Get-NetConnectionProfile | Where-Object { $_.NetworkCategory -eq 'Public' }) {
    $name = $network.InterfaceAlias
    Say "PERINGATAN: jaringan '$name' berprofil Public, jadi port $($Ports -join ', ') tertutup dari sana. Bila itu jaringan kantor: Set-NetConnectionProfile -InterfaceAlias '$name' -NetworkCategory Private"
  }
}

# Salinan skrip ini di ProgramData dipakai Task Scheduler; diperbarui dari paket di WSL setiap
# instalasi dan pembaruan agar selalu sama dengan versi yang berjalan.
function Copy-WindowsScript {
  $source = "\\wsl.localhost\$Distro$($LinuxDir.Replace('/', '\'))\windows"
  if (-not (Test-Path $source)) {
    # Paket sebelum dukungan Windows Server (rollback ke versi lama): salinan yang ada tetap dipakai.
    Say "PERINGATAN: paket di distro tidak membawa skrip Windows; $ScriptsDir tidak diubah."
    return
  }
  New-Item -ItemType Directory -Force $ScriptsDir | Out-Null
  Copy-Item -Path (Join-Path $source '*') -Destination $ScriptsDir -Recurse -Force
}

function Register-PanduArahTask([pscredential] $Credential) {
  $powershell = (Get-Command powershell.exe).Source
  $action = {
    param([string] $Script, [string] $Extra = '')
    New-ScheduledTaskAction -Execute $powershell `
      -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$(Join-Path $ScriptsDir $Script)`" $Extra"
  }
  $settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew
  $user = $Credential.UserName
  $password = $Credential.GetNetworkCredential().Password
  # Distro WSL terdaftar per akun Windows, jadi semua tugas berjalan sebagai akun yang memasangnya,
  # juga saat tidak ada yang masuk.
  $everyMinute = New-ScheduledTaskTrigger -Once -At (Get-Date).Date -RepetitionInterval (New-TimeSpan -Minutes 1)
  $tasks = @(
    @{ Name = 'Mulai'; Action = & $action 'start.ps1'; Trigger = @((New-ScheduledTaskTrigger -AtStartup), $everyMinute);
       Settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
         -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew },
    @{ Name = 'Backup harian'; Action = & $action 'backup.ps1'; Trigger = New-ScheduledTaskTrigger -Daily -At '02:30'; Settings = $settings },
    @{ Name = 'Laporan kesehatan'; Action = & $action 'health-report.ps1';
       Trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).Date -RepetitionInterval (New-TimeSpan -Minutes 5);
       Settings = $settings }
  )
  foreach ($task in $tasks) {
    Register-ScheduledTask -TaskPath $TaskFolder -TaskName $task.Name -Action $task.Action `
      -Trigger $task.Trigger -Settings $task.Settings -User $user -Password $password `
      -RunLevel Highest -Force | Out-Null
  }
  Say "Task Scheduler ${TaskFolder}: Mulai (saat boot, diperiksa tiap menit), Backup harian 02.30, Laporan kesehatan tiap 5 menit."
}
