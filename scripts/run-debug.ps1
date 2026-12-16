#!/usr/bin/env pwsh
<#
.SYNOPSIS
    Starts the interface's dev server and the debug build together.

.DESCRIPTION
    A debug build loads its page from the Vite server on port 3100 instead of from the embedded files,
    so a window opened without that server only shows the browser's error page. This script starts the
    server, waits until it answers, then opens the debug executable. The server runs in a window of
    its own, so its output stays readable; when the application closes, that window is closed too
    unless -KeepServer was passed.

    The window talks to the data server the application starts for itself, so nothing else has to be
    running.

.PARAMETER Build
    Build the desktop project first, so the window runs the code in the tree.

.PARAMETER KeepServer
    Leave the dev server running after the application exits, for a quick second launch.

.PARAMETER DevTools
    Start the window with a remote debugging port (9222) a DevTools client can attach to.

.PARAMETER Port
    The dev server's port. Leave it at 3100: the debug window asks for that port.

.EXAMPLE
    pwsh ./scripts/run-debug.ps1 -Build

.EXAMPLE
    pwsh ./scripts/run-debug.ps1 -DevTools
#>
[CmdletBinding()]
param(
    [switch]$Build,
    [switch]$KeepServer,
    [switch]$DevTools,
    [int]$Port = 3100
)

$ErrorActionPreference = 'Stop'

$root = Split-Path $PSScriptRoot -Parent
$ui = Join-Path $root 'YetAnotherFileManager/UserInterface'
$project = Join-Path $root 'YetAnotherFileManager/YetAnotherFileManager.csproj'
# This folder is deliberately separate from bin/Debug/net11.0. That plain build output stays
# framework-dependent and uses the installed .NET runtime; publishing this self-contained copy
# into the same folder used to leave its app-local hostfxr/coreclr beside a framework-dependent
# runtimeconfig.json, so the apphost looked for the shared framework only in its own folder and
# prompted to install .NET even though the runtime was already installed.
$debugOutput = Join-Path $root 'YetAnotherFileManager/bin/Debug/run'
$exe = Join-Path $debugOutput 'YetAnotherFileManager.exe'

# ---- Build ------------------------------------------------------------------------------------

if ($Build) {
    Write-Host 'Building the debug configuration...'

    # Debug is not self-contained in the project, but this launch needs its runtime beside the
    # apphost so the window does not depend on a machine-wide install. Keep that publish in its own
    # folder; mixing it with the plain bin/Debug/net11.0 output breaks the latter.
    if (Test-Path $debugOutput) {
        Remove-Item -Recurse -Force $debugOutput
    }
    & dotnet publish $project -c Debug -r win-x64 -p:SelfContained=true -p:PublishSingleFile=false `
        -p:PublishTrimmed=false -o $debugOutput
    if ($LASTEXITCODE -ne 0) {
        throw "dotnet publish failed with $LASTEXITCODE"
    }
}

if (-not (Test-Path $exe)) {
    throw "No debug build at $exe. Run this script with -Build the first time."
}

# Only one copy of the application may run: a second launch hands its arguments to the first and
# exits, which would leave this script waiting on a process that is already gone.
$running = Get-Process YetAnotherFileManager -ErrorAction SilentlyContinue
if ($running) {
    throw "YetAnotherFileManager is already running (pid $($running.Id -join ', ')). Close it first: a second launch only forwards to it."
}

# ---- Dev server -------------------------------------------------------------------------------

$listening = Get-NetTCPConnection -State Listen -LocalPort $Port -ErrorAction SilentlyContinue
$server = $null

if ($listening) {
    Write-Host "Dev server already answering on port $Port."
} else {
    Write-Host "Starting the dev server on port $Port..."
    $server = Start-Process -FilePath 'pwsh' `
        -ArgumentList @('-NoProfile', '-Command', "npx vite --port $Port") `
        -WorkingDirectory $ui -PassThru

    $deadline = (Get-Date).AddSeconds(60)
    while (-not (Get-NetTCPConnection -State Listen -LocalPort $Port -ErrorAction SilentlyContinue)) {
        if ($server.HasExited) {
            throw "The dev server exited before it answered. Its window shows why."
        }

        if ((Get-Date) -gt $deadline) {
            throw "The dev server did not answer on port $Port within a minute."
        }

        Start-Sleep -Milliseconds 400
    }

    Write-Host "Dev server ready: http://127.0.0.1:$Port/"
}

# ---- Window -----------------------------------------------------------------------------------

if ($DevTools) {
    # The application clears inherited WEBVIEW2_* variables on purpose; this one is its own switch.
    $env:YAFM_WEBVIEW_ARGS = '--remote-debugging-port=9222'
    Write-Host 'DevTools port 9222 is open for this window.'
}

Write-Host "Starting $exe"
$app = Start-Process -FilePath $exe -WorkingDirectory (Split-Path $exe -Parent) -PassThru

if (-not $server -or $KeepServer) {
    if ($server) {
        Write-Host 'The dev server keeps running; close its window when you are done.'
    }
    return
}

Write-Host 'Close the application window to stop the dev server.'
Wait-Process -Id $app.Id -ErrorAction SilentlyContinue

# The window may have forwarded its arguments to another copy and left at once; the server is this
# script's own, so it is stopped by the port it holds rather than by the process it started with.
$owner = (Get-NetTCPConnection -State Listen -LocalPort $Port -ErrorAction SilentlyContinue |
    Select-Object -First 1).OwningProcess

if ($owner) {
    Stop-Process -Id $owner -Force -ErrorAction SilentlyContinue
}

Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue
Write-Host 'Dev server stopped.'
