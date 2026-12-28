# Fungsi bersama uji Windows Server (uji-wsl.ps1) dan Hyper-V (uji-hyperv.ps1). Di-dot-source.
# Runner berperan sebagai server klien; "PC kantor" adalah VM Hyper-V kecil di switch terpisah,
# sehingga akses dari jaringan melewati penerusan port dan firewall Windows seperti di kantor.
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$Repo = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path
$Out = Join-Path $PSScriptRoot 'out'
$Work = 'D:\uji'
$Paket = 'D:\paket'
$HostAddress = '10.77.0.1'
$OfficePc = '10.77.0.20'
$Domains = 'admin.panduarah.test', 'peta.panduarah.test', 'api.panduarah.test'
$Results = Join-Path $Out 'hasil.md'
$AdminEmail = 'teknisi@panduarah.example'

foreach ($folder in $Out, $Work, $Paket) { New-Item -ItemType Directory -Force $folder | Out-Null }

function Say([string] $Message) { Write-Host "==> $((Get-Date).ToString('HH:mm:ss')) $Message" }

function Add-Result([string] $Status, [string] $Text) {
  Add-Content -LiteralPath $Results -Encoding UTF8 -Value "| $Status | $Text |"
  Say "[$Status] $Text"
}

function Assert-That([bool] $Condition, [string] $Text) {
  if (-not $Condition) { throw $Text }
  Add-Result 'OK' $Text
}

function Invoke-Step([string] $Name, [scriptblock] $Body) {
  Say "Langkah: $Name"
  $watch = [Diagnostics.Stopwatch]::StartNew()
  try { & $Body } catch {
    Add-Result 'GAGAL' "${Name}: $($_.Exception.Message)"
    Write-Host $_.ScriptStackTrace
    throw
  }
  Say "$Name selesai dalam $([int] $watch.Elapsed.TotalSeconds) detik"
}

function Wait-Until([string] $What, [int] $Seconds, [scriptblock] $Condition) {
  $watch = [Diagnostics.Stopwatch]::StartNew()
  while ($watch.Elapsed.TotalSeconds -lt $Seconds) {
    if (& $Condition) { return [int] $watch.Elapsed.TotalSeconds }
    Start-Sleep -Seconds 3
  }
  throw "$What tidak tercapai dalam $Seconds detik."
}

function New-SecretText {
  $bytes = New-Object byte[] 18
  [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
  $text = ([BitConverter]::ToString($bytes)).Replace('-', '').ToLowerInvariant() + 'Aa1-'
  Write-Host "::add-mask::$text"
  return $text
}

function ConvertTo-Secure([string] $Text) {
  $secure = New-Object Security.SecureString
  foreach ($character in $Text.ToCharArray()) { $secure.AppendChar($character) }
  return $secure
}

function Invoke-Native([string] $File, [string[]] $Arguments) {
  $previous = $ErrorActionPreference
  $ErrorActionPreference = 'Continue'
  try {
    & $File @Arguments 2>&1 | ForEach-Object { "$_" }
  } finally { $ErrorActionPreference = $previous }
}

function Get-GuideBlock([string] $Heading, [string] $Contains) {
  $lines = Get-Content -LiteralPath (Join-Path $Repo 'deploy\README.md') -Encoding UTF8
  $inside = $false
  $block = $null
  foreach ($line in $lines) {
    if ($line -match '^#{2,3} ') { $inside = $line -eq $Heading; continue }
    if (-not $inside) { continue }
    if ($line -match '^\s*```') {
      if ($null -eq $block) { $block = New-Object Collections.Generic.List[string]; continue }
      $text = $block -join "`n"
      if ($text.Contains($Contains)) {
        $indent = [regex]::Match($block[0], '^\s*').Value
        return (($block | ForEach-Object { if ($_.StartsWith($indent)) { $_.Substring($indent.Length) } else { $_ } }) -join "`n") + "`n"
      }
      $block = $null
      continue
    }
    if ($null -ne $block) { $block.Add($line) }
  }
  throw "Blok berisi '$Contains' tidak ada di '$Heading' (deploy/README.md)."
}

function Edit-Guide([string] $Text, [string] $From, [string] $To) {
  if (-not $Text.Contains($From)) { throw "Panduan tidak lagi memuat '$From'." }
  return $Text.Replace($From, $To)
}

function New-SshKey {
  $script:SshKey = Join-Path $Work 'kunci-ssh'
  if (Test-Path $SshKey) { return }
  & cmd.exe /c "ssh-keygen.exe -q -t ed25519 -N `"`" -f $SshKey"
  Invoke-Native 'icacls.exe' @($SshKey, '/inheritance:r', '/grant:r', "$env:USERNAME`:F") | Out-Null
}

function Invoke-Timed([string] $File, [string] $Arguments, [int] $Seconds) {
  $start = New-Object Diagnostics.ProcessStartInfo $File, $Arguments
  $start.UseShellExecute = $false
  $start.RedirectStandardInput = $true
  $start.RedirectStandardOutput = $true
  $start.RedirectStandardError = $true
  $start.StandardOutputEncoding = [Text.Encoding]::UTF8
  $process = [Diagnostics.Process]::Start($start)
  $process.StandardInput.Close()
  $output = $process.StandardOutput.ReadToEndAsync()
  $errors = $process.StandardError.ReadToEndAsync()
  if ($process.WaitForExit($Seconds * 1000)) { $script:ExitCode = $process.ExitCode } else {
    $process.Kill()
    $script:ExitCode = 255
  }
  return @(($output.Result + $errors.Result) -split "`r?`n" | Where-Object { $_ })
}

function Get-SshOption {
  return "-i $SshKey -o StrictHostKeyChecking=no -o UserKnownHostsFile=NUL -o LogLevel=ERROR -o ConnectTimeout=8 -o BatchMode=yes -o ServerAliveInterval=15"
}

function Invoke-Ssh([string] $Target, [string] $Command, [int] $Seconds = 1800) {
  return Invoke-Timed 'ssh.exe' "$(Get-SshOption) $Target `"$($Command.Replace('"', '\"'))`"" $Seconds
}

function Test-Ssh([string] $Target) {
  Invoke-Ssh $Target 'true' 20 | Out-Null
  return $ExitCode -eq 0
}

function Copy-Ssh([string[]] $From, [string] $To) {
  Invoke-Timed 'scp.exe' "-q $(Get-SshOption) $($From -join ' ') $To" 1800 | Out-Host
  if ($ExitCode -ne 0) { throw "scp ke $To gagal." }
}

function Invoke-VmScript([string] $Target, [string] $Name, [string] $Script, [switch] $AllowFailure) {
  $file = Join-Path $Work "$Name.sh"
  [IO.File]::WriteAllText($file, "set -euo pipefail`n" + $Script.Replace("`r", ''))
  Copy-Ssh @($file) "${Target}:/tmp/"
  $output = @(Invoke-Ssh $Target "bash /tmp/$Name.sh </dev/null 2>&1")
  $code = $ExitCode
  $output | Set-Content -LiteralPath (Join-Path $Out "$Name.log") -Encoding UTF8
  if ($code -ne 0 -and -not $AllowFailure) {
    $output | Select-Object -Last 40 | Out-Host
    throw "$Name keluar dengan kode $code (lihat $Name.log)"
  }
  return $output
}

function New-SeedDisk([string] $Path, [hashtable] $Files) {
  $disk = New-VHD -Path $Path -SizeBytes 128MB -Dynamic | Mount-VHD -Passthru
  $volume = $disk | Initialize-Disk -PartitionStyle MBR -PassThru |
    New-Partition -UseMaximumSize -AssignDriveLetter |
    Format-Volume -FileSystem FAT32 -NewFileSystemLabel CIDATA -Confirm:$false
  foreach ($name in $Files.Keys) {
    [IO.File]::WriteAllText("$($volume.DriveLetter):\$name", $Files[$name].Replace("`r", ''))
  }
  Dismount-VHD -Path $Path
}

function Start-OfficePc([string] $Disk) {
  New-SshKey
  New-VMSwitch -Name 'LAN-Kantor' -SwitchType Internal | Out-Null
  New-NetIPAddress -IPAddress $HostAddress -PrefixLength 24 -InterfaceAlias 'vEthernet (LAN-Kantor)' | Out-Null
  $seed = Join-Path $Work 'pc-kantor-seed.vhdx'
  New-SeedDisk $seed @{
    'meta-data' = "instance-id: pc-kantor`nlocal-hostname: pc-kantor`n"
    'user-data' = @"
#cloud-config
users:
  - name: staf
    sudo: ALL=(ALL) NOPASSWD:ALL
    shell: /bin/bash
    ssh_authorized_keys: ['$((Get-Content "$SshKey.pub").Trim())']
write_files:
  - path: /etc/hosts
    append: true
    content: "\n$HostAddress $($Domains -join ' ')\n"
"@
    'network-config' = "version: 2`nethernets:`n  eth0:`n    addresses: [$OfficePc/24]`n"
  }
  New-VM -Name 'PC-Kantor' -Generation 2 -MemoryStartupBytes 1GB -SwitchName 'LAN-Kantor' -VHDPath $Disk | Out-Null
  Set-VMMemory 'PC-Kantor' -DynamicMemoryEnabled $false
  Set-VMFirmware 'PC-Kantor' -SecureBootTemplate MicrosoftUEFICertificateAuthority
  Add-VMHardDiskDrive -VMName 'PC-Kantor' -Path $seed
  Start-VM 'PC-Kantor'
}

function Wait-OfficePc {
  $seconds = Wait-Until 'SSH ke PC kantor' 420 { Test-Ssh "staf@$OfficePc" }
  Say "PC kantor siap ($seconds detik)"
}

function Get-OfficeStatus([string[]] $Options = @('-k')) {
  $checks = foreach ($url in $Domains) {
    if ($url -like 'api.*') { $url += '/auth/v1/health' }
    "printf '%s ' https://$url; curl -s $($Options -join ' ') --max-time 10 -o /dev/null -w '%{http_code}\n' https://$url || true"
  }
  return @(Invoke-Ssh "staf@$OfficePc" ($checks -join '; ') 60)
}

function Test-OfficeAccess([string[]] $Options = @('-k')) {
  $status = Get-OfficeStatus $Options
  return @($status | Where-Object { $_ -match ' 200$' }).Count -eq $Domains.Count
}

function Wait-OfficeAccess([string] $Label, [int] $Seconds = 300, [string[]] $Options = @('-k')) {
  $elapsed = Wait-Until "$Label dari PC kantor" $Seconds { Test-OfficeAccess $Options }
  Get-OfficeStatus $Options | Tee-Object -FilePath (Join-Path $Out 'akses-pc-kantor.txt') -Append | Out-Host
  Add-Result 'OK' "${Label}: Admin, Visitor, API menjawab 200 lewat HTTPS dari PC kantor ($elapsed detik)"
}

function Add-HostName {
  $file = Join-Path $env:SystemRoot 'System32\drivers\etc\hosts'
  Add-Content -LiteralPath $file -Encoding ASCII -Value "`r`n$HostAddress $($Domains -join ' ')"
}

function Invoke-Browser([string[]] $Arguments) {
  Push-Location $Repo
  try {
    Invoke-Native 'node.exe' (@('deploy/test/windows/peramban.mjs') + $Arguments) | Tee-Object -FilePath (Join-Path $Out 'peramban.log') -Append | Out-Host
    if ($LASTEXITCODE -ne 0) { throw "Pemeriksaan browser '$($Arguments -join ' ')' gagal." }
  } finally { Pop-Location }
}

function Import-DemoVenue([string] $RootCertificate, [string] $AnonKey) {
  Write-Host "::add-mask::$AnonKey"
  $env:NODE_EXTRA_CA_CERTS = $RootCertificate
  $env:UJI_OUT = $Out
  $env:UJI_ADMIN_EMAIL = $AdminEmail
  $env:UJI_ANON_KEY = $AnonKey
  $env:SUPABASE_API_URL = 'https://api.panduarah.test'
  $env:SUPABASE_ANON_KEY = $AnonKey
  $env:SEED_ADMIN_EMAIL = $AdminEmail
  $env:SEED_ADMIN_PASSWORD = $env:UJI_ADMIN_PASSWORD
  $env:SEED_VISITOR_URL = 'https://peta.panduarah.test'
  $env:SEED_DEMO_USERS = '0'
  Invoke-Browser @('aktivasi')
  Push-Location $Repo
  try {
    Invoke-Native 'cmd.exe' @('/c', 'pnpm --filter @indoor/data seed:demo:hosted') | Tee-Object -FilePath (Join-Path $Out 'isi-demo.log') | Out-Host
    if ($LASTEXITCODE -ne 0) { throw 'Data demo gagal diisi.' }
  } finally { Pop-Location }
}

function Write-Environment([string[]] $Extra) {
  $os = Get-CimInstance Win32_OperatingSystem
  @("Host: $($os.Caption) build $($os.BuildNumber).$((Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion').UBR)",
    "Image runner: $env:ImageOS $env:ImageVersion",
    "CPU: $((Get-CimInstance Win32_Processor | Select-Object -First 1).Name.Trim()), $env:NUMBER_OF_PROCESSORS vCPU, RAM $([int] ($os.TotalVisibleMemorySize / 1MB)) GB",
    "Windows PowerShell: $($PSVersionTable.PSVersion)",
    "Commit: $env:GITHUB_SHA") + $Extra |
    Set-Content -LiteralPath (Join-Path $Out 'lingkungan.txt') -Encoding UTF8
  "| Hasil | Langkah |`r`n| --- | --- |" | Set-Content -LiteralPath $Results -Encoding UTF8
}
