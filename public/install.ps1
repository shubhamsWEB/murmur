# Install Murmur on Windows in one line (PowerShell):
#
#   irm https://usemurmur.live/install.ps1 | iex
#
# Downloads Murmur-Windows-Setup.exe from the latest release of https://github.com/shubhamsWEB/murmur-app, checks it
# against SHA256SUMS.txt from the same release, and runs it quietly. It installs for this account only, so it needs no
# admin rights. A checksum that is missing or doesn't match stops it before anything runs.
#
# Optional settings (environment):
#   MURMUR_RELEASE_URL   fetch the release files from here instead (mirrors, tests)
#   MURMUR_NO_OPEN=1     don't open Murmur when done
#
# Adapted from Freefall's installer (docs/install.sh, MIT, Copyright (c) 2026 Freefall contributors;
# scripts/licenses/freefall-LICENSE.txt).

& {
    $ErrorActionPreference = 'Stop'
    $ProgressPreference = 'SilentlyContinue'   # Invoke-WebRequest's progress bar makes big downloads crawl
    $setupName = 'Murmur-Windows-Setup.exe'
    $sumsName = 'SHA256SUMS.txt'
    $base = if ($env:MURMUR_RELEASE_URL) { $env:MURMUR_RELEASE_URL.TrimEnd('/') }
            else { 'https://github.com/shubhamsWEB/murmur-app/releases/latest/download' }

    function Fail($message) {
        Write-Host "error: $message" -ForegroundColor Red
        throw $message
    }

    if ($env:MURMUR_TEST -ne '1') {   # scripts/test-install.sh runs this on any OS, with a stand-in installer
        if ($PSVersionTable.PSEdition -eq 'Core' -and -not $IsWindows) { Fail 'This installer is for Windows. On a Mac: curl -fsSL https://usemurmur.live/install.sh | sh' }
        if (-not [Environment]::Is64BitOperatingSystem) { Fail 'Murmur needs 64-bit Windows.' }
        if ([Environment]::OSVersion.Version.Major -lt 10) { Fail 'Murmur needs Windows 10 or 11.' }
    }
    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

    $tmp = Join-Path ([IO.Path]::GetTempPath()) ("murmur-install-" + [Guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $tmp | Out-Null
    try {
        Write-Host "Downloading $setupName"
        # HTTPS, or file:// for a local mirror (tests).
        function Fetch($name) {
            $url = "$base/$name"; $out = Join-Path $tmp $name
            if ($url -like 'file://*') { Copy-Item -LiteralPath ([Uri]$url).LocalPath -Destination $out }
            elseif ($url -like 'https://*') { Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $out }
            else { throw "not https: $url" }
        }
        try {
            Fetch $sumsName
            Fetch $setupName
        } catch {
            Fail "couldn't download from $base. Check your internet connection and try again."
        }

        # The installer's SHA-256 must equal its line in SHA256SUMS.txt.
        $expected = $null
        foreach ($line in Get-Content (Join-Path $tmp $sumsName)) {
            $parts = $line.Trim() -split '\s+', 2
            if ($parts.Count -eq 2 -and $parts[1].TrimStart('*') -eq $setupName) { $expected = $parts[0].ToLower(); break }
        }
        if (-not $expected) { Fail "$setupName isn't listed in $sumsName; nothing was installed" }
        if ($expected -notmatch '^[0-9a-f]{64}$') { Fail "$sumsName has a malformed line for $setupName; nothing was installed" }
        $actual = (Get-FileHash -Algorithm SHA256 (Join-Path $tmp $setupName)).Hash.ToLower()
        if ($actual -ne $expected) { Fail "checksum mismatch for $setupName (expected $expected, got $actual); nothing was installed" }
        Write-Host "Checksum OK ($setupName)"

        # A Murmur that's running is closed first, so the new one replaces it cleanly.
        $running = Get-Process -Name 'Murmur' -ErrorAction SilentlyContinue
        if ($running) {
            $running | ForEach-Object { $_.CloseMainWindow() | Out-Null }
            Start-Sleep -Seconds 2
            Get-Process -Name 'Murmur' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
        }

        Write-Host 'Installing Murmur (for this account)'
        $installer = Start-Process -FilePath (Join-Path $tmp $setupName) -ArgumentList '/S' -Wait -PassThru
        if ($installer.ExitCode -ne 0) { Fail "the installer stopped with code $($installer.ExitCode)" }

        $exe = Join-Path $env:LOCALAPPDATA 'Murmur\Murmur.exe'
        if (-not (Test-Path $exe)) { Fail "the installer finished but $exe isn't there" }
        Write-Host "Installed $exe"
        if ($env:MURMUR_NO_OPEN -ne '1' -or $running) { Start-Process -FilePath $exe }
    } finally {
        Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
    }
}
