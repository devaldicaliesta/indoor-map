$Copy = 'PanduArah-pulih'

function Show-Machine([string] $Label, [string] $Name) {
  Say $Label
  Get-VM $Name | Format-List Name, State, Status, Uptime, Heartbeat | Out-Host
  Get-VMNetworkAdapter -VMName $Name | Format-List SwitchName, Connected, MacAddress, DynamicMacAddressEnabled, Status, IPAddresses | Out-Host
  (Get-VMFirmware $Name).BootOrder | Format-Table BootType, FirmwarePath | Out-Host
  Get-NetNeighbor -IPAddress $VmAddress -ErrorAction SilentlyContinue | Out-Host
}

function Test-Import([string] $Label, [string] $Export) {
  $config = Get-ChildItem "$Export\$VmName\Virtual Machines" -Filter '*.vmcx'
  Get-ChildItem $Export -Recurse -File | ForEach-Object { "$($_.Name) $([int] ($_.Length / 1MB)) MB" } | Out-Host
  $machine = Import-VM -Path $config.FullName -Copy -GenerateNewId -VirtualMachinePath "D:\Pulih\$Label" -VhdDestinationPath "D:\Pulih\$Label"
  Rename-VM -VM $machine -NewName $Copy
  Show-Machine "$Label setelah impor" $Copy
  Start-VM $Copy
  foreach ($round in 'pertama', 'boot-dingin') {
    if ($round -eq 'boot-dingin') { Stop-VM $Copy -TurnOff -Force; Start-VM $Copy }
    try {
      $seconds = Wait-Until "SSH $Label $round" 150 { Test-Ssh $Technician }
      Add-Result 'OK' "$Label ${round}: SSH $seconds detik"
    } catch { Add-Result 'GAGAL' "$Label ${round}: $($_.Exception.Message)" }
    Show-Machine "$Label $round" $Copy
    Save-VmScreen "$Label-$round" $Copy
  }
  Stop-VM $Copy -TurnOff -Force
  Remove-VM $Copy -Force
  Remove-Item "D:\Pulih\$Label", $Export -Recurse -Force
}

Stop-VM $VmName
Start-VM $VmName
[void] (Wait-Until 'SSH setelah boot' 240 { Test-Ssh $Technician })
Show-Machine 'VM asli' $VmName

Export-VM -Name $VmName -Path 'D:\Ekspor-A'
Export-VM -Name $VmName -Path 'D:\Ekspor-B' -CaptureLiveState CaptureDataConsistentState
Stop-VM $VmName
try { Test-Import 'ekspor-bawaan' 'D:\Ekspor-A' } catch { Add-Result 'GAGAL' "ekspor-bawaan: $($_.Exception.Message)" }
try { Test-Import 'ekspor-konsisten' 'D:\Ekspor-B' } catch { Add-Result 'GAGAL' "ekspor-konsisten: $($_.Exception.Message)" }
Start-VM $VmName
[void] (Wait-Until 'SSH VM asli' 240 { Test-Ssh $Technician })
Add-Result 'OK' 'VM asli menyala lagi'

Install-WindowsFeature Windows-Server-Backup | Out-Host
$target = New-VHD -Path 'D:\tujuan-backup.vhdx' -SizeBytes 150GB -Dynamic | Mount-VHD -Passthru
$target | Initialize-Disk -PartitionStyle GPT -PassThru | New-Partition -UseMaximumSize -DriveLetter 'R' |
  Format-Volume -FileSystem NTFS -Confirm:$false | Out-Null
$text = Invoke-Native 'wbadmin.exe' @('start', 'backup', '-backupTarget:R:', "-hyperv:$VmName", '-quiet')
Add-Result 'CATATAN' "wbadmin kode $LASTEXITCODE"
$text | Out-Host
Invoke-Native 'wbadmin.exe' @('get', 'versions', '-backupTarget:R:') | Out-Host
Get-Content -LiteralPath $Results -Encoding UTF8 | Out-Host
