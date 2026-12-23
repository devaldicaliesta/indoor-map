<#
.SYNOPSIS
  Memulihkan PanduArah dari backup: nama folder di /opt/panduarah/backups, "latest", atau folder
  salinan di Windows/share (dari backup.ps1 -CopyTo). Semua data saat ini diganti.
.EXAMPLE
  .\restore.ps1 latest
  .\restore.ps1 \\nas-kantor\backup\panduarah\20261223-023000
#>
param(
  [Parameter(Mandatory)] [string] $Backup,
  [switch] $Yes
)
. (Join-Path $PSScriptRoot 'common.ps1')
Assert-Admin
Assert-Distro
if ($Backup -ne 'latest' -and (Test-Path -LiteralPath $Backup -PathType Container)) {
  # restore.sh hanya menerima backup di folder backups/ instalasi; salinan dari luar dimasukkan dulu.
  $name = Split-Path (Resolve-Path -LiteralPath $Backup).Path -Leaf
  $from = ConvertTo-LinuxPath $Backup
  Say "Menyalin $Backup ke $LinuxDir/backups/$name"
  $code = Invoke-Linux sh -c "mkdir -p $LinuxDir/backups && rm -rf '$LinuxDir/backups/$name' && cp -a '$from' '$LinuxDir/backups/$name'"
  if ($code -ne 0) { Fail 'Backup gagal disalin ke distro.' }
  $Backup = "$LinuxDir/backups/$name"
} elseif ($Backup -ne 'latest' -and -not $Backup.StartsWith('/')) {
  $Backup = "$LinuxDir/backups/$Backup"
}
$arguments = @($Backup)
if ($Yes) { $arguments += '--yes' }
Invoke-PackageScript 'restore.sh' $arguments
