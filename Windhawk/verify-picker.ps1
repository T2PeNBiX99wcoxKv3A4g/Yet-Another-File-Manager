# Checks that the picker mod takes over what it should.
#
# Run one mode; the script starts the probe, waits for the app to take the
# dialog's place, then closes it so the probe returns and reports what the
# caller saw:
#
#   pwsh -File Windhawk\verify-picker.ps1 open
#   pwsh -File Windhawk\verify-picker.ps1 save
#   pwsh -File Windhawk\verify-picker.ps1 folder
#   pwsh -File Windhawk\verify-picker.ps1 dialog-open
#   pwsh -File Windhawk\verify-picker.ps1 dialog-save
#   pwsh -File Windhawk\verify-picker.ps1 dialog-folder
#
# The dialog-* modes use IFileOpenDialog / IFileSaveDialog, which Discord,
# Telegram and other modern programs open.
#
# The explorer-* modes check the other route: a program that starts File
# Explorer itself, or asks the shell for "show in folder":
#
#   pwsh -File Windhawk\verify-picker.ps1 explorer
#   pwsh -File Windhawk\verify-picker.ps1 explorer-select
#   pwsh -File Windhawk\verify-picker.ps1 explorer-shell
#   pwsh -File Windhawk\verify-picker.ps1 explorer-api
#
# "open" and "save" accept an initial folder as the second argument; the
# explorer modes accept the file or folder to show.
param(
    [ValidateSet("open", "save", "folder", "dialog-open", "dialog-save", "dialog-folder",
        "explorer", "explorer-select", "explorer-shell", "explorer-api")]
    [string]$Mode = "open",
    [string]$Initial = $env:TEMP
)

$ErrorActionPreference = "Stop"

# The app logs and shows the long form of a path, while $env:TEMP can be the 8.3 one; compare the
# same shape on both sides.
$Initial = [IO.Path]::GetFullPath($Initial)

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$project = Join-Path $root "picker-probe"
$exe = Join-Path $project "bin/Release/net11.0-windows/PickerProbe.exe"

dotnet build $project -c Release --nologo | Out-Null
if (-not (Test-Path $exe)) {
    throw "The probe did not build: $exe"
}

$flag = switch ($Mode) {
    { $_ -in "save", "dialog-save" } { "--pick-save" }
    { $_ -in "folder", "dialog-folder" } { "--pick-folder" }
    default { "--pick-file" }
}

$result = Join-Path $env:TEMP "picker-probe-$Mode.txt"
# Where the app's log stood before the probe: only what it writes from here on describes this call.
$log = Get-ChildItem (Join-Path $env:APPDATA "YetAnotherFileManager\logs") -Filter "app-*.log" -ErrorAction SilentlyContinue |
    Sort-Object LastWriteTime -Descending | Select-Object -First 1
$logStart = if ($log) { $log.Length } else { 0 }
$probe = Start-Process $exe -ArgumentList @($Mode, $Initial) -PassThru -RedirectStandardOutput $result

if ($Mode.StartsWith("explorer")) {
    # The probe returns at once. What it asked for is either an Explorer window or the app: look
    # for the app's own command line, which the mod wrote in Explorer's place, and fall back to the
    # app's log because a single running instance makes the new process hand its path over and exit.
    $app = $null
    $deadline = (Get-Date).AddSeconds(10)
    while ((Get-Date) -lt $deadline) {
        $app = Get-CimInstance Win32_Process -Filter "Name='YetAnotherFileManager.exe'" |
            Where-Object { $_.CommandLine -like "*$Initial*" } |
            Select-Object -First 1

        if ($app) { break }
        Start-Sleep -Milliseconds 100
    }

    # A second launch forwards to the instance already running, which logs the path it was handed
    # and exits; that is still the mod doing its job. Only the lines written since the probe started
    # count, or an earlier mode's path would answer for this one.
    if (-not $app -and $log) {
        Start-Sleep -Milliseconds 700
        try {
            $stream = [IO.File]::Open($log.FullName, [IO.FileMode]::Open, [IO.FileAccess]::Read,
                [IO.FileShare]::ReadWrite)
            $stream.Seek($logStart, [IO.SeekOrigin]::Begin) | Out-Null
            $reader = [IO.StreamReader]::new($stream)
            $newText = $reader.ReadToEnd()
            $reader.Dispose()
            if ($newText -like "*arg: $Initial*" -or $newText -like "*Opening $Initial*") {
                $app = "log"
            }
        } catch {
            # The log is a convenience; a failure to read it leaves the process check as the answer.
        }
    }

    if ($app) {
        $detail = if ($app -is [string]) { "the running instance took the path" } else { "process $($app.ProcessId)" }
        Write-Host "PASS: the $Mode call started the app instead of File Explorer ($detail)."
    } elseif ($probe.HasExited) {
        Write-Host "FAIL: nothing opened the app; File Explorer was started."
        Write-Host "      Check that 'Open Explorer launches with the app' and 'Open folders with"
        Write-Host "      the app' are both on, and that the app can be found."
    } else {
        Write-Host "FAIL: the probe is still running, which no explorer mode does."
    }

    Start-Sleep -Milliseconds 800
    if (-not $probe.HasExited) {
        Stop-Process -Id $probe.Id -Force -ErrorAction SilentlyContinue
    }

    Write-Host "Probe result:"
    Get-Content $result | Select-Object -Last 2 | ForEach-Object { "  $_" }
    return
}

# The mod starts the app before the classic dialog would appear, so a few
# seconds are enough; the probe blocks either way.
$picker = $null
$deadline = (Get-Date).AddSeconds(10)
while ((Get-Date) -lt $deadline -and -not $probe.HasExited) {
    $picker = Get-CimInstance Win32_Process -Filter "Name='YetAnotherFileManager.exe'" |
        Where-Object { $_.CommandLine -like "*$flag*" } |
        Select-Object -First 1

    if ($picker) { break }
    Start-Sleep -Milliseconds 250
}

if ($picker) {
    Write-Host "PASS: the $Mode dialog was replaced (app process $($picker.ProcessId))."
} elseif ($probe.HasExited) {
    Write-Host "FAIL: the probe returned without a picker."
} else {
    Write-Host "FAIL: no '$flag' process appeared; the original dialog is showing."
    Write-Host "      Another mod that hooks the same dialog (for example"
    Write-Host "      'Modernize Folder Picker Dialog' for folder pickers) can win the race."
}

# Closing the picker makes the mod answer the caller with "cancelled", which is
# the path a user gets from the dialog's own Cancel button.
if ($picker) {
    Stop-Process -Id $picker.ProcessId -Force -ErrorAction SilentlyContinue
}

Start-Sleep -Milliseconds 800
if (-not $probe.HasExited) {
    Stop-Process -Id $probe.Id -Force -ErrorAction SilentlyContinue
}

Write-Host "Probe result:"
Get-Content $result | Select-Object -Last 2 | ForEach-Object { "  $_" }
