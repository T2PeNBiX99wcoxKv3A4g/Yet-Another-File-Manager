#!/usr/bin/env pwsh
<#
.SYNOPSIS
    Refreshes the three README screenshots from a disposable profile and demo folder.

.DESCRIPTION
    Launches a release build of the application with its settings, history, index, icons and web
    view profile redirected to a throwaway folder (YAFM_PROFILE_DIR), so the real user profile is
    never read or changed. A small generated folder tree is created beside the profile, and the
    WebView2 DevTools protocol is used to:

      1. open the demo folders so Recent and Frequent have lifelike entries,
      2. select preview.png in Projects and capture docs/main-window.png,
      3. switch to Overview and capture docs/overview.png,
      4. switch to Settings and capture docs/settings.png.

    The screenshots are page captures (Page.captureScreenshot), never desktop screenshots. They are
    written at 1400x900, matching the existing README images and their width="880" markup.

    The workspace defaults to M:\yafm-demo rather than a folder under %TEMP%, because the paths
    appear in the screenshots and a temporary path would expose the user name. If M: is not
    available, pass -Root on any existing drive. The folder is removed afterwards unless -Keep is
    passed. An existing folder is only replaced when it carries the exact .yafm-screenshot JSON
    marker created by this script for that root and -Force is passed; dangerous roots (drive roots,
    the user profile, temp, the repository or anything containing it) are always refused.

.PARAMETER Exe
    Path to the release executable. When omitted, the script looks beside the publish output and
    the release build output, preferring bin/Release/net11.0/win-x64/publish first.

.PARAMETER Root
    Disposable workspace. It holds the demo folders, the isolated profile under .profile and the
    staging captures under .captures. Default: M:\yafm-demo.

.PARAMETER Output
    Folder that receives main-window.png, overview.png and settings.png. Default: docs beside the
    repository root.

.PARAMETER Width
    Capture width in pixels. Default: 1400.

.PARAMETER Height
    Capture height in pixels. Default: 900.

.PARAMETER Keep
    Leave the workspace and the application profile on disk for inspection. The application is
    still closed.

.PARAMETER Force
    Replace an existing workspace only when it has a valid marker created by this script for the
    exact same -Root. Without this switch an existing marked workspace is refused.

.PARAMETER TimeoutSeconds
    How long the capture helper waits for the window and each page to become ready. Default: 60.

.EXAMPLE
    pwsh ./scripts/update-screenshots.ps1
    Rebuilds docs/*.png from the existing release build into M:\yafm-demo and removes it after.

.EXAMPLE
    pwsh ./scripts/update-screenshots.ps1 -Exe M:\build\YetAnotherFileManager.exe -Keep
    Uses a custom release build and keeps M:\yafm-demo for inspection.

.NOTES
    The application embeds its interface at build time. Build the UI and release executable before
    running this script, or pass -Exe to a fresh publish.
#>
[CmdletBinding()]
param(
    [string]$Exe,
    [string]$Root = 'M:\yafm-demo',
    [string]$Output,
    [ValidateRange(320, 8192)][int]$Width = 1400,
    [ValidateRange(240, 8192)][int]$Height = 900,
    [switch]$Keep,
    [switch]$Force,
    [ValidateRange(5, 600)][int]$TimeoutSeconds = 60
)

$ErrorActionPreference = 'Stop'

$repoRoot = [System.IO.Path]::GetFullPath((Split-Path $PSScriptRoot -Parent))
if (-not $Output) {
    $Output = Join-Path $repoRoot 'docs'
}

if (-not $Exe) {
    $candidates = @(
        (Join-Path $repoRoot 'YetAnotherFileManager/bin/Release/net11.0/win-x64/publish/YetAnotherFileManager.exe'),
        (Join-Path $repoRoot 'YetAnotherFileManager/bin/Release/net11.0/win-x64/YetAnotherFileManager.exe'),
        (Join-Path $repoRoot 'publish/win-x64/YetAnotherFileManager.exe'),
        (Join-Path $repoRoot 'publish/YetAnotherFileManager.exe')
    )
    $Exe = $candidates | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
}

if (-not $Exe) {
    throw "No release executable found. Build one first (for example: dotnet publish YetAnotherFileManager/YetAnotherFileManager.csproj -c Release -r win-x64 -o <dir>) or pass -Exe <path>."
}

$Exe = (Resolve-Path -LiteralPath $Exe).Path
$Output = [System.IO.Path]::GetFullPath($Output)

$script:MarkerTool = 'yafm-screenshot-workspace'
$script:MarkerVersion = 1
$script:PathComparison = if ([OperatingSystem]::IsWindows()) {
    [System.StringComparison]::OrdinalIgnoreCase
} else {
    [System.StringComparison]::Ordinal
}

function Get-NormalizedPath([string]$Path) {
    return [System.IO.Path]::TrimEndingDirectorySeparator([System.IO.Path]::GetFullPath($Path))
}

function Test-SamePath([string]$Left, [string]$Right) {
    return [string]::Equals((Get-NormalizedPath $Left), (Get-NormalizedPath $Right), $script:PathComparison)
}

# True when $Ancestor is $Path itself or a parent directory of $Path.
function Test-PathContains([string]$Ancestor, [string]$Path) {
    $parent = Get-NormalizedPath $Ancestor
    $child = Get-NormalizedPath $Path
    if ([string]::Equals($parent, $child, $script:PathComparison)) {
        return $true
    }
    $prefix = $parent.TrimEnd([System.IO.Path]::DirectorySeparatorChar, [System.IO.Path]::AltDirectorySeparatorChar) +
        [System.IO.Path]::DirectorySeparatorChar
    return $child.StartsWith($prefix, $script:PathComparison)
}

function Assert-SafeWorkspaceRoot([string]$Path) {
    $full = Get-NormalizedPath $Path
    $volumeRoot = Get-NormalizedPath ([System.IO.Path]::GetPathRoot($full))
    if (-not $volumeRoot -or (Test-SamePath $full $volumeRoot)) {
        throw "Refusing dangerous workspace root '$full': it is a drive or volume root."
    }

    $homeDir = [Environment]::GetFolderPath([Environment+SpecialFolder]::UserProfile)
    $protected = @(
        $repoRoot,
        $homeDir,
        $env:USERPROFILE,
        $env:HOME,
        [System.IO.Path]::GetTempPath()
    ) | Where-Object { -not [string]::IsNullOrWhiteSpace($_) } |
        ForEach-Object { Get-NormalizedPath $_ } |
        Select-Object -Unique

    foreach ($protectedPath in $protected) {
        if (Test-PathContains $full $protectedPath) {
            throw "Refusing dangerous workspace root '$full': it contains protected path '$protectedPath'."
        }
        if (Test-PathContains $protectedPath $full) {
            throw "Refusing dangerous workspace root '$full': it is inside protected path '$protectedPath'."
        }
    }
}

function Test-ScreenshotMarker([string]$Workspace, [string]$MarkerPath) {
    if (-not (Test-Path -LiteralPath $MarkerPath -PathType Leaf)) {
        return $false
    }

    try {
        $data = [System.IO.File]::ReadAllText($MarkerPath) | ConvertFrom-Json -ErrorAction Stop
        if ($null -eq $data -or $data -isnot [System.Management.Automation.PSCustomObject]) {
            return $false
        }

        $names = @($data.PSObject.Properties.Name | Sort-Object)
        if ($names.Count -ne 3 -or ($names -join ',') -ne 'root,tool,version') {
            return $false
        }
        if ($data.tool -isnot [string] -or $data.tool -ne $script:MarkerTool) {
            return $false
        }
        if (-not (($data.version -is [int]) -or ($data.version -is [long])) -or [long]$data.version -ne $script:MarkerVersion) {
            return $false
        }
        if ($data.root -isnot [string] -or [string]::IsNullOrWhiteSpace($data.root)) {
            return $false
        }
        return Test-SamePath ([string]$data.root) $Workspace
    }
    catch {
        return $false
    }
}

function Write-ScreenshotMarker([string]$Workspace, [string]$MarkerPath) {
    $markerJson = [ordered]@{
        tool = $script:MarkerTool
        version = $script:MarkerVersion
        root = (Get-NormalizedPath $Workspace)
    } | ConvertTo-Json -Compress
    [System.IO.File]::WriteAllText($MarkerPath, $markerJson + "`n", [System.Text.UTF8Encoding]::new($false))
}

$rootFull = Get-NormalizedPath $Root
Assert-SafeWorkspaceRoot $rootFull

$marker = Join-Path $rootFull '.yafm-screenshot'
$profileRoot = Join-Path $rootFull '.profile'
$roaming = Join-Path $profileRoot 'roaming'
$local = Join-Path $profileRoot 'local'
$staging = Join-Path $rootFull '.captures'
$projects = Join-Path $rootFull 'Projects'
$photos = Join-Path $rootFull 'Photos'
$documents = Join-Path $rootFull 'Documents'
$archive = Join-Path $rootFull 'Archive'

$qualifier = [System.IO.Path]::GetPathRoot($rootFull)
if (-not $qualifier -or -not (Test-Path -LiteralPath $qualifier)) {
    throw "The drive for workspace '$rootFull' does not exist. Pass -Root with a folder on an available drive (for example -Root M:\yafm-demo)."
}

if (Test-Path -LiteralPath $rootFull) {
    if (-not (Test-Path -LiteralPath $rootFull -PathType Container)) {
        throw "Refusing to reuse '$rootFull': it exists and is not a directory."
    }
    if (-not (Test-ScreenshotMarker -Workspace $rootFull -MarkerPath $marker)) {
        throw "Refusing to reuse '$rootFull': it exists without a valid exact .yafm-screenshot marker from this script. Pass another -Root, or remove it yourself."
    }
    if (-not $Force) {
        throw "Refusing to reuse existing marked workspace '$rootFull' without -Force. Pass -Force to replace it, or remove it yourself."
    }
    Remove-Item -LiteralPath $rootFull -Recurse -Force
}

$process = $null
try {
New-Item -ItemType Directory -Path $rootFull, $roaming, $local, $staging -Force | Out-Null
Write-ScreenshotMarker -Workspace $rootFull -MarkerPath $marker

# A partial settings file is enough: values not listed here keep the app's fresh-install defaults,
# including the default overview banner. The workspace setup makes the captures deterministic:
# English, dark mode, four overview panels and a random share port so the running copy is untouched.
function ConvertTo-TomlString([string]$value) {
    '"' + $value.Replace('\', '\\').Replace('"', '\"') + '"'
}

$quickAccess = @($projects, $photos, $documents, $archive) |
    ForEach-Object { ConvertTo-TomlString $_ }
$settingsToml = @"
# Disposable profile written by scripts/update-screenshots.ps1.
quickAccess = [$($quickAccess -join ', ')]
overviewPanels = ["quick", "frequent", "recent", "drives"]
overviewColumns = 3
themeMode = "dark"
language = "en"
recentLimit = 10
sharePortMode = "random"
startupMode = "none"
startHidden = false
linksEnabled = false
defaultFileManager = false
archiveHandler = false
restoreTabs = true
showCheckboxes = true
"@
[System.IO.File]::WriteAllText((Join-Path $roaming 'settings.toml'), $settingsToml + "`n", [System.Text.UTF8Encoding]::new($false))

Write-Host "Preparing demo workspace at $rootFull"
& node (Join-Path $PSScriptRoot 'prepare-screenshot-fixture.mjs') --root $rootFull
if ($LASTEXITCODE -ne 0) {
    throw "Fixture preparation failed with exit code $LASTEXITCODE."
}

# Stable timestamps make the Modified and Created columns in the screenshots repeatable.
$fixedTime = [datetime]::new(2026, 11, 4, 19, 2, 0, [System.DateTimeKind]::Local)
$items = Get-ChildItem -LiteralPath $rootFull -Recurse -Force | Where-Object {
    -not $_.FullName.StartsWith($profileRoot, [System.StringComparison]::OrdinalIgnoreCase) -and
    $_.FullName -ne $marker
}
foreach ($file in ($items | Where-Object { -not $_.PSIsContainer })) {
    $file.CreationTime = $fixedTime
    $file.LastWriteTime = $fixedTime
    $file.LastAccessTime = $fixedTime
}
foreach ($directory in ($items | Where-Object { $_.PSIsContainer } | Sort-Object { $_.FullName.Length } -Descending)) {
    $directory.CreationTime = $fixedTime
    $directory.LastWriteTime = $fixedTime
    $directory.LastAccessTime = $fixedTime
}

function Get-FreeTcpPort {
    $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0)
    $listener.Start()
    try {
        return ([System.Net.IPEndPoint]$listener.LocalEndpoint).Port
    }
    finally {
        $listener.Stop()
    }
}

$port = Get-FreeTcpPort

    Write-Host "Starting $Exe with isolated profile $profileRoot"
    $startInfo = [System.Diagnostics.ProcessStartInfo]::new($Exe)
    $startInfo.WorkingDirectory = Split-Path -Parent $Exe
    $startInfo.UseShellExecute = $false
    [void]$startInfo.ArgumentList.Add($projects)
    $startInfo.Environment['YAFM_PROFILE_DIR'] = $profileRoot
    $startInfo.Environment['YAFM_WEBVIEW_ARGS'] = "--remote-debugging-port=$port --remote-allow-origins=*"
    $process = [System.Diagnostics.Process]::Start($startInfo)

    Write-Host "Capturing through WebView2 DevTools on port $port (${Width}x${Height})"
    $timeoutMs = $TimeoutSeconds * 1000
    & node (Join-Path $PSScriptRoot 'capture-screenshots.mjs') `
        --port $port --fixture $rootFull --out $staging --width $Width --height $Height --timeout $timeoutMs
    if ($LASTEXITCODE -ne 0) {
        throw "Screenshot capture failed with exit code $LASTEXITCODE."
    }

    $captures = @('main-window.png', 'overview.png', 'settings.png')
    New-Item -ItemType Directory -Path $Output -Force | Out-Null

    foreach ($name in $captures) {
        $source = Join-Path $staging $name
        if (-not (Test-Path -LiteralPath $source)) {
            throw "The capture helper did not produce $name."
        }
        $bytes = [System.IO.File]::ReadAllBytes($source)
        if ($bytes.Length -lt 24 -or $bytes[0] -ne 0x89 -or $bytes[1] -ne 0x50 -or $bytes[2] -ne 0x4E -or $bytes[3] -ne 0x47) {
            throw "$name is not a PNG image."
        }
        $pngWidth = ([int]$bytes[16] -shl 24) -bor ([int]$bytes[17] -shl 16) -bor ([int]$bytes[18] -shl 8) -bor [int]$bytes[19]
        $pngHeight = ([int]$bytes[20] -shl 24) -bor ([int]$bytes[21] -shl 16) -bor ([int]$bytes[22] -shl 8) -bor [int]$bytes[23]
        if ($pngWidth -ne $Width -or $pngHeight -ne $Height) {
            throw "$name is ${pngWidth}x${pngHeight}, expected ${Width}x${Height}."
        }
        Copy-Item -LiteralPath $source -Destination (Join-Path $Output $name) -Force
    }

    Write-Host ''
    Write-Host 'Updated screenshots:'
    foreach ($name in $captures) {
        $target = Join-Path $Output $name
        $info = Get-Item -LiteralPath $target
        Write-Host ("  {0} ({1}x{2}, {3:N0} bytes)" -f $target, $Width, $Height, $info.Length)
    }
}
catch {
    $log = Get-ChildItem -LiteralPath (Join-Path $roaming 'logs') -Filter '*.log' -ErrorAction SilentlyContinue |
        Sort-Object LastWriteTime -Descending | Select-Object -First 1
    if ($log) {
        Write-Warning "Application log: $($log.FullName)"
        Get-Content -LiteralPath $log.FullName -Tail 15 | ForEach-Object { Write-Warning $_ }
    }
    throw
}
finally {
    if ($process) {
        try {
            if (-not $process.HasExited) {
                $process.Kill($true)
                [void]$process.WaitForExit(5000)
            }
        }
        catch {
            # The process may already have closed while the helper was finishing.
        }
    }

    if ($Keep) {
        Write-Host "Kept workspace and profile at $rootFull"
    }
    elseif (Test-Path -LiteralPath $rootFull) {
        if (-not (Test-ScreenshotMarker -Workspace $rootFull -MarkerPath $marker)) {
            Write-Warning "Not removing '$rootFull': its .yafm-screenshot marker is missing or invalid."
        }
        else {
            for ($attempt = 0; $attempt -lt 12; $attempt++) {
                try {
                    Remove-Item -LiteralPath $rootFull -Recurse -Force -ErrorAction Stop
                    break
                }
                catch {
                    Start-Sleep -Milliseconds 300
                }
            }
            if (Test-Path -LiteralPath $rootFull) {
                Write-Warning "Could not remove '$rootFull' completely (files may still be open); remove it manually."
            }
            else {
                Write-Host "Removed workspace $rootFull"
            }
        }
    }
}
