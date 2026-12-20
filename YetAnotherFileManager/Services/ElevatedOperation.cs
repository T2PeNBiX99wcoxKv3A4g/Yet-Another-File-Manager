using System.ComponentModel;
using System.Diagnostics;
using System.Runtime.Versioning;
using System.Text.Json;
using PhotinoNetUtils;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Runs a file operation in a short-lived elevated copy of the app when a folder refuses the
///     current user. The work stays in the app's own services, so conflict naming, the recycle bin
///     record and the speed are the same as for any other folder; only the token changes.
/// </summary>
internal static class ElevatedOperation
{
    private const int ErrorCancelledByUser = 1223;

    /// <summary>True inside the elevated copy, so nothing tries to elevate again.</summary>
    public static bool IsHelper { get; private set; }

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> CopyAsync(string[] sources, string target, bool move,
        Action<ElevatedOperationProgress>? onProgress = null, CancellationToken cancellationToken = default) =>
        RunAsync(new ElevatedOperationRequest("copy", sources, target, Move: move), onProgress, cancellationToken);

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> DeleteAsync(string[] paths, bool permanent,
        Action<ElevatedOperationProgress>? onProgress = null, CancellationToken cancellationToken = default) =>
        RunAsync(new ElevatedOperationRequest("delete", paths, Permanent: permanent), onProgress,
            cancellationToken);

    /// <summary>Permanently deletes recycle-bin records with the administrator token.</summary>
    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> DeleteRecycleAsync(string[] ids,
        Action<ElevatedOperationProgress>? onProgress = null, CancellationToken cancellationToken = default) =>
        RunAsync(new ElevatedOperationRequest("deleteRecycle", ids), onProgress, cancellationToken);

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> ExtractArchiveAsync(string archive, string target, int codePage,
        string? password, Action<ElevatedOperationProgress>? onProgress = null,
        CancellationToken cancellationToken = default) =>
        RunAsync(new ElevatedOperationRequest("extractArchive", [archive], target, CodePage: codePage,
            Password: password), onProgress, cancellationToken);

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> RenameAsync(string path, string name) =>
        RunAsync(new ElevatedOperationRequest("rename", [path], Name: name));

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> MoveToAsync(string source, string destination) =>
        RunAsync(new ElevatedOperationRequest("moveTo", [source], destination));

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> NewFolderAtAsync(string path) =>
        RunAsync(new ElevatedOperationRequest("newFolderAt", [], path));

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> NewFileAtAsync(string path) =>
        RunAsync(new ElevatedOperationRequest("newFileAt", [], path));

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> RestoreRecycleAsync(string[] ids)
    {
        var home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        var sid = Try.Run(() => System.Security.Principal.WindowsIdentity.GetCurrent().User?.Value).GetOrNull();
        return RunAsync(new ElevatedOperationRequest("restoreRecycle", ids, UserProfile: home, UserSid: sid));
    }

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> NewFolderAsync(string directory, bool caseSensitive) =>
        RunAsync(new ElevatedOperationRequest("newFolder", [], directory, CaseSensitive: caseSensitive));

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> NewFileAsync(string directory, string? extension) =>
        RunAsync(new ElevatedOperationRequest("newFile", [], directory, Extension: extension));

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> NewShortcutAsync(string target, string directory) =>
        RunAsync(new ElevatedOperationRequest("shortcut", [target], directory));

    [SupportedOSPlatform("windows")]
    public static Task<ElevatedOperationResult> WriteFileAsync(string source, string directory, string name) =>
        RunAsync(new ElevatedOperationRequest("writeFile", [source], directory, name));

    [SupportedOSPlatform("windows")]
    private static async Task<ElevatedOperationResult> RunAsync(ElevatedOperationRequest request,
        Action<ElevatedOperationProgress>? onProgress = null, CancellationToken cancellationToken = default)
    {
        if (!OperatingSystem.IsWindows())
            return Failed("Elevation is only available on Windows.");

        if (Environment.ProcessPath is not { Length: > 0 } executable)
            return Failed("The executable path is unknown.");

        var id = Guid.NewGuid().ToString("N");

        // The window explains what was blocked and asks before Windows raises its own consent
        // prompt; a delete that silently turns into a UAC dialog is a surprise nobody wants.
        var target = request.Paths.FirstOrDefault() ?? request.Target ?? request.Name ?? "";
        if (!await ElevationPrompt.AskAsync(request.Kind, target))
            return Denied();

        var requestPath = Path.Combine(Constants.TempDirectory, $"yafm-op-{id}.json");
        var resultPath = Path.Combine(Constants.TempDirectory, $"yafm-op-{id}.result.json");
        var progressPath = Path.Combine(Constants.TempDirectory, $"yafm-op-{id}.progress.json");
        var cancelPath = Path.Combine(Constants.TempDirectory, $"yafm-op-{id}.cancel");
        request = request with { ProgressPath = progressPath, CancelPath = cancelPath };

        using var stop = new CancellationTokenSource();
        Task? poll = null;

        // A signed helper cannot receive a message, so stopping is a file it polls: that lets it
        // finish the entry it is on instead of leaving a tree half unlinked.
        using var registration = cancellationToken.Register(() =>
            Try.Run(() => File.WriteAllText(cancelPath, "")));

        try
        {
            await File.WriteAllTextAsync(requestPath,
                JsonSerializer.Serialize(request, AppJsonContext.Default.ElevatedOperationRequest));

            poll = onProgress is null ? null : PollAsync(progressPath, onProgress, stop.Token);

            var start = new ProcessStartInfo(executable)
            {
                UseShellExecute = true,
                Verb = "runas",
                CreateNoWindow = true
            };

            start.ArgumentList.Add(Constants.ElevatedOperationArgument);
            start.ArgumentList.Add(requestPath);
            start.ArgumentList.Add(resultPath);

            await ProcessRunner.RunAsync(start);

            if (!File.Exists(resultPath))
                return Denied();

            cancellationToken.ThrowIfCancellationRequested();

            return JsonSerializer.Deserialize(await File.ReadAllTextAsync(resultPath),
                       AppJsonContext.Default.ElevatedOperationResult)
                   ?? Failed("The elevated copy returned nothing.");
        }
        catch (Win32Exception exception) when (exception.NativeErrorCode == ErrorCancelledByUser)
        {
            return Denied();
        }
        catch (OperationCanceledException)
        {
            throw;
        }
        catch (Exception exception)
        {
            Log.Warning(exception, "Could not run the elevated file operation");
            return Failed(exception.Message);
        }
        finally
        {
            stop.Cancel();

            if (poll is not null)
                await poll;

            Try.Run(() => File.Delete(requestPath));
            Try.Run(() => File.Delete(resultPath));
            Try.Run(() => File.Delete(progressPath));
            Try.Run(() => File.Delete(cancelPath));
        }
    }

    /// <summary>Copies the running task of the elevated copy into the window's status row.</summary>
    [SupportedOSPlatform("windows")]
    private static async Task PollAsync(string path, Action<ElevatedOperationProgress> report,
        CancellationToken cancellationToken)
    {
        while (!cancellationToken.IsCancellationRequested)
        {
            Try.Run(() =>
            {
                if (!File.Exists(path))
                    return;

                var progress = JsonSerializer.Deserialize(File.ReadAllText(path),
                    AppJsonContext.Default.ElevatedOperationProgress);

                if (progress is not null)
                    report(progress);
            });

            try
            {
                await Task.Delay(200, cancellationToken);
            }
            catch (OperationCanceledException)
            {
                return;
            }
        }
    }

    /// <summary>Runs one request in this already elevated process and writes its answer for the window.</summary>
    [SupportedOSPlatform("windows")]
    public static int RunHelper(string[] args)
    {
        var index = Array.IndexOf(args, Constants.ElevatedOperationArgument);
        if (index < 0 || index + 2 >= args.Length)
            return 2;

        IsHelper = true;
        Program.ConfigureLogging("elevated");
        SettingsService.Instance.LoadAsync().GetAwaiter().GetResult();

        var requestPath = args[index + 1];
        var resultPath = args[index + 2];

        try
        {
            var request = JsonSerializer.Deserialize(File.ReadAllText(requestPath),
                AppJsonContext.Default.ElevatedOperationRequest);

            if (request is null)
                return 2;

            using var timer = request.ProgressPath is { Length: > 0 } progressPath
                ? new Timer(_ => WriteProgress(progressPath), null, 0, 200)
                : null;

            // The waiting window cannot hand this process a cancellation token; it writes the file
            // instead, and every long step of the work checks the token this produces.
            using var cancellation = new CancellationTokenSource();
            using var cancelTimer = request.CancelPath is { Length: > 0 } cancelPath
                ? new Timer(_ =>
                {
                    if (File.Exists(cancelPath))
                        Try.Run(cancellation.Cancel);
                }, null, 0, 200)
                : null;

            var result = Execute(request, cancellation.Token);
            File.WriteAllText(resultPath,
                JsonSerializer.Serialize(result, AppJsonContext.Default.ElevatedOperationResult));

            return result.Ok ? 0 : 1;
        }
        catch (Exception exception)
        {
            Log.Warning(exception, "The elevated file operation failed");
            Try.Run(() => File.WriteAllText(resultPath,
                JsonSerializer.Serialize(Failed(exception.Message, Archives.StatusOf(exception)),
                    AppJsonContext.Default.ElevatedOperationResult)));
            return 1;
        }
    }

    [SupportedOSPlatform("windows")]
    private static ElevatedOperationResult Execute(ElevatedOperationRequest request, CancellationToken token)
    {        switch (request.Kind)
        {
            case "copy":
            {
                var (ok, error, created, cancelled) = FileTransfer
                    .RunAsync(request.Paths, request.Target!, request.Move, cancellationToken: token)
                    .GetAwaiter().GetResult();

                if (cancelled)
                    throw new OperationCanceledException(token);

                return new(ok, error, [.. created], null);
            }

            case "delete":
            {
                var payload = FileOperations.DeleteAsync(request.Paths, request.Permanent,
                        cancellationToken: token)
                    .GetAwaiter().GetResult();

                return new(payload.Ok, payload.Error, [], null);
            }

            case "deleteRecycle":
            {
                var failed = new List<string>();

                foreach (var id in request.Paths)
                {
                    token.ThrowIfCancellationRequested();

                    if (!RecycleBin.Delete(id))
                        failed.Add(id);
                }

                return failed.Count == 0
                    ? new(true, null, [], null)
                    : new(false,
                        $"{Localization.Get("some_items_could_not_be_deleted")} {string.Join("; ", failed)}",
                        [.. failed], null, [.. failed]);
            }

            case "rename":
            {
                var payload = FileOperations.RenameAsync(request.Paths[0], request.Name!)
                    .GetAwaiter().GetResult();

                return new(payload.Ok, payload.Error, [], payload.Path);
            }

            case "newFolder":
            {
                var payload = FileOperations.NewFolderAsync(request.Target!, request.CaseSensitive)
                    .GetAwaiter().GetResult();

                return new(payload.Ok, payload.Error, [], payload.Path);
            }

            case "newFile":
            {
                var payload = FileOperations.NewFileAsync(request.Target!, request.Extension)
                    .GetAwaiter().GetResult();

                return new(payload.Ok, payload.Error, [], payload.Path);
            }

            case "shortcut":
            {
                var payload = FileOperations.NewShortcutAsync(request.Paths[0], request.Target)
                    .GetAwaiter().GetResult();

                return new(payload.Ok, payload.Error, [], payload.Path);
            }

            case "writeFile":
            {
                var path = Path.Combine(request.Target!, request.Name!);
                File.WriteAllBytes(path, File.ReadAllBytes(request.Paths[0]));
                return new(true, null, [path], path);
            }

            case "moveTo":
            {
                if (Directory.Exists(request.Paths[0]))
                    Directory.Move(request.Paths[0], request.Target!);
                else
                    File.Move(request.Paths[0], request.Target!);

                return new(true, null, [request.Target!], request.Target);
            }

            case "newFolderAt":
            {
                Directory.CreateDirectory(request.Target!);
                return new(true, null, [request.Target!], request.Target);
            }

            case "newFileAt":
            {
                using (File.Create(request.Target!))
                {
                    // The redo of a new file only needs the empty placeholder.
                }

                return new(true, null, [request.Target!], request.Target);
            }

            case "restoreRecycle":
            {
                RecycleBin.RestoreContext = (request.UserProfile, request.UserSid);
                try
                {
                    var failed = new List<string>();
                    var restored = new List<string>();

                    foreach (var id in request.Paths)
                    {
                        token.ThrowIfCancellationRequested();

                        if (RecycleBin.RestoreTo(id, out var destination))
                        {
                            if (destination is { Length: > 0 })
                                restored.Add(destination);
                        }
                        else
                            failed.Add(id);
                    }

                    return failed.Count == 0
                        ? new(true, null, [], null, Restored: [.. restored])
                        : new(false, "Windows could not restore the deleted items.", [], null,
                            Failed: [.. failed], Restored: [.. restored]);
                }
                finally
                {
                    RecycleBin.RestoreContext = null;
                }
            }

            case "extractArchive":
            {
                var taskId = TaskCenter.Instance.Start("extract",
                    string.Format(Localization.Get("extract_named_item"), Path.GetFileName(request.Paths[0])));

                try
                {
                    Archives.Extract(request.Paths[0], request.Target!, request.CodePage ?? 0,
                        request.Password, token,
                        progress => TaskCenter.Instance.Report(taskId, 0, 0, progress.Done, progress.Total));
                    TaskCenter.Instance.Complete(taskId);
                    return new(true, null, [], null);
                }
                catch (OperationCanceledException)
                {
                    TaskCenter.Instance.Dismiss(taskId);
                    throw;
                }
                catch (Exception)
                {
                    TaskCenter.Instance.Fail(taskId, Localization.Get("could_not_extract_the_archive"));
                    throw;
                }
            }

            default:
                return Failed($"Unknown operation: {request.Kind}");
        }
    }

    /// <summary>Writes the running task so the window's status row can follow the helper.</summary>
    [SupportedOSPlatform("windows")]
    private static void WriteProgress(string path)
    {
        var running = TaskCenter.Instance.Snapshot().FirstOrDefault(task => task.State == "running");

        // Nothing running (or nothing measured yet) means there is no progress to report; writing
        // zeros would wipe the totals the waiting window already holds.
        if (running is null
            || running.Done == 0 && running.Total == 0
            && running.BytesDone == 0 && running.BytesTotal == 0)
            return;

        var progress = new ElevatedOperationProgress(running.Done, running.Total, running.BytesDone,
            running.BytesTotal, running.Label);

        Try.Run(() => File.WriteAllText(path,
            JsonSerializer.Serialize(progress, AppJsonContext.Default.ElevatedOperationProgress)));
    }

    private static ElevatedOperationResult Denied() =>
        Failed(Localization.Get("administrator_rights_are_required_to_change_this_folder"));

    private static ElevatedOperationResult Failed(string error, string? status = null) =>
        new(false, error, [], null, ErrorStatus: status);
}
