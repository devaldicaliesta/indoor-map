# Laporan Kesehatan sistem tiap 5 menit (Task Scheduler), padanan cron health-report.sh di Linux.
. (Join-Path $PSScriptRoot 'common.ps1')
Assert-Distro
Invoke-PackageScript 'health-report.sh'
