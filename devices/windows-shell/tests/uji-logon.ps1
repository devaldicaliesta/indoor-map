# Uji langkah 1 TC-DEV-04: akun Windows biasa (bukan administrator) memasang auto-start, keluar, lalu
# masuk lagi; Windows sendiri yang menjalankan kunci Run. Masuk dilakukan lewat Remote Desktop ke
# mesin yang sama karena runner tidak bisa dinyalakan ulang. MEMBUAT akun lokal: hanya untuk mesin uji.
# Pakai: pwsh tests/uji-logon.ps1 -Exe out/InfoPointShell.exe -Server server/server.json -Bukti bukti
param(
  [Parameter(Mandatory)] [string] $Exe,
  [Parameter(Mandatory)] [string] $Server,
  [string] $Bukti = 'bukti-logon'
)
$ErrorActionPreference = 'Stop'
Import-Module (Join-Path $PSScriptRoot 'uji/Bantu.psm1') -Force
$info = Get-Content $Server -Raw | ConvertFrom-Json
$akun = 'kios'
$tujuan = 'C:\Program Files\IndoorMap\InfoPointShell'
$program = "$tujuan\InfoPointShell.exe"

function Get-SesiAkun {
  $proses = Get-CimInstance Win32_Process -Filter "Name='explorer.exe'" |
    Where-Object { (Invoke-CimMethod -InputObject $_ -MethodName GetOwner).User -eq $akun } | Select-Object -First 1
  if ($proses) { $proses.SessionId }
}
function Close-SesiAkun {
  logoff.exe (Get-SesiAkun)
  Wait-Sampai { -not (Get-SesiAkun) } 60 | Out-Null
  Get-Process mstsc -ErrorAction SilentlyContinue | Stop-Process -Force
  Start-Sleep -Seconds 3
}
function Connect-Akun { Start-Process mstsc.exe -ArgumentList '/v:127.0.0.2', '/w:1600', '/h:900' }

Initialize-Uji $Bukti | Out-Null
Stop-Semua
try {
  $kata = [Guid]::NewGuid().ToString('N') + 'aA1!'
  if ($env:GITHUB_ACTIONS) { Write-Host "::add-mask::$kata" }
  $aman = [securestring]::new()
  $kata.ToCharArray() | ForEach-Object { $aman.AppendChar($_) }
  New-LocalUser $akun -Password $aman -PasswordNeverExpires | Out-Null
  Add-LocalGroupMember 'Users' $akun -ErrorAction SilentlyContinue
  Add-LocalGroupMember 'Remote Desktop Users' $akun
  $admin = @(Get-LocalGroupMember Administrators | Where-Object Name -Like "*\$akun").Count
  Write-Hasil '1' 'Akun kios adalah pengguna biasa' ($admin -eq 0)
  New-Item -Path HKLM:\SOFTWARE\Policies\Microsoft\Windows\OOBE -Force | Out-Null
  Set-ItemProperty -Path HKLM:\SOFTWARE\Policies\Microsoft\Windows\OOBE -Name DisablePrivacyExperience -Value 1
  New-Item -ItemType Directory -Force $tujuan, (Join-Path $env:ProgramData 'IndoorMap/InfoPointShell') | Out-Null
  Copy-Item (Join-Path (Split-Path (Resolve-Path $Exe).Path) '*') $tujuan
  @{ url = $info.url } | ConvertTo-Json | Set-Content (Join-Path $env:ProgramData 'IndoorMap/InfoPointShell/config.json')
  New-Item -Path 'HKCU:\Software\Microsoft\Terminal Server Client' -Force | Out-Null
  Set-ItemProperty -Path 'HKCU:\Software\Microsoft\Terminal Server Client' -Name AuthenticationLevelOverride -Value 0
  cmdkey.exe '/generic:TERMSRV/127.0.0.2' "/user:$env:COMPUTERNAME\$akun" "/pass:$kata" | Out-Null

  Connect-Akun
  $detik = Wait-Sampai { Get-SesiAkun } 120
  Write-Hasil '1' 'Akun kios masuk pertama kali' ($null -ne $detik) "desktop siap $detik detik"
  Start-Sleep -Seconds 8
  $aksi = New-ScheduledTaskAction -Execute $program -Argument '--install-autostart'
  $pelaku = New-ScheduledTaskPrincipal -UserId "$env:COMPUTERNAME\$akun" -LogonType Interactive
  Register-ScheduledTask -TaskName 'Uji pasang autostart' -Action $aksi -Principal $pelaku | Out-Null
  Start-ScheduledTask -TaskName 'Uji pasang autostart'
  $sid = (Get-LocalUser $akun).SID.Value
  $kunci = "Registry::HKEY_USERS\$sid\Software\Microsoft\Windows\CurrentVersion\Run"
  $detik = Wait-Sampai { (Get-ItemProperty $kunci -ErrorAction SilentlyContinue).IndoorMapInfoPoint } 90
  Start-Sleep -Seconds 3
  Save-Layar '1d-autostart-akun-kios'
  $perintah = (Get-ItemProperty $kunci -ErrorAction SilentlyContinue).IndoorMapInfoPoint
  Write-Hasil '1' '--install-autostart oleh akun kios menulis kunci Run akun itu' ($perintah -eq "`"$program`" --watchdog") "$perintah; $detik detik setelah dijalankan"
  if (-not $perintah) {
    Write-Catatan '1' 'Keadaan tugas' "hasil tugas $((Get-ScheduledTaskInfo 'Uji pasang autostart').LastTaskResult); proses: $((Get-CimInstance Win32_Process -Filter "Name='InfoPointShell.exe'").CommandLine)"
    Get-WinEvent -FilterHashtable @{ LogName = 'Application'; Level = 1, 2; StartTime = (Get-Date).AddMinutes(-5) } -ErrorAction SilentlyContinue |
      Select-Object -First 5 | ForEach-Object { Write-Host $_.Message }
  }
  Stop-Semua

  Close-SesiAkun

  Connect-Akun
  $detik = Wait-Sampai { Get-SesiAkun } 120
  $layar = Wait-Sampai { $h = Get-Halaman; $h -and $h.pairing } 120
  Start-Sleep -Seconds 3
  Save-Layar '1e-setelah-masuk'
  $proses = @(Get-CimInstance Win32_Process -Filter "Name='InfoPointShell.exe'")
  $penjaga = $proses | Where-Object CommandLine -Like '*--watchdog*' | Select-Object -First 1
  $induk = $penjaga ? (Get-Process -Id $penjaga.ParentProcessId -ErrorAction SilentlyContinue).ProcessName : ''
  $pemilik = $penjaga ? (Invoke-CimMethod -InputObject $penjaga -MethodName GetOwner).User : ''
  Write-Hasil '1' 'Setelah masuk, Windows menjalankan watchdog dari kunci Run' ($induk -eq 'explorer' -and $pemilik -eq $akun) "induk $induk, pemilik $pemilik, sesi $($penjaga.SessionId)"
  Write-Hasil '1' 'Tanpa disentuh, layar langsung ke Info Point' ($null -ne $layar) "$layar detik setelah desktop akun kios mulai"

  $kode = Invoke-Admin kode
  Invoke-Halaman @"
(async () => {
  const tekan = (teks) => [...document.querySelectorAll('fieldset button')].find((b) => b.innerText.trim() === teks).click();
  for (const huruf of '$kode') { tekan(huruf); await new Promise((r) => setTimeout(r, 50)); }
  tekan('Pasangkan');
})()
"@ | Out-Null
  $detik = Wait-Sampai { $h = Get-Halaman; $h -and $h.peta } 60
  Write-Hasil '2' 'Pairing di sesi akun kios' ($null -ne $detik) 'tombol keyboard layar ditekan lewat skrip'
  Close-SesiAkun
  Connect-Akun
  $detik = Wait-Sampai { $h = Get-Halaman; $h -and $h.peta } 150
  Start-Sleep -Seconds 3
  Save-Layar '2d-masuk-lagi-setelah-pairing'
  Write-Hasil '2' 'Keluar dan masuk lagi segera setelah pairing: langsung ke peta' ($null -ne $detik) "$detik detik sejak menyambung"
}
catch {
  Write-Hasil '1' 'Uji masuk terhenti' $false "$_ $($_.ScriptStackTrace)"
  Save-Layar 'terhenti'
}
finally {
  $log = "C:\Users\$akun\AppData\Local\IndoorMap\InfoPointShell\shell.log"
  if (Test-Path $log) { Copy-Item $log (Join-Path $Bukti 'shell-akun-kios.log') }
  Get-Process mstsc -ErrorAction SilentlyContinue | Stop-Process -Force
  Stop-Semua
  $sesi = Get-SesiAkun
  if ($sesi) { logoff.exe $sesi }
  $gagal = Export-Hasil 'TC-DEV-04 langkah 1: masuk akun kios'
}
exit ([int]($gagal -gt 0))
