<#
.SYNOPSIS
  Uji TC-INS-01 (T-521): PanduArah di VM Ubuntu Server pada Hyper-V Windows Server, di runner GitHub.
.DESCRIPTION
  Perintah PowerShell dan shell diambil langsung dari deploy/README.md Bagian 3 (mode NAT): switch,
  VM generasi 2, installer Ubuntu dari ISO resmi dengan tata letak LVM bawaan, firewall Windows,
  paket rilis di VM, akses dari PC lain, menyala otomatis, backup ke share SMB, dan backup VM.
  Host tidak bisa di-restart di runner: penggantinya VM dimatikan lalu layanan vmms dimulai ulang.
  Hasil di deploy/test/windows/out/.
#>
param(
  [Parameter(Mandatory)] [string] $Iso,
  [string] $Version = '',
  [string] $OfficeDisk = '',
  [switch] $OnlyUbuntu
)
. (Join-Path $PSScriptRoot 'bersama.ps1')

$VmName = 'PanduArah'
$VmAddress = '192.168.100.10'
$Technician = "teknisi@$VmAddress"
$Installer = "uji@$VmAddress"
$HeadingVm = '### A. Membuat VM di Hyper-V'
$HeadingUbuntu = '### B. Memasang Ubuntu di VM'
$HeadingNetwork = '### C. Jaringan VM'
$HeadingBackup = '### E. Backup'

function Invoke-Guide([string] $Text) {
  Write-Host $Text
  . ([scriptblock]::Create($Text)) | Out-Host
}

function Get-VmObject([string] $Class) {
  $system = Get-CimInstance -Namespace root\virtualization\v2 -ClassName Msvm_ComputerSystem -Filter "ElementName='$VmName'"
  return Get-CimAssociatedInstance -InputObject $system -ResultClassName $Class
}

function Send-VmText([string] $Text) {
  $keyboard = Get-VmObject 'Msvm_Keyboard'
  Invoke-CimMethod -InputObject $keyboard -MethodName TypeText -Arguments @{ asciiText = $Text } | Out-Null
  Invoke-CimMethod -InputObject $keyboard -MethodName TypeKey -Arguments @{ keyCode = [uint32] 13 } | Out-Null
}

function Save-VmScreen([string] $Name) {
  try { Save-VmImage $Name } catch { Say "Layar VM tidak tersimpan: $($_.Exception.Message)" }
}

function Save-VmImage([string] $Name) {
  Add-Type -AssemblyName System.Drawing
  $width = 1024
  $height = 768
  $service = Get-CimInstance -Namespace root\virtualization\v2 -ClassName Msvm_VirtualSystemManagementService
  $settings = Get-VmObject 'Msvm_VirtualSystemSettingData' | Where-Object { $_.VirtualSystemType -eq 'Microsoft:Hyper-V:System:Realized' }
  $image = Invoke-CimMethod -InputObject $service -MethodName GetVirtualSystemThumbnailImage -Arguments @{
    TargetSystem = $settings; WidthPixels = [uint16] $width; HeightPixels = [uint16] $height }
  if (-not $image.ImageData) { Say "Layar VM tidak terbaca ($($image.ReturnValue))"; return }
  $folder = New-Item -ItemType Directory -Force (Join-Path $Out 'gambar')
  ConvertTo-Png ([byte[]] $image.ImageData) $width $height (Join-Path $folder.FullName "$Name.png")
}

function ConvertTo-Png([byte[]] $Pixels, [int] $Width, [int] $Height, [string] $Path) {
  $size = $Width * $Height * 2
  if ($Pixels.Length -lt $size) { throw "data gambar $($Pixels.Length) byte, seharusnya $size" }
  $stream = New-Object IO.MemoryStream
  $writer = New-Object IO.BinaryWriter $stream
  $writer.Write([byte[]] (0x42, 0x4D))
  foreach ($value in ($size + 66), 0, 66, 40, $Width, $Height) { $writer.Write([int] $value) }
  foreach ($value in 1, 16) { $writer.Write([int16] $value) }
  foreach ($value in 3, $size, 2835, 2835, 0, 0, 0xF800, 0x07E0, 0x001F) { $writer.Write([int] $value) }
  $writer.Write($Pixels, $Pixels.Length - $size, $size)
  $writer.Flush()
  $bitmap = New-Object Drawing.Bitmap $stream
  $bitmap.RotateFlip([Drawing.RotateFlipType]::RotateNoneFlipY)
  $bitmap.Save($Path, [Drawing.Imaging.ImageFormat]::Png)
  $bitmap.Dispose()
}

function New-InstallerSeed([string] $Path) {
  $key = (Get-Content "$SshKey.pub").Trim()
  $password = New-SecretText
  $hash = (& 'C:\Program Files\Git\usr\bin\openssl.exe' passwd -6 $password).Trim()
  $servers = @(Get-DnsClientServerAddress -AddressFamily IPv4 | ForEach-Object { $_.ServerAddresses } | Select-Object -Unique) + '8.8.8.8'
  $network = @"
version: 2
ethernets:
  eth0:
    addresses: [$VmAddress/24]
    routes: [{to: default, via: 192.168.100.1}]
    nameservers: {addresses: [$($servers -join ', ')]}
"@
  New-SeedDisk $Path @{
    'meta-data' = "instance-id: panduarah`n"
    'network-config' = $network
    'user-data' = @"
#cloud-config
users:
  - default
  - name: uji
    sudo: ALL=(ALL) NOPASSWD:ALL
    shell: /bin/bash
    ssh_authorized_keys: ['$key']
autoinstall:
  version: 1
  storage:
    layout: {name: lvm, match: {size: largest}}
  identity: {hostname: panduarah, username: teknisi, password: '$hash'}
  ssh: {install-server: true, allow-pw: false, authorized-keys: ['$key']}
  late-commands:
    - echo 'teknisi ALL=(ALL) NOPASSWD:ALL' > /target/etc/sudoers.d/teknisi
"@
  }
}

function Install-Ubuntu {
  $watch = [Diagnostics.Stopwatch]::StartNew()
  try {
    $seconds = Wait-Until 'Installer Ubuntu menyala' 600 { Save-VmScreen 'layar-terakhir'; Test-Ssh $Installer }
  } catch {
    Get-NetNeighbor -IPAddress $VmAddress -ErrorAction SilentlyContinue | Out-Host
    Test-NetConnection $VmAddress -Port 22 | Out-Host
    Invoke-Timed 'ssh.exe' "$((Get-SshOption).Replace('LogLevel=ERROR', 'LogLevel=DEBUG1')) $Installer true" 30 | Select-Object -Last 25 | Out-Host
    throw
  }
  Say "Installer Ubuntu menyala ($seconds detik)"
  Save-VmScreen '02-installer-ubuntu'
  try {
    [void] (Wait-Until 'Partisi LVM dibuat installer' 420 {
        Send-VmText 'yes'
        Start-Sleep -Seconds 12
        [int] (@(Invoke-Ssh $Installer 'lsblk -no TYPE | grep -c lvm || true' 60) | Select-Object -Last 1) -gt 0
      })
  } catch {
    Save-VmScreen 'layar-terakhir'
    Invoke-VmScript $Installer '02-installer-macet' -AllowFailure -Script @'
date
sudo tail -n 60 /var/log/installer/subiquity-server-debug.log
ps -eo pid,ppid,etimes,args --sort=pid | grep -v '\[' | tail -n 50
systemctl list-jobs
networkctl status eth0 --no-pager
ip -4 addr; ip route; resolvectl dns
curl -sS -m 10 -o /dev/null -w '%{http_code}\n' http://archive.ubuntu.com/ubuntu/
'@ | Out-Host
    throw
  }
  Save-VmScreen '02-installer-berjalan'
  Invoke-Ssh $Installer 'cat /proc/sys/kernel/random/boot_id; lsblk' | Out-Host

  [void] (Wait-Until 'Ubuntu terpasang dan SSH teknisi tersambung' 2700 {
      if (Test-Ssh $Technician) { return $true }
      Invoke-Ssh $Installer 'tail -n 1 /var/log/installer/subiquity-server-info.log' | Out-Host
      Save-VmScreen 'layar-terakhir'
      Start-Sleep -Seconds 25
      $false
    })
  Save-VmScreen '02-ubuntu-terpasang'
  Add-Result 'OK' "Ubuntu Server terpasang dari ISO dan menyala dari disk ($([int] $watch.Elapsed.TotalMinutes) menit)"
}

function Get-BootId { return @(Invoke-Ssh $Technician 'cat /proc/sys/kernel/random/boot_id') | Select-Object -Last 1 }

Write-Environment @("ISO: $(Split-Path $Iso -Leaf)", "Paket: $Version")
New-SshKey

Invoke-Step 'A. Hyper-V, switch NAT, dan VM' {
  Get-NetTCPConnection -LocalPort 80, 443 -State Listen -ErrorAction SilentlyContinue | Out-Host
  Stop-Service W3SVC; Set-Service W3SVC -StartupType Disabled
  $feature = Install-WindowsFeature -Name Hyper-V -IncludeManagementTools
  $feature | Out-Host
  Assert-That ($feature.Success -and $feature.RestartNeeded -eq 'No') 'Fitur Hyper-V aktif'
  Invoke-Guide (Get-GuideBlock $HeadingNetwork 'New-NetNat')
  Get-NetNat | Out-Host
  Get-NetNatStaticMapping | Out-Host
  Assert-That (@(Get-NetNatStaticMapping -NatName PanduArahNAT).Count -eq 2) 'Switch NAT dan penerusan port 80/443 dibuat sesuai panduan'
  $guide = Get-GuideBlock $HeadingVm 'New-VM -Name'
  $guide = Edit-Guide $guide 'PanduArah-LAN' 'PanduArah-NAT'
  $guide = Edit-Guide $guide 'D:\iso\ubuntu-24.04-live-server-amd64.iso' $Iso
  $guide = Edit-Guide $guide 'vmconnect localhost $vm' ''
  $seed = Join-Path $Work 'seed.vhdx'
  New-InstallerSeed $seed
  $guide = Edit-Guide $guide 'Start-VM $vm' "Add-VMHardDiskDrive -VMName `$vm -Path '$seed'`nStart-VM `$vm"
  Invoke-Guide $guide
  $machine = Get-VM $VmName
  $firmware = Get-VMFirmware $VmName
  $summary = $machine | Select-Object Name, State, Generation, ProcessorCount, MemoryStartup, DynamicMemoryEnabled, AutomaticStartAction, AutomaticStartDelay, AutomaticStopAction, CheckpointType
  $summary | Format-List | Out-String | Tee-Object -FilePath (Join-Path $Out '01-get-vm.txt') | Out-Host
  Assert-That ($machine.State -eq 'Running' -and $machine.Generation -eq 2 -and $machine.ProcessorCount -eq 4 -and
    $machine.MemoryStartup -eq 8GB -and -not $machine.DynamicMemoryEnabled -and
    $machine.AutomaticStartAction -eq 'Start' -and $machine.AutomaticStopAction -eq 'ShutDown' -and
    $firmware.SecureBoot -eq 'On' -and $firmware.SecureBootTemplate -eq 'MicrosoftUEFICertificateAuthority' -and
    (Get-VHD (Get-VMHardDiskDrive $VmName | Select-Object -First 1).Path).Size -eq 80GB) 'VM generasi 2 berjalan: 4 vCPU, 8 GB tetap, disk 80 GB, Secure Boot, autostart'
}

Invoke-Step 'B. Ubuntu di VM' {
  Install-Ubuntu
  (Get-VMFirmware $VmName).BootOrder | Format-Table BootType, FirmwarePath, Device | Out-String | Tee-Object -FilePath (Join-Path $Out '02-urutan-boot.txt') | Out-Host
  Invoke-VmScript $Technician '02-sebelum-lvextend' "cat /etc/os-release | grep PRETTY_NAME`nip -4 addr show eth0`nlsblk`nsudo vgs`ndf -h /" | Out-Host
  $guide = Get-GuideBlock $HeadingUbuntu 'lvextend'
  Invoke-VmScript $Technician '02-ubuntu' $guide | Select-Object -Last 30 | Out-Host
  $size = [int] (@(Invoke-Ssh $Technician "df --output=size -BG / | tail -1 | tr -dc 0-9") | Select-Object -Last 1)
  Assert-That ($size -ge 70) "lvextend: root $size GB dari disk 80 GB"
  Invoke-VmScript $Technician '02-jam' "for i in `$(seq 24); do timedatectl show -p NTPSynchronized --value | grep -qx yes && break; sleep 5; done`ntimedatectl`ntimedatectl show -p NTPSynchronized --value | grep -qx yes" | Out-Host
  Add-Result 'OK' 'Jam VM tersinkron NTP'
}

if ($OnlyUbuntu) { Get-Content -LiteralPath $Results -Encoding UTF8 | Out-Host; return }

Start-OfficePc $OfficeDisk
Add-HostName

Invoke-Step 'Bagian 2. Instalasi PanduArah di VM' {
  $archive = "panduarah-$Version.tar.gz"
  Invoke-VmScript $Technician '03-docker' 'curl -fsSL https://get.docker.com | sudo sh' | Select-Object -Last 5 | Out-Host
  Copy-Ssh @("$Paket\$archive", "$Paket\$archive.sha256") "${Technician}:/home/teknisi/"
  $text = Invoke-VmScript $Technician '03-install' @"
cd /home/teknisi && sha256sum -c $archive.sha256
sudo mkdir -p /opt/panduarah
sudo tar -xzf $archive -C /opt/panduarah --strip-components=1 && rm $archive
sudo ADMIN_DOMAIN=admin.panduarah.test VISITOR_DOMAIN=peta.panduarah.test API_DOMAIN=api.panduarah.test TLS_MODE=internal LICENSE_VENDOR_URL= /opt/panduarah/install.sh
"@
  $text | Select-Object -Last 25 | Out-Host
  Assert-That ("$text" -match [regex]::Escape("Instalasi versi $Version selesai")) "install.sh selesai di VM: versi $Version"
}

Invoke-Step 'C. Akses dari jaringan' {
  Wait-OfficePc
  Set-NetConnectionProfile -InterfaceAlias 'vEthernet (LAN-Kantor)' -NetworkCategory Private
  Add-Result 'CATATAN' "Tanpa aturan firewall, akses dari PC kantor lewat NAT terbuka: $(Test-OfficeAccess)"
  Invoke-Guide (Get-GuideBlock $HeadingNetwork 'New-NetFirewallRule')
  Wait-OfficeAccess 'Setelah aturan firewall, lewat IP host'
  Invoke-VmScript $Technician '04-sertifikat' 'sudo docker cp indoor-map-web-1:/data/caddy/pki/authorities/local/root.crt /tmp/root.crt && sudo chmod 644 /tmp/root.crt' | Out-Host
  Copy-Ssh @("${Technician}:/tmp/root.crt") 'D:\uji\root.crt'
  Copy-Ssh @('D:\uji\root.crt') "staf@${OfficePc}:/tmp/"
  Wait-OfficeAccess 'Dengan sertifikat root terpasang, tanpa mengabaikan galat TLS' 60 @('--cacert', '/tmp/root.crt')
}

Invoke-Step 'Aktivasi, Visitor, dan Admin' {
  Import-Certificate -FilePath 'D:\uji\root.crt' -CertStoreLocation 'Cert:\LocalMachine\Root' | Out-Null
  $hosts = Join-Path $env:SystemRoot 'System32\drivers\etc\hosts'
  (Get-Content $hosts) -replace [regex]::Escape($HostAddress), $VmAddress | Set-Content $hosts -Encoding ASCII
  $env:UJI_ADMIN_PASSWORD = New-SecretText
  $anon = @(Invoke-Ssh $Technician "sudo sed -n 's/^ANON_KEY=//p' /opt/panduarah/.env") | Select-Object -Last 1
  Import-DemoVenue 'D:\uji\root.crt' $anon
  Invoke-Browser @('visitor', '05-visitor')
  Add-Result 'OK' 'Lisensi diaktifkan, Super Admin pertama dibuat, venue demo terbit, dan peta Visitor tampil di Edge'
}

Invoke-Step 'D. Menyala otomatis' {
  $before = Get-BootId
  Stop-VM $VmName
  Assert-That ((Get-VM $VmName).State -eq 'Off') 'VM dimatikan rapi dari host (layanan integrasi)'
  Restart-Service vmms
  Start-Sleep -Seconds 5
  try {
    $seconds = Wait-Until 'VM menyala sendiri' 240 { (Get-VM $VmName).State -eq 'Running' }
    Add-Result 'OK' "Setelah vmms dimulai ulang VM menyala sendiri dalam $seconds detik (AutomaticStartDelay 60)"
  } catch {
    Add-Result 'CATATAN' 'Restart layanan vmms tidak memicu autostart; VM dinyalakan dengan Start-VM'
    Start-VM $VmName
  }
  Wait-OfficeAccess 'Setelah VM menyala lagi' 420
  Assert-That ($before -ne (Get-BootId)) 'VM benar-benar boot ulang'
  Invoke-VmScript $Technician '06-setelah-boot' @'
systemctl is-enabled docker
uname -r
systemctl --no-pager --plain list-units 'hv-*' --all
systemctl is-active hv-kvp-daemon hv-vss-daemon
cd /opt/panduarah && sudo docker compose --env-file .env ps --format '{{.Service}} {{.Status}}'
'@ | Out-Host
  Add-Result 'OK' 'Layanan Hyper-V di Ubuntu (hv-kvp-daemon, hv-vss-daemon) aktif'
  Get-VMIntegrationService $VmName | Format-Table Name, Enabled, PrimaryStatusDescription | Out-Host
  Assert-That (@((Get-VMNetworkAdapter -VMName $VmName).IPAddresses) -contains $VmAddress) 'Hyper-V membaca alamat IP VM lewat linux-cloud-tools'
  Set-VM $VmName -CheckpointType ProductionOnly
  Checkpoint-VM $VmName -SnapshotName 'uji-production'
  Get-VMSnapshot $VmName | Remove-VMSnapshot
  Set-VM $VmName -CheckpointType Production
  Add-Result 'OK' 'Checkpoint Production berhasil (tanpa jatuh ke Standard)'
}

Invoke-Step 'E1. Backup aplikasi ke share Windows' {
  $password = New-SecretText
  New-LocalUser -Name 'panduarah-backup' -Password (ConvertTo-Secure $password) | Out-Null
  $folder = New-Item -ItemType Directory -Force 'D:\share-kantor\panduarah'
  Invoke-Native 'icacls.exe' @('D:\share-kantor', '/grant', 'panduarah-backup:(OI)(CI)M') | Out-Null
  New-SmbShare -Name 'backup' -Path 'D:\share-kantor' -FullAccess "$env:COMPUTERNAME\panduarah-backup" | Out-Null
  New-NetFirewallRule -DisplayName 'Uji SMB dari VM' -Direction Inbound -Protocol TCP -LocalPort 445 -RemoteAddress $VmAddress -Action Allow | Out-Null
  $guide = Get-GuideBlock $HeadingBackup 'cifs-utils'
  $fstab = ([regex]::Match($guide, '(?m)^# (//\S+ .*)$').Groups[1].Value).Replace('//nas-kantor/', '//192.168.100.1/')
  $copy = [regex]::Match($guide, '(?m)^# 0 4 \* \* \* (rsync .*)$').Groups[1].Value
  if (-not $fstab -or -not $copy) { throw 'Baris fstab atau rsync panduan tidak ditemukan.' }
  Invoke-VmScript $Technician '07-backup' @"
sudo /opt/panduarah/backup.sh
printf 'username=panduarah-backup\npassword=$password\n' | sudo tee /root/.smb-panduarah >/dev/null
sudo chmod 600 /root/.smb-panduarah
echo '$fstab' | sudo tee -a /etc/fstab
$guide
sudo $copy
"@ | Select-Object -Last 15 | Out-Host
  $latest = Get-ChildItem $folder.FullName -Directory -Filter '20*' | Sort-Object Name | Select-Object -Last 1
  Get-ChildItem $folder.FullName -Recurse -File | ForEach-Object { "$($_.FullName.Substring($folder.FullName.Length)) $($_.Length)" } |
    Tee-Object -FilePath (Join-Path $Out '07-isi-share.txt') | Out-Host
  $missing = 'complete', 'version', 'env', 'storage.tar.gz', 'db\base.tar.gz' | Where-Object { -not (Test-Path (Join-Path $latest.FullName $_)) }
  Assert-That (-not $missing) "Backup $($latest.Name) lengkap di share Windows"
}

Invoke-Step 'E2. Backup VM' {
  $guide = Get-GuideBlock $HeadingBackup 'cifs-utils'
  $export = 'D:\VM-Export'
  Export-VM -Name $VmName -Path $export
  $config = Get-ChildItem "$export\$VmName\Virtual Machines" -Filter '*.vmcx'
  Get-ChildItem $export -Recurse -File | ForEach-Object { "$($_.FullName) $([int] ($_.Length / 1MB)) MB" } |
    Tee-Object -FilePath (Join-Path $Out '08-export.txt') | Out-Host
  Assert-That ($null -ne $config) 'Export-VM selesai saat VM menyala'
  Stop-VM $VmName
  $restored = Import-VM -Path $config.FullName -Copy -GenerateNewId -VirtualMachinePath 'D:\Pulih' -VhdDestinationPath 'D:\Pulih'
  Start-VM $restored
  Wait-OfficeAccess 'VM hasil Import-VM dari ekspor' 420
  Stop-VM $restored
  $restored | Remove-VM -Force
  Start-VM $VmName
  Wait-OfficeAccess 'VM asli dinyalakan lagi' 420
}

Invoke-Step 'E3. Windows Server Backup' {
  Install-WindowsFeature Windows-Server-Backup | Out-Host
  $target = New-VHD -Path 'D:\tujuan-backup.vhdx' -SizeBytes 150GB -Dynamic | Mount-VHD -Passthru
  $target | Initialize-Disk -PartitionStyle GPT -PassThru | New-Partition -UseMaximumSize -DriveLetter 'R' |
    Format-Volume -FileSystem NTFS -Confirm:$false | Out-Null
  $text = Invoke-Native 'wbadmin.exe' @('start', 'backup', '-backupTarget:R:', "-hyperv:$VmName", '-quiet')
  $code = $LASTEXITCODE
  $text | Tee-Object -FilePath (Join-Path $Out '08-wbadmin.log') | Select-Object -Last 25 | Out-Host
  Assert-That ($code -eq 0) 'wbadmin start backup -hyperv:PanduArah selesai'
}

Say 'Uji Hyper-V lulus.'
Get-Content -LiteralPath $Results -Encoding UTF8 | Out-Host
