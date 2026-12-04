using System.Diagnostics;

namespace YetAnotherFileManager.Interop;

/// <summary>
///     Runs a program that the shell has to start, such as an elevated copy of this app.
/// </summary>
/// <remarks>
///     The .NET 11 helpers and shell execution do not mix. <c>Process.Run</c>, <c>RunAsync</c>,
///     <c>StartAndForget</c> and <c>RunAndCaptureText</c> refuse <c>UseShellExecute</c>: the shell may
///     hand the request to a running program and create no process, so it could return neither a
///     handle nor an exit code. <c>Process.Run</c> and <c>StartAndForget</c> also refuse the
///     <c>RedirectStandard*</c> and <c>Standard*Encoding</c> properties, while
///     <c>RunAndCaptureText</c> requires both streams to be redirected. The elevation verb needs the
///     shell, so an elevated helper is started with <c>Process.Start</c>, which may answer null, and
///     waited on here.
/// </remarks>
internal static class ProcessRunner
{
    /// <summary>Starts the process and waits for it; null when the shell created no process.</summary>
    public static async Task<int?> RunAsync(ProcessStartInfo start)
    {
        using var process = Process.Start(start);
        if (process is null)
            return null;

        await process.WaitForExitAsync();
        return process.ExitCode;
    }
}
