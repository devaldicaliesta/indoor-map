<#
  Menandatangani exe dengan sertifikat code signing SSL.com lewat eSigner (tanda tangan cloud).
  Kredensial diambil dari variabel lingkungan ES_USERNAME, ES_PASSWORD, ES_CREDENTIAL_ID, ES_TOTP_SECRET.
  Butuh Java 11+ di PATH. Dipanggil oleh .github/workflows/windows.yml.
#>
param(
  [Parameter(Mandatory)] [string] $Exe
)

$ErrorActionPreference = 'Stop'

# Versi dan checksum dikunci: alat ini memegang kredensial penandatanganan, jadi unduhan yang berubah harus gagal.
$Version = 'v1.3.2'
$Sha256 = 'F14B1E1EF14BFA1FD00279C363AAB0DEBBF5DCFBA0E4BCDCE5D22BB771DE0E3A'
$Url = "https://github.com/SSLcom/CodeSignTool/releases/download/$Version/CodeSignTool-$Version.zip"

foreach ($name in 'ES_USERNAME', 'ES_PASSWORD', 'ES_CREDENTIAL_ID', 'ES_TOTP_SECRET') {
  if (-not [Environment]::GetEnvironmentVariable($name)) { throw "$name kosong" }
}

$exePath = (Resolve-Path $Exe).Path
$work = Join-Path ([IO.Path]::GetTempPath()) "codesigntool-$Version"
$zip = "$work.zip"

Invoke-WebRequest -Uri $Url -OutFile $zip -UseBasicParsing
$actual = (Get-FileHash $zip -Algorithm SHA256).Hash
if ($actual -ne $Sha256) { throw "Checksum CodeSignTool tidak cocok: $actual" }
Expand-Archive $zip -DestinationPath $work -Force

# CodeSignTool membaca conf/ relatif terhadap folder kerja.
Push-Location $work
try {
  $jar = Get-ChildItem jar/code_sign_tool-*.jar | Select-Object -First 1
  $output = & java -jar $jar.FullName sign `
    -username="$env:ES_USERNAME" -password="$env:ES_PASSWORD" `
    -credential_id="$env:ES_CREDENTIAL_ID" -totp_secret="$env:ES_TOTP_SECRET" `
    -input_file_path="$exePath" -override=true 2>&1
  $output | Out-Host
} finally {
  Pop-Location
}

# Kode keluar CodeSignTool tidak bisa diandalkan (bisa 0 saat gagal), jadi hasilnya diperiksa dari tanda tangannya.
$signature = Get-AuthenticodeSignature $exePath
if ($signature.Status -ne 'Valid') { throw "Tanda tangan tidak valid: $($signature.Status) $($signature.StatusMessage)" }
if (-not $signature.TimeStamperCertificate) { throw 'Tanda tangan tanpa timestamp' }
Write-Host "Ditandatangani: $($signature.SignerCertificate.Subject)"
