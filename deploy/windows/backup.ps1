<#
.SYNOPSIS
  Backup PanduArah (backup.sh di distro WSL), lalu salinan ke folder Windows atau share.
.DESCRIPTION
  Backup tetap disimpan di /opt/panduarah/backups (retensi 14 hari, dipakai restore.ps1).
  Dengan -CopyTo (atau berkas copy-to.txt di folder skrip, diisi sekali oleh TI), folder backup
  terbaru disalin ke luar distro dan salinan lebih tua dari -KeepDays dihapus. Salinan berisi .env
  (rahasia): tujuan hanya boleh dibaca TI.
.EXAMPLE
  .\backup.ps1 -CopyTo \\nas-kantor\backup\panduarah
#>
param(
  [string] $CopyTo = '',
  [int] $KeepDays = 14
)
. (Join-Path $PSScriptRoot 'common.ps1')
Assert-Distro
$configured = Join-Path $PSScriptRoot 'copy-to.txt'
if (-not $CopyTo -and (Test-Path $configured)) { $CopyTo = (Get-Content $configured -TotalCount 1).Trim() }

$output = & wsl.exe -d $Distro -u root --cd $LinuxDir --exec ./backup.sh
if ($LASTEXITCODE -ne 0) { Fail "backup.sh berhenti dengan kode $LASTEXITCODE." }
$target = (@($output) | Select-Object -Last 1).Trim()
Say "Backup: $target"
if (-not $CopyTo) { exit 0 }

$source = "\\wsl.localhost\$Distro$($target.Replace('/', '\'))"
$name = Split-Path $source -Leaf
New-Item -ItemType Directory -Force $CopyTo | Out-Null
Copy-Item -LiteralPath $source -Destination (Join-Path $CopyTo $name) -Recurse -Force
Get-ChildItem -LiteralPath $CopyTo -Directory -Filter '20*' |
  Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-$KeepDays) } |
  Remove-Item -Recurse -Force
Say "Disalin ke $(Join-Path $CopyTo $name)"
