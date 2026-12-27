<#
.SYNOPSIS
  Memperbarui PanduArah dari arsip rilis vendor (upgrade.sh di distro WSL).
.DESCRIPTION
  Sama dengan upgrade.sh: muat image, backup, pasang versi baru, migrasi, health check; bila
  gagal, versi lama dan backup tadi dipulihkan otomatis. Skrip Windows ikut diperbarui dari paket.
.EXAMPLE
  .\upgrade.ps1 D:\paket\panduarah-2027.01.0.tar.gz
#>
param(
  [Parameter(Mandatory)] [string] $Package,
  [switch] $DbaBackupOk
)
. (Join-Path $PSScriptRoot 'common.ps1')
Assert-Admin
Assert-Distro
$arguments = @(ConvertTo-LinuxPath $Package)
if ($DbaBackupOk) { $arguments += '--dba-backup-ok' }
& wsl.exe -d $Distro -u root --cd $LinuxDir --exec ./upgrade.sh @arguments
$code = $LASTEXITCODE
# Berhasil atau dikembalikan otomatis, upgrade.sh memasang ulang cron Linux.
Remove-LinuxCron
if ($code -ne 0) { Fail "upgrade.sh berhenti dengan kode $code." }
Copy-WindowsScript
Say 'Skrip Windows diperbarui dari paket baru.'
