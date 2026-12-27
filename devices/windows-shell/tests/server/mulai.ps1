# Menyiapkan server Info Point di WSL2 pada runner Windows Server 2025: distro Ubuntu 24.04 baru,
# siapkan.sh di dalamnya, alamat *.panduarah.test ke IP WSL di berkas hosts, dan CA Caddy dipercaya
# Windows (seperti CA internal di server klien).
# Pakai: pwsh tests/server/mulai.ps1 -Paket <folder repo.tar.gz + visitor.tar.gz> -Hasil <folder>
param(
  [Parameter(Mandatory)] [string] $Paket,
  [Parameter(Mandatory)] [string] $Hasil
)
$ErrorActionPreference = 'Stop'
$env:WSL_UTF8 = '1'
$distro = 'UjiInfoPoint'
$Paket = (Resolve-Path $Paket).Path
$Hasil = (New-Item -ItemType Directory -Force $Hasil).FullName
$rootfs = Join-Path $env:RUNNER_TEMP 'ubuntu.tar.gz'

function Invoke-Wsl {
  & wsl.exe -d $distro -u root --exec @args
  if ($LASTEXITCODE) { throw "Gagal di WSL (kode $LASTEXITCODE): $($args -join ' ')" }
}
function ConvertTo-WslPath([string] $path) {
  '/mnt/' + $path.Substring(0, 1).ToLowerInvariant() + $path.Substring(2).Replace('\', '/')
}

Set-Content (Join-Path $env:USERPROFILE '.wslconfig') "[wsl2]`nmemory=9GB`nnetworkingMode=nat`nvmIdleTimeout=-1"
New-Item -ItemType Directory -Force "D:\wsl\$distro" | Out-Null
curl.exe -fsSLo $rootfs https://cloud-images.ubuntu.com/wsl/releases/24.04/current/ubuntu-noble-wsl-amd64-24.04lts.rootfs.tar.gz
if ($LASTEXITCODE) { throw 'Unduhan Ubuntu gagal' }
wsl.exe --import $distro "D:\wsl\$distro" $rootfs --version 2
if ($LASTEXITCODE) { throw 'wsl --import gagal' }
Invoke-Wsl sh -c "printf '[boot]\nsystemd=true\n[user]\ndefault=root\n[interop]\nappendWindowsPath=false\n' > /etc/wsl.conf"
wsl.exe --terminate $distro
Start-Process wsl.exe -ArgumentList '-d', $distro, '-u', 'root', '--exec', 'sleep', 'infinity' -WindowStyle Hidden

Invoke-Wsl install -D -m 755 "$(ConvertTo-WslPath $PSScriptRoot)/kelola.sh" /srv/uji/kelola.sh
Invoke-Wsl bash "$(ConvertTo-WslPath $PSScriptRoot)/siapkan.sh" (ConvertTo-WslPath $Paket) (ConvertTo-WslPath $Hasil)

$server = Get-Content (Join-Path $Hasil 'server.json') -Raw | ConvertFrom-Json
Import-Certificate -FilePath (Join-Path $Hasil 'root.crt') -CertStoreLocation Cert:\LocalMachine\Root | Out-Null
Add-Content (Join-Path $env:SystemRoot 'System32\drivers\etc\hosts') "`r`n$($server.ip) $($server.visitor) $($server.api)"
$reply = Invoke-WebRequest "https://$($server.visitor)/" -TimeoutSec 20
Write-Host "Info Point uji siap: $($server.url) ($($server.ip), HTTP $($reply.StatusCode))"
