using System.Diagnostics;
using System.Text.Json;
using Xunit;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The backend behind <c>fs.inuse</c>. Positive cases hold files open in a child process so the
///     tests control when the lock appears and disappears; this process is reported too.
/// </summary>
public sealed class FileUsageTests : IDisposable
{
    private readonly string _root = Path.Combine(Path.GetTempPath(), $"yafm-inuse-{Guid.NewGuid():N}");

    public FileUsageTests() => Directory.CreateDirectory(_root);

    public void Dispose()
    {
        if (Directory.Exists(_root))
            Directory.Delete(_root, true);
    }

    [Fact]
    public void The_rpc_shapes_serialize_with_the_expected_names()
    {
        var request = JsonSerializer.Deserialize("""{"paths":["C:\\a.txt"]}""", AppJsonContext.Default.InUseRequest);
        Assert.Equal(["C:\\a.txt"], request?.Paths);

        var payload = new InUsePayload([
            new InUseEntry("C:\\a.txt", false, [new RunningProgram("app", 123, "C:\\app.exe")])
        ]);

        Assert.Equal(
            """{"entries":[{"path":"C:\\a.txt","directory":false,"processes":[{"name":"app","id":123,"path":"C:\\app.exe"}]}]}""",
            JsonSerializer.Serialize(payload, AppJsonContext.Default.InUsePayload));
    }

    [Fact]
    public async Task Missing_and_blank_paths_are_ignored()
    {
        var payload = await FileUsageService.CheckAsync(
            [Path.Combine(_root, "missing.txt"), "", "   "]);

        Assert.Empty(payload.Entries);
    }

    [Fact]
    public async Task A_file_held_by_this_process_is_reported_for_this_process()
    {
        var file = Path.Combine(_root, "self.txt");
        await File.WriteAllTextAsync(file, "x");
        await using var stream = new FileStream(file, FileMode.Open, FileAccess.Read, FileShare.None);

        var payload = await FileUsageService.CheckAsync([file]);

        var entry = Assert.Single(payload.Entries);
        Assert.Equal(file, entry.Path);
        Assert.False(entry.Directory);
        var holder = Assert.Single(entry.Processes);
        Assert.Equal(Environment.ProcessId, holder.Id);
        Assert.NotEmpty(holder.Name);
    }

    [Fact]
    public async Task The_running_executable_and_its_folder_are_reported_for_this_process()
    {
        var exe = Environment.ProcessPath;
        if (string.IsNullOrEmpty(exe) || !File.Exists(exe))
            return;

        var folder = Path.GetDirectoryName(exe);
        if (string.IsNullOrEmpty(folder))
            return;

        var payload = await FileUsageService.CheckAsync([exe, folder]);

        var exeEntry = Assert.Single(payload.Entries, entry => entry.Path == exe);
        Assert.False(exeEntry.Directory);
        Assert.Contains(exeEntry.Processes, process => process.Id == Environment.ProcessId);

        var folderEntry = Assert.Single(payload.Entries, entry => entry.Path == folder);
        Assert.True(folderEntry.Directory);
        Assert.Contains(folderEntry.Processes, process => process.Id == Environment.ProcessId);
    }

    [Fact]
    public async Task A_locked_file_is_reported_for_its_child_holder_with_the_exact_input_path()
    {
        var file = Path.Combine(_root, "locked.txt");
        await File.WriteAllTextAsync(file, "x");
        using var child = LockChild.Start(file);
        if (child is null)
            return;

        var payload = await WaitForAsync([file, file, "  "], entries => entries.Any(entry => entry.Path == file));

        var entry = Assert.Single(payload.Entries);
        Assert.Equal(file, entry.Path);
        Assert.False(entry.Directory);
        var holder = Assert.Single(entry.Processes);
        Assert.Equal(child.Id, holder.Id);
        Assert.NotEmpty(holder.Name);
    }

    [Fact]
    public async Task A_batch_keeps_each_file_with_its_own_holder()
    {
        var first = Path.Combine(_root, "first.txt");
        var second = Path.Combine(_root, "second.txt");
        await File.WriteAllTextAsync(first, "1");
        await File.WriteAllTextAsync(second, "2");
        using var firstChild = LockChild.Start(first);
        using var secondChild = LockChild.Start(second);
        if (firstChild is null || secondChild is null)
            return;

        var payload = await WaitForAsync([first, second], entries =>
            entries.Any(entry => entry.Path == first)
            && entries.Any(entry => entry.Path == second));

        Assert.Equal(2, payload.Entries.Count);

        var firstEntry = Assert.Single(payload.Entries, entry => entry.Path == first);
        var secondEntry = Assert.Single(payload.Entries, entry => entry.Path == second);
        Assert.Equal(firstChild.Id, Assert.Single(firstEntry.Processes).Id);
        Assert.Equal(secondChild.Id, Assert.Single(secondEntry.Processes).Id);
    }

    [Fact]
    public async Task A_folder_reports_a_lock_held_by_one_of_its_children()
    {
        var folder = Path.Combine(_root, "folder");
        Directory.CreateDirectory(folder);
        var childFile = Path.Combine(folder, "inside.txt");
        await File.WriteAllTextAsync(childFile, "x");
        using var child = LockChild.Start(childFile);
        if (child is null)
            return;

        var payload = await WaitForAsync([folder], entries => entries.Any(entry => entry.Path == folder));

        var entry = Assert.Single(payload.Entries);
        Assert.Equal(folder, entry.Path);
        Assert.True(entry.Directory);
        var holder = Assert.Single(entry.Processes);
        Assert.Equal(child.Id, holder.Id);
    }

    [Fact]
    public async Task An_unlocked_folder_is_not_reported()
    {
        var folder = Path.Combine(_root, "idle");
        Directory.CreateDirectory(folder);
        var file = Path.Combine(folder, "idle.txt");
        await File.WriteAllTextAsync(file, "x");

        var payload = await FileUsageService.CheckAsync([folder, file]);

        Assert.Empty(payload.Entries);
    }

    private static async Task<InUsePayload> WaitForAsync(IReadOnlyList<string> paths,
        Func<List<InUseEntry>, bool> done, int timeoutMs = 5000)
    {
        var deadline = DateTime.UtcNow.AddMilliseconds(timeoutMs);
        InUsePayload payload;

        do
        {
            payload = await FileUsageService.CheckAsync(paths);
            if (done(payload.Entries))
                return payload;
            await Task.Delay(100);
        } while (DateTime.UtcNow < deadline);

        return payload;
    }

    /// <summary>A child process that holds one file open without sharing it, and exits on dispose.</summary>
    private sealed class LockChild : IDisposable
    {
        private readonly Process _process;

        private LockChild(Process process) => _process = process;

        public int Id => _process.Id;

        public static LockChild? Start(string file)
        {
            var ready = Path.Combine(Path.GetTempPath(), $"yafm-ready-{Guid.NewGuid():N}");
            var info = CreateStartInfo(file, ready);
            if (info is null)
                return null;

            Process? process;

            try
            {
                process = Process.Start(info);
            }
            catch (Exception)
            {
                return null;
            }

            if (process is null)
                return null;

            var deadline = DateTime.UtcNow.AddSeconds(10);
            while (!File.Exists(ready) && !process.HasExited && DateTime.UtcNow < deadline)
                Thread.Sleep(50);

            var started = File.Exists(ready);
            TryDelete(ready);

            if (!started)
            {
                Stop(process);
                return null;
            }

            return new LockChild(process);
        }

        private static ProcessStartInfo? CreateStartInfo(string file, string ready)
        {
            ProcessStartInfo info;

            if (OperatingSystem.IsWindows())
            {
                var powershell = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.System),
                    "WindowsPowerShell", "v1.0", "powershell.exe");
                if (!File.Exists(powershell))
                    return null;

                info = new ProcessStartInfo(powershell)
                {
                    UseShellExecute = false,
                    CreateNoWindow = true
                };
                info.ArgumentList.Add("-NoProfile");
                info.ArgumentList.Add("-NonInteractive");
                info.ArgumentList.Add("-Command");
                info.ArgumentList.Add(
                    $"$f=[System.IO.File]::Open('{Escape(file)}','Open','Read','None'); " +
                    $"Set-Content -LiteralPath '{Escape(ready)}' -Value ready; Start-Sleep -Seconds 60");
            }
            else if (OperatingSystem.IsLinux())
            {
                if (!File.Exists("/bin/sh"))
                    return null;

                info = new ProcessStartInfo("/bin/sh")
                {
                    UseShellExecute = false,
                    CreateNoWindow = true
                };
                info.ArgumentList.Add("-c");
                info.ArgumentList.Add("exec 3<\"$1\"; echo ready > \"$2\"; sleep 60");
                info.ArgumentList.Add("sh");
                info.ArgumentList.Add(file);
                info.ArgumentList.Add(ready);
            }
            else
            {
                return null;
            }

            return info;
        }

        private static string Escape(string value) => value.Replace("'", "''");

        private static void TryDelete(string path)
        {
            try
            {
                File.Delete(path);
            }
            catch (Exception)
            {
                // A leftover ready marker in the temp folder is harmless.
            }
        }

        private static void Stop(Process process)
        {
            try
            {
                if (!process.HasExited)
                    process.Kill(entireProcessTree: true);
            }
            catch (Exception)
            {
                // The child may have already exited.
            }

            try
            {
                process.WaitForExit(5000);
            }
            catch (Exception)
            {
                // Nothing else to clean up.
            }

            process.Dispose();
        }

        public void Dispose() => Stop(_process);
    }
}
