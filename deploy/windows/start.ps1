# Dijalankan Task Scheduler saat boot: menyalakan distro PanduArah (systemd lalu Docker dan
# container restart: unless-stopped), meneruskan port 80/443, lalu menjaga distro tetap hidup.
# WSL mematikan distro yang tidak punya proses wsl.exe, jadi skrip ini tidak pernah selesai.
. (Join-Path $PSScriptRoot 'common.ps1')
Assert-Distro
$keepAlive = Start-Process wsl.exe -ArgumentList '-d', $Distro, '-u', 'root', '--exec', '/bin/sleep', 'infinity' `
  -WindowStyle Hidden -PassThru
for ($i = 0; $i -lt 60; $i++) {
  if ((Invoke-Linux systemctl is-active --quiet docker) -eq 0) { break }
  Start-Sleep -Seconds 5
}
Update-PortProxy
$keepAlive.WaitForExit()
# Distro berhenti (wsl --shutdown, crash): keluar; pemicu tiap menit menjalankan skrip ini lagi.
exit 1
