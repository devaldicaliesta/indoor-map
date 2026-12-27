<#
.SYNOPSIS
  Memasang PanduArah langsung di Windows Server 2022/2025 (WSL2 + Docker Engine, tanpa Docker Desktop).
.DESCRIPTION
  1. Memeriksa WSL2, lalu membuat distro "PanduArah" dari image Ubuntu 24.04 WSL (rootfs .tar.gz).
  2. Memasang Docker Engine dan Compose dari repo Ubuntu di distro itu (systemd aktif).
  3. Mengekstrak arsip rilis ke /opt/panduarah di distro dan menjalankan install.sh (pertanyaan
     domain dan HTTPS sama dengan Linux; variabel lingkungan otomasi ikut diteruskan).
  4. Task Scheduler: menyala saat boot, backup harian 02.30, laporan kesehatan tiap 5 menit.
  5. Penerusan port 80/443 dan aturan firewall Windows.
  Menjalankan ulang aman: langkah yang sudah selesai dilewati, .env lama dipakai lagi.
.PARAMETER WslPackage
  Berkas wsl.<versi>.x64.msi dari https://github.com/microsoft/WSL/releases, untuk server tanpa
  internet yang belum punya WSL. Tanpa ini versi terbaru diunduh dari sana.
.PARAMETER Credential
  Akun dan password untuk Task Scheduler, bagi pemasangan otomatis tanpa pertanyaan. Harus akun
  yang menjalankan skrip ini, karena distro WSL terdaftar per akun. Tanpa ini password ditanyakan.
.EXAMPLE
  .\install.ps1 -Package D:\paket\panduarah-2026.12.0.tar.gz -UbuntuImage D:\paket\ubuntu-noble-wsl-amd64-24.04lts.rootfs.tar.gz
#>
param(
  [Parameter(Mandatory)] [string] $Package,
  [string] $UbuntuImage = '',
  [string[]] $InstallArgs = @(),
  [string] $WslPackage = '',
  [pscredential] $Credential
)
. (Join-Path $PSScriptRoot 'common.ps1')
Assert-Admin

function Assert-Windows {
  $os = Get-CimInstance Win32_OperatingSystem
  Say "Host: $($os.Caption) build $($os.BuildNumber)"
  # Server 2022 = 20348, Server 2025 = 26100. WSL2 di Server 2022 butuh pembaruan KB5014678 ke atas.
  if ([int] $os.BuildNumber -lt 20348) { Fail 'Butuh Windows Server 2022 atau 2025. Untuk versi lama pakai VM Ubuntu (README Bagian 3).' }
  if (-not (Test-Path -LiteralPath $Package -PathType Leaf)) { Fail "Arsip rilis $Package tidak ditemukan." }
}

function Assert-PortFree {
  $busy = Get-NetTCPConnection -LocalPort $Ports -State Listen -ErrorAction SilentlyContinue | ForEach-Object {
    $name = (Get-Process -Id $_.OwningProcess).ProcessName
    if ($name -notin 'svchost', 'wslrelay') { "$($_.LocalPort) ($name)" }
  } | Sort-Object -Unique
  if ($busy) {
    Fail "Port sudah dipakai program lain: $($busy -join ', '). 'System' biasanya IIS: Stop-Service W3SVC; Set-Service W3SVC -StartupType Disabled"
  }
}

function Test-WslPackage {
  & cmd.exe /c 'wsl.exe --version >nul 2>&1'
  return $LASTEXITCODE -eq 0
}

function Get-WslInstaller {
  $ProgressPreference = 'SilentlyContinue'
  $releases = 'https://github.com/microsoft/WSL/releases'
  try {
    $version = (Invoke-WebRequest "$releases/latest" -UseBasicParsing).BaseResponse.ResponseUri.Segments[-1]
    $file = Join-Path $env:TEMP "wsl.$version.0.x64.msi"
    Say "Mengunduh WSL $version dari $releases"
    Invoke-WebRequest "$releases/download/$version/wsl.$version.0.x64.msi" -OutFile $file -UseBasicParsing
  } catch {
    Fail "WSL tidak bisa diunduh ($($_.Exception.Message)). Unduh wsl.<versi>.x64.msi dari $releases di mesin lain, lalu jalankan lagi dengan -WslPackage <berkas>."
  }
  return $file
}

function Install-WslPackage([string] $File) {
  if (-not (Test-Path -LiteralPath $File -PathType Leaf)) { Fail "Berkas WSL $File tidak ditemukan." }
  $signature = Get-AuthenticodeSignature -LiteralPath $File
  if ($signature.Status -ne 'Valid' -or $signature.SignerCertificate.Subject -notlike '*O=Microsoft Corporation*') {
    Fail "Tanda tangan $File bukan milik Microsoft. Unduh ulang."
  }
  Say "Memasang $(Split-Path $File -Leaf)"
  $installer = Start-Process msiexec.exe -ArgumentList '/i', "`"$File`"", '/qn', '/norestart' -Wait -PassThru
  if ($installer.ExitCode -eq 3010) { Fail 'WSL terpasang. Restart server, lalu jalankan perintah yang sama lagi.' }
  if ($installer.ExitCode -ne 0 -or -not (Test-WslPackage)) { Fail "WSL gagal dipasang (msiexec kode $($installer.ExitCode))." }
}

function Install-Wsl([string] $File) {
  $features = @('VirtualMachinePlatform')
  if (-not (Test-WslPackage)) { $features += 'Microsoft-Windows-Subsystem-Linux' }
  $missing = @($features | Where-Object { (Get-WindowsOptionalFeature -Online -FeatureName $_).State -ne 'Enabled' })
  if ($missing) {
    Say "Mengaktifkan fitur Windows: $($missing -join ', ')"
    $results = @(Enable-WindowsOptionalFeature -Online -FeatureName $missing -All -NoRestart)
    if (@($results | ForEach-Object { $_.RestartNeeded }) -contains $true) {
      Fail 'Fitur Windows untuk WSL baru diaktifkan. Restart server, lalu jalankan perintah yang sama lagi.'
    }
  }
  if (-not (Test-WslPackage)) {
    if (-not $File) { $File = Get-WslInstaller }
    Install-WslPackage $File
  }
  & wsl.exe --set-default-version 2 | Out-Null
}

function Get-TaskCredential([pscredential] $Given) {
  $current = [Security.Principal.WindowsIdentity]::GetCurrent()
  if (-not $Given) {
    return Get-Credential -UserName $current.Name `
      -Message 'Password akun Windows ini, untuk Task Scheduler (menyala saat boot dan backup tanpa ada yang masuk)'
  }
  $owner = ([Security.Principal.NTAccount] $Given.UserName).Translate([Security.Principal.SecurityIdentifier])
  if ($owner -ne $current.User) {
    Fail "-Credential milik $($Given.UserName), sedangkan skrip ini berjalan sebagai $($current.Name). Pakai akun yang sama."
  }
  return $Given
}

function New-Distro([string] $Image) {
  if (Test-Distro) { Say "Distro $Distro sudah ada."; return }
  if (-not $Image -or -not (Test-Path -LiteralPath $Image)) {
    Fail '-UbuntuImage wajib saat pertama kali: unduh ubuntu-noble-wsl-amd64-24.04lts.rootfs.tar.gz dari https://cloud-images.ubuntu.com/wsl/releases/24.04/current/ (README Bagian 4).'
  }
  Say "Membuat distro $Distro di $DistroDir"
  New-Item -ItemType Directory -Force $DistroDir | Out-Null
  & wsl.exe --import $Distro $DistroDir (Resolve-Path -LiteralPath $Image).Path --version 2
  if ($LASTEXITCODE -ne 0) {
    Fail 'Distro gagal dibuat. Bila server ini sendiri VM, aktifkan nested virtualization di host (README Bagian 4).'
  }
  # systemd agar Docker dan cron berjalan sebagai layanan; root karena distro ini hanya untuk paket.
  [void](Invoke-Linux sh -c "printf '[boot]\nsystemd=true\n[user]\ndefault=root\n[interop]\nappendWindowsPath=false\n' > /etc/wsl.conf")
  & wsl.exe --terminate $Distro | Out-Null
}

function Install-Docker {
  if ((Invoke-Linux sh -c 'command -v docker >/dev/null && docker compose version >/dev/null') -eq 0) {
    Say 'Docker Engine sudah terpasang.'
    return
  }
  Say 'Memasang Docker Engine dan Compose dari repo Ubuntu'
  $code = Invoke-Linux sh -c 'export DEBIAN_FRONTEND=noninteractive; apt-get update -q && apt-get install -y -q docker.io docker-compose-v2 openssl ca-certificates && systemctl enable --now docker'
  if ($code -ne 0) { Fail 'Docker gagal dipasang. Distro butuh akses ke mirror Ubuntu (atau proxy apt kantor).' }
}

function Expand-Package([string] $Archive) {
  $linuxArchive = ConvertTo-LinuxPath $Archive
  $checksum = "$Archive.sha256"
  if (Test-Path -LiteralPath $checksum) {
    $folder = $linuxArchive.Substring(0, $linuxArchive.LastIndexOf('/'))
    $name = $linuxArchive.Substring($linuxArchive.LastIndexOf('/') + 1)
    $code = Invoke-Linux sh -c "cd '$folder' && sha256sum -c --quiet '$name.sha256'"
    if ($code -ne 0) { Fail "Checksum $Archive tidak cocok; unduh ulang arsip rilis." }
  } else {
    Say "PERINGATAN: $checksum tidak ada; checksum arsip tidak diperiksa."
  }
  if ((Invoke-Linux test -f "$LinuxDir/.env") -eq 0) {
    Say "$LinuxDir/.env sudah ada; berkas paket tidak ditimpa. Untuk versi baru pakai upgrade.ps1."
    return
  }
  Say "Mengekstrak paket ke $LinuxDir"
  # Diekstrak di dalam Linux (ext4), bukan di NTFS, agar izin eksekusi dan kinerja Docker terjaga.
  $code = Invoke-Linux sh -c "mkdir -p $LinuxDir && tar -xzf '$linuxArchive' -C $LinuxDir --strip-components=1"
  if ($code -ne 0) { Fail "Arsip $Archive gagal diekstrak." }
}

Assert-Windows
Assert-PortFree
Install-Wsl $WslPackage
$taskCredential = Get-TaskCredential $Credential
New-Distro $UbuntuImage
Install-Docker
Expand-Package $Package
Say 'Menjalankan install.sh di distro'
Invoke-PackageScript 'install.sh' $InstallArgs
Remove-LinuxCron
Copy-WindowsScript
Register-PanduArahTask $taskCredential
Install-FirewallRule
Show-PublicNetwork
Update-PortProxy
Start-ScheduledTask -TaskPath $TaskFolder -TaskName 'Mulai'
Say 'Selesai. Lanjutkan aktivasi di Admin seperti yang ditampilkan install.sh di atas.'
