<#
.SYNOPSIS
  Membatalkan pembaruan terakhir (rollback.sh di distro WSL). Data sejak pembaruan hilang.
#>
param([switch] $Yes)
. (Join-Path $PSScriptRoot 'common.ps1')
Assert-Admin
Assert-Distro
$arguments = @()
if ($Yes) { $arguments += '--yes' }
Invoke-PackageScript 'rollback.sh' $arguments
Remove-LinuxCron
Copy-WindowsScript
