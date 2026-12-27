<#
.SYNOPSIS
  Uji TC-INS-05 (T-523): PanduArah langsung di Windows Server lewat WSL2, di runner GitHub.
.DESCRIPTION
  Memasang paket rilis sungguhan dengan perintah README Bagian 4 sebagai akun layanan khusus, lalu
  memeriksa Task Scheduler, penerusan port dan firewall dari PC lain, WSL yang mati, backup ke share
  SMB, pemulihan, pembaruan, rollback, dan laporan kesehatan. Host tidak bisa di-restart di runner:
  penggantinya "wsl --shutdown" lalu tugas Mulai. Hasil di deploy/test/windows/out/.
#>
param(
  [Parameter(Mandatory)] [string] $VersionA,
  [Parameter(Mandatory)] [string] $VersionB,
  [Parameter(Mandatory)] [string] $OfficeDisk,
  [string] $WslPackage = '',
  [switch] $RemoveWsl
)
. (Join-Path $PSScriptRoot 'bersama.ps1')

$ServiceUser = 'panduarah-svc'
$Scripts = 'C:\ProgramData\PanduArah\windows'
$WslFile = $WslPackage
$TaskPath = '\PanduArah\'
$Share = "\\$env:COMPUTERNAME\backup-kantor\panduarah"
$ShareFolder = 'D:\share-kantor\panduarah'

function Invoke-AsService([string] $Name, [string] $Script, [int] $Minutes = 20, [switch] $AllowFailure) {
  $file = Join-Path $Work "$Name.ps1"
  $log = Join-Path $Out "$Name.log"
  $done = Join-Path $Work "$Name.rc"
  $batch = Join-Path $Work "$Name.cmd"
  Remove-Item -LiteralPath $done -ErrorAction SilentlyContinue
  Set-Content -LiteralPath $file -Encoding UTF8 -Value ($Script + "`nexit `$LASTEXITCODE")
  Set-Content -LiteralPath $batch -Encoding ASCII -Value @(
    '@echo off',
    "powershell.exe -NoProfile -ExecutionPolicy Bypass -File `"$file`" > `"$log`" 2>&1 < NUL",
    "(echo %ERRORLEVEL%)> `"$done`"")
  $elevate = "Start-Process cmd.exe -Verb RunAs -WindowStyle Hidden -Wait -ArgumentList '/c', '$batch'"
  Start-Process powershell.exe -Credential $script:ServiceCredential -WorkingDirectory $Work `
    -ArgumentList '-NoProfile', '-Command', $elevate
  try {
    [void] (Wait-Until $Name ($Minutes * 60) { (Test-Path $done) -and (Get-Content $done) })
  } finally {
    if (Test-Path $log) { $text = @(Get-Content -LiteralPath $log -Encoding UTF8) } else { $text = @() }
    $text | Select-Object -Last 60 | Out-Host
  }
  $script:ServiceExit = [int] (Get-Content $done | Select-Object -First 1)
  if ($ServiceExit -ne 0 -and -not $AllowFailure) { throw "$Name keluar dengan kode $ServiceExit (lihat $Name.log)" }
  return $text
}

function Invoke-Distro([string] $Name, [string] $Script) {
  $file = Join-Path $Work "$Name.sh"
  [IO.File]::WriteAllText($file, "set -euo pipefail`n. ./lib.sh`nload_env`n" + $Script.Replace("`r", '') + "`n")
  return Invoke-AsService $Name "& wsl.exe -d PanduArah -u root --cd /opt/panduarah --exec bash /mnt/d/uji/$Name.sh" -Minutes 5
}

function Get-Marked([string[]] $Text, [string] $Key) {
  $line = @($Text | Where-Object { $_ -like "$Key=*" }) | Select-Object -First 1
  if (-not $line) { throw "$Key tidak ada di keluaran." }
  return $line.Substring($Key.Length + 1).Trim()
}

function Get-TaskState([string] $Name) { return (Get-ScheduledTask -TaskPath $TaskPath -TaskName $Name).State }

function Set-ServicePassword([string] $Password) {
  $secure = ConvertTo-Secure $Password
  if (Get-LocalUser -Name $ServiceUser -ErrorAction SilentlyContinue) {
    Set-LocalUser -Name $ServiceUser -Password $secure
  } else {
    New-LocalUser -Name $ServiceUser -Password $secure -PasswordNeverExpires | Out-Null
    Add-LocalGroupMember -Group 'Administrators' -Member $ServiceUser
  }
  $script:ServiceCredential = New-Object pscredential "$env:COMPUTERNAME\$ServiceUser", $secure
}

function Invoke-Installer([string] $Name, [string] $Password, [switch] $AllowFailure) {
  $secret = Join-Path $Work 'sandi.txt'
  Set-Content -LiteralPath $secret -Encoding ASCII -Value $Password
  Invoke-Native 'icacls.exe' @($secret, '/inheritance:r', '/grant:r', "${ServiceUser}:F") | Out-Null
  $guide = Get-GuideBlock '### Instalasi' 'install.ps1'
  $guide = (Edit-Guide $guide '<versi>' $VersionA).TrimEnd() + " -Credential `$akun"
  if ($WslFile) { $guide += " -WslPackage '$WslFile'" }
  $text = Invoke-AsService $Name -Minutes 30 -AllowFailure:$AllowFailure -Script @"
`$sandi = New-Object Security.SecureString
(Get-Content '$secret').ToCharArray() | ForEach-Object { `$sandi.AppendChar(`$_) }
Remove-Item '$secret'
`$akun = New-Object pscredential "`$env:USERDOMAIN\`$env:USERNAME", `$sandi
`$env:ADMIN_DOMAIN = 'admin.panduarah.test'
`$env:VISITOR_DOMAIN = 'peta.panduarah.test'
`$env:API_DOMAIN = 'api.panduarah.test'
`$env:TLS_MODE = 'internal'
$guide
"@
  return $text
}

function Remove-InstalledWsl {
  $product = Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*' |
    Where-Object { $_.PSObject.Properties['DisplayName'] -and $_.DisplayName -eq 'Windows Subsystem for Linux' }
  foreach ($item in $product) {
    Start-Process msiexec.exe -Wait -ArgumentList '/x', $item.PSChildName, '/qn', '/norestart'
  }
  Get-AppxPackage -AllUsers '*WindowsSubsystemForLinux*' | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue
  & cmd.exe /c 'wsl.exe --version >nul 2>&1'
  Assert-That ($LASTEXITCODE -ne 0) 'Persiapan: WSL bawaan image runner dilepas, server seperti belum punya WSL'
}

function Test-Healthy([string] $Version) {
  $text = Invoke-Distro 'periksa-versi' @'
echo "versi=$APP_VERSION"
echo "rilis=$(release_version)"
echo "cron=$(ls /etc/cron.d | grep -c '^indoor-map' || true)"
echo "berhenti=$(dc ps --all --format '{{.Service}} {{.State}}' | grep -vc ' running$' || true)"
'@
  Assert-That ((Get-Marked $text 'versi') -eq $Version -and (Get-Marked $text 'rilis') -eq $Version) "Versi terpasang $Version"
  Assert-That ((Get-Marked $text 'cron') -eq '0') 'Tidak ada jadwal cron PanduArah di distro'
  Assert-That ((Get-Marked $text 'berhenti') -eq '0') 'Semua layanan berjalan'
}

function Get-LocationCount([string] $Name) {
  return Get-Marked (Invoke-Distro 'periksa-lokasi' "echo jumlah=`$(psql_db -c `"select count(*) from public.locations where name = '$Name'`")") 'jumlah'
}

function Get-LatestBackup {
  return Get-ChildItem -LiteralPath $ShareFolder -Directory -Filter '20*' | Sort-Object Name | Select-Object -Last 1
}

Write-Environment @("Paket: $VersionA lalu $VersionB")
$password = New-SecretText
$env:UJI_ADMIN_PASSWORD = New-SecretText
Set-ServicePassword $password
Invoke-Native 'icacls.exe' @($Work, '/grant', "${ServiceUser}:(OI)(CI)F") | Out-Null
Invoke-Native 'icacls.exe' @($Out, '/grant', "${ServiceUser}:(OI)(CI)F") | Out-Null
Start-OfficePc $OfficeDisk
Add-HostName

if ($RemoveWsl) { Remove-InstalledWsl }

Invoke-Step 'Persiapan' {
  $folder = New-Item -ItemType Directory -Force 'D:\share-kantor'
  New-SmbShare -Name 'backup-kantor' -Path $folder.FullName -FullAccess "$env:COMPUTERNAME\$ServiceUser" | Out-Null
}

Invoke-Step '1. Instalasi' {
  $text = Invoke-Installer '01a-install-port-dipakai' $password -AllowFailure
  Assert-That ($ServiceExit -ne 0 -and "$text" -match 'Port sudah dipakai program lain: 80 \(System\)') 'install.ps1 menolak saat IIS memakai port 80, sebelum mengubah apa pun'
  Stop-Service W3SVC; Set-Service W3SVC -StartupType Disabled
  $text = Invoke-Installer '01-install' $password
  $source = if ($WslFile) { 'berkas MSI yang sudah diunduh (-WslPackage)' } else { 'unduhan rilis Microsoft' }
  Assert-That ("$text" -match 'Memasang wsl\..*msi' -and ("$text" -match 'Mengunduh WSL') -eq (-not $WslFile)) "WSL dipasang install.ps1 dari $source, tanpa restart"
  Assert-That ("$text" -match [regex]::Escape("Instalasi versi $VersionA selesai") -and "$text" -match 'Health check lulus') "install.ps1 selesai: versi $VersionA, health check lulus"
  $wsl = Invoke-AsService '01-wsl' "`$env:WSL_UTF8 = '1'; wsl.exe --version; wsl.exe -l -v; wsl.exe -d PanduArah -u root --exec docker version; wsl.exe -d PanduArah -u root --exec df -h /"
  $wsl | Add-Content -LiteralPath (Join-Path $Out 'lingkungan.txt') -Encoding UTF8
  $tasks = @(Get-ScheduledTask -TaskPath $TaskPath)
  $tasks | ForEach-Object { "$($_.TaskName) | $($_.State) | $($_.Principal.UserId) | $($_.Principal.LogonType) | $($_.Principal.RunLevel)" } |
    Tee-Object -FilePath (Join-Path $Out '01-tugas.txt') | Out-Host
  Assert-That ((($tasks.TaskName | Sort-Object) -join ',') -eq 'Backup harian,Laporan kesehatan,Mulai') 'Tiga tugas terdaftar di Task Scheduler \PanduArah\'
  [void] (Wait-Until 'Tugas Mulai Running' 60 { (Get-TaskState 'Mulai') -eq 'Running' })
  Add-Result 'OK' 'Tugas Mulai berstatus Running tanpa ada yang masuk sebagai akun layanan'
  Invoke-Native 'netsh.exe' @('interface', 'portproxy', 'show', 'v4tov4') | Tee-Object -FilePath (Join-Path $Out '01-portproxy.txt') | Out-Host
  Test-Healthy $VersionA
}

Invoke-Step '2. Akses dari jaringan' {
  Wait-OfficePc
  Assert-That (-not (Test-OfficeAccess)) 'Firewall Windows menutup port 80/443 selama jaringan berprofil Public'
  Set-NetConnectionProfile -InterfaceAlias 'vEthernet (LAN-Kantor)' -NetworkCategory Private
  Wait-OfficeAccess 'Setelah instalasi, jaringan berprofil Private'
  $keys = Invoke-AsService '02-kunci' @'
& wsl.exe -d PanduArah -u root --exec docker cp indoor-map-web-1:/data/caddy/pki/authorities/local/root.crt /mnt/d/uji/root.crt | Out-Null
& wsl.exe -d PanduArah -u root --exec grep '^ANON_KEY=' /opt/panduarah/.env | Set-Content D:\uji\anon.txt
'@
  Import-Certificate -FilePath 'D:\uji\root.crt' -CertStoreLocation 'Cert:\LocalMachine\Root' | Out-Null
  Import-DemoVenue 'D:\uji\root.crt' (Get-Marked @(Get-Content 'D:\uji\anon.txt') 'ANON_KEY')
  Add-Result 'OK' 'Lisensi diaktifkan, Super Admin pertama dibuat, dan venue demo terbit lewat browser dan API'
  Invoke-Browser @('visitor', '02-visitor')
  Add-Result 'OK' 'Peta Visitor tampil di Edge dengan sertifikat root Caddy terpasang'
}

Invoke-Step '3. WSL mati (pengganti restart server)' {
  $before = Get-Marked (Invoke-Distro '03-boot-sebelum' 'echo boot=$(cat /proc/sys/kernel/random/boot_id)') 'boot'
  Invoke-AsService '03-shutdown' 'wsl.exe --shutdown' -Minutes 3 | Out-Null
  $seconds = Wait-Until 'Layanan kembali sendiri setelah wsl --shutdown' 420 { Test-OfficeAccess }
  $after = Get-Marked (Invoke-Distro '03-boot-sesudah' 'echo boot=$(cat /proc/sys/kernel/random/boot_id)') 'boot'
  Assert-That ($before -ne $after) "wsl --shutdown: tugas Mulai menyalakan distro lagi sendiri, layanan terbuka setelah $seconds detik"
  Get-ScheduledTask -TaskPath $TaskPath | Disable-ScheduledTask | Out-Null
  Stop-ScheduledTask -TaskPath $TaskPath -TaskName 'Mulai'
  Invoke-AsService '03-shutdown-2' 'wsl.exe --shutdown' -Minutes 3 | Out-Null
  Start-Sleep -Seconds 75
  Assert-That (-not (Test-OfficeAccess)) 'Dengan ketiga tugas dinonaktifkan distro tetap mati'
  $disk = [IO.File]::Open('C:\ProgramData\PanduArah\wsl\ext4.vhdx', 'Open', 'Read', 'None')
  $disk.Close()
  Add-Result 'OK' 'ext4.vhdx tidak terkunci selama tugas dinonaktifkan, jadi bisa disalin'
  Get-ScheduledTask -TaskPath $TaskPath | Enable-ScheduledTask | Out-Null
  Start-ScheduledTask -TaskPath $TaskPath -TaskName 'Mulai'
  Wait-OfficeAccess 'Tugas Mulai dijalankan dari Task Scheduler setelah semua mati' 420
  Assert-That ((Get-TaskState 'Mulai') -eq 'Running') 'Tugas Mulai Running'
  Test-Healthy $VersionA
}

Invoke-Step '4. Backup harian dari Task Scheduler' {
  Invoke-AsService '04-copy-to' "Set-Content '$Scripts\copy-to.txt' '$Share'" | Out-Null
  Start-ScheduledTask -TaskPath $TaskPath -TaskName 'Backup harian'
  Start-Sleep -Seconds 5
  [void] (Wait-Until 'Backup harian selesai' 600 { (Get-TaskState 'Backup harian') -ne 'Running' })
  $result = (Get-ScheduledTaskInfo -TaskPath $TaskPath -TaskName 'Backup harian').LastTaskResult
  Assert-That ($result -eq 0) 'Tugas Backup harian selesai dengan hasil 0x0'
  $script:Copy = Get-LatestBackup
  Get-ChildItem -LiteralPath $Copy.FullName -Recurse -File | ForEach-Object { "$($_.FullName.Substring($Copy.Parent.FullName.Length)) $($_.Length)" } |
    Tee-Object -FilePath (Join-Path $Out '04-isi-share.txt') | Out-Host
  $files = 'complete', 'version', 'env', 'storage.tar.gz', 'db\base.tar.gz' | Where-Object { -not (Test-Path (Join-Path $Copy.FullName $_)) }
  Assert-That (-not $files) "Backup $($Copy.Name) lengkap di share SMB"
  $hash = (Invoke-Distro '04-hash' "echo hash=`$(sha256sum '$('/opt/panduarah/backups/' + $Copy.Name)/db/base.tar.gz' | cut -d' ' -f1)")
  Assert-That ((Get-FileHash (Join-Path $Copy.FullName 'db\base.tar.gz')).Hash -eq (Get-Marked $hash 'hash')) 'Salinan database di share sama dengan aslinya (SHA-256)'
  Invoke-Browser @('kesehatan', '04-kesehatan-setelah-backup', 'dengan-backup')
}

Invoke-Step '5. Ubah data lalu pulihkan dari share' {
  $pick = Invoke-Distro '05-pilih' "echo nama=`$(psql_db -c `"select l.name from public.locations l join public.venues v on v.id = l.venue_id where v.name = 'RS Demo Harapan' group by l.name having count(*) = 1 order by l.name limit 1`")"
  $name = Get-Marked $pick 'nama'
  $changed = 'Nama Diubah Setelah Backup'
  Invoke-Browser @('ubah-lokasi', $name, $changed)
  Invoke-Browser @('lokasi', '05-lokasi-diubah', $changed)
  Assert-That ((Get-LocationCount $changed) -eq '1' -and (Get-LocationCount $name) -eq '0') "Lokasi '$name' diubah menjadi '$changed'"
  Invoke-Distro '05-hapus-lokal' "rm -rf '/opt/panduarah/backups/$($Copy.Name)'" | Out-Null
  Invoke-AsService '05-restore' "& '$Scripts\restore.ps1' '$Share\$($Copy.Name)' -Yes" | Out-Null
  Assert-That ((Get-LocationCount $changed) -eq '0' -and (Get-LocationCount $name) -eq '1') "restore.ps1 dari share: lokasi kembali menjadi '$name'"
  Wait-OfficeAccess 'Setelah restore.ps1'
  Invoke-Browser @('lokasi', '05-lokasi-dipulihkan', $name)
  $mode = Get-Marked (Invoke-Distro '05-izin' "echo izin=`$(find '/opt/panduarah/backups/$($Copy.Name)' -perm /077 | wc -l)") 'izin'
  Assert-That ($mode -eq '0') 'Salinan backup dari share hanya bisa dibaca root di distro'
}

Invoke-Step '6. Pembaruan' {
  Invoke-AsService '06-tandai' "Add-Content '$Scripts\backup.ps1' '# salinan lama'" | Out-Null
  $text = Invoke-AsService '06-upgrade' "& '$Scripts\upgrade.ps1' '$Paket\panduarah-$VersionB.tar.gz'" -Minutes 30
  Assert-That ("$text" -match "$([regex]::Escape($VersionA)) . $([regex]::Escape($VersionB)) selesai") "upgrade.ps1: $VersionA ke $VersionB selesai"
  Assert-That (-not (Select-String -LiteralPath "$Scripts\backup.ps1" -Pattern 'salinan lama' -Quiet)) 'Skrip di C:\ProgramData\PanduArah\windows diganti dari paket baru'
  Assert-That ((Get-Content "$Scripts\copy-to.txt") -eq $Share) 'copy-to.txt tetap ada setelah pembaruan'
  Test-Healthy $VersionB
  Wait-OfficeAccess 'Setelah upgrade.ps1'
}

Invoke-Step '7. Rollback' {
  $text = Invoke-AsService '07-rollback' "& '$Scripts\rollback.ps1' -Yes" -Minutes 30
  Assert-That ("$text" -match "Rollback $([regex]::Escape($VersionB)) . $([regex]::Escape($VersionA)) selesai") "rollback.ps1: $VersionB ke $VersionA selesai"
  Test-Healthy $VersionA
  Wait-OfficeAccess 'Setelah rollback.ps1'
  Invoke-Browser @('visitor', '07-visitor-setelah-rollback')
}

Invoke-Step '8. Laporan kesehatan tiap 5 menit' {
  $reports = New-Object Collections.Generic.List[string]
  $watch = [Diagnostics.Stopwatch]::StartNew()
  while ($reports.Count -lt 4 -and $watch.Elapsed.TotalMinutes -lt 18) {
    $at = Get-Marked (Invoke-Distro '08-laporan' "echo waktu=`$(psql_db -c `"select to_char(reported_at at time zone 'UTC', 'YYYY-MM-DD HH24:MI:SS') || ' ' || app_version from app.server_health`")") 'waktu'
    if (-not $reports.Contains($at)) { $reports.Add($at); Say "Laporan: $at" }
    Start-Sleep -Seconds 45
  }
  $reports | Set-Content -LiteralPath (Join-Path $Out '08-laporan.txt') -Encoding UTF8
  Assert-That ($reports.Count -ge 4) 'Tiga laporan baru tercatat di database, tiap 5 menit, dari Task Scheduler'
  $result = (Get-ScheduledTaskInfo -TaskPath $TaskPath -TaskName 'Laporan kesehatan').LastTaskResult
  Assert-That ($result -in 0, 267009) 'Tugas Laporan kesehatan berhasil'
  Test-Healthy $VersionA
  Invoke-Browser @('kesehatan', '08-kesehatan')
}

Invoke-Step 'Password akun layanan diganti' {
  $password = New-SecretText
  Set-ServicePassword $password
  Stop-ScheduledTask -TaskPath $TaskPath -TaskName 'Mulai'
  $text = Invoke-Installer '09-install-ulang' $password
  Assert-That ("$text" -match 'berkas paket tidak ditimpa' -and "$text" -match 'Selesai. Lanjutkan aktivasi') 'install.ps1 dijalankan ulang setelah password akun layanan berganti'
  [void] (Wait-Until 'Tugas Mulai Running' 90 { (Get-TaskState 'Mulai') -eq 'Running' })
  Wait-OfficeAccess 'Setelah install.ps1 dijalankan ulang'
}

Say 'Uji Windows Server lulus.'
Get-Content -LiteralPath $Results -Encoding UTF8 | Out-Host
