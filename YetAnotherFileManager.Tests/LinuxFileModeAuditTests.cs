using System.Diagnostics;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Linux filesystem behavior that only a Unix test host can exercise: copied permissions,
///     recursive chmod over symbolic links, and an open descriptor whose path was replaced.
/// </summary>
public sealed class LinuxFileModeAuditTests : IDisposable
{
    private readonly string _root = Path.Combine(Path.GetTempPath(), $"yafm-linux-fs-{Guid.NewGuid():N}");

    public LinuxFileModeAuditTests() => Directory.CreateDirectory(_root);

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    [Fact]
    public async Task Copy_preserves_unix_modes_of_files_and_directories()
    {
        if (!OperatingSystem.IsLinux())
            return;

        var source = Path.Combine(_root, "source");
        var target = Path.Combine(_root, "target");
        var sourceDir = Path.Combine(source, "scripts");
        var targetDir = Path.Combine(target, "place");
        Directory.CreateDirectory(sourceDir);
        Directory.CreateDirectory(targetDir);

        var script = Path.Combine(sourceDir, "run.sh");
        var secret = Path.Combine(sourceDir, "secret.txt");
        File.WriteAllText(script, "#!/bin/sh\n");
        File.WriteAllText(secret, "secret");

        var scriptMode = UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute |
                         UnixFileMode.GroupRead | UnixFileMode.GroupExecute | UnixFileMode.OtherRead |
                         UnixFileMode.OtherExecute;
        var secretMode = UnixFileMode.UserRead | UnixFileMode.UserWrite;
        var directoryMode = UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute |
                            UnixFileMode.GroupRead | UnixFileMode.GroupExecute;
        File.SetUnixFileMode(script, scriptMode);
        File.SetUnixFileMode(secret, secretMode);
        File.SetUnixFileMode(sourceDir, directoryMode);

        var copiedFolder = await FileTransfer.CopyQuietAsync(sourceDir, targetDir);
        Assert.NotNull(copiedFolder);
        Assert.Equal(directoryMode, File.GetUnixFileMode(copiedFolder!));
        Assert.Equal(scriptMode, File.GetUnixFileMode(Path.Combine(copiedFolder!, "run.sh")));
        Assert.Equal(secretMode, File.GetUnixFileMode(Path.Combine(copiedFolder!, "secret.txt")));

        var copiedFile = await FileTransfer.CopyQuietAsync(script, targetDir);
        Assert.NotNull(copiedFile);
        Assert.Equal(scriptMode, File.GetUnixFileMode(copiedFile!));
    }

    [Fact]
    public void Recursive_mode_change_does_not_walk_into_linked_folders()
    {
        if (!OperatingSystem.IsLinux())
            return;

        var tree = Path.Combine(_root, "tree");
        var outside = Path.Combine(_root, "outside");
        var sub = Path.Combine(tree, "sub");
        Directory.CreateDirectory(sub);
        Directory.CreateDirectory(outside);

        var inside = Path.Combine(tree, "inside.txt");
        var nested = Path.Combine(sub, "nested.txt");
        var keep = Path.Combine(outside, "keep.txt");
        File.WriteAllText(inside, "x");
        File.WriteAllText(nested, "x");
        File.WriteAllText(keep, "x");

        var before = UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.GroupRead;
        var wanted = UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute |
                     UnixFileMode.GroupRead | UnixFileMode.GroupExecute;
        File.SetUnixFileMode(keep, before);
        Directory.CreateSymbolicLink(Path.Combine(tree, "link"), outside);

        FileOperations.ApplyModeToTree(tree, (int)wanted);

        Assert.Equal(wanted, File.GetUnixFileMode(inside));
        Assert.Equal(wanted, File.GetUnixFileMode(nested));
        Assert.Equal(before, File.GetUnixFileMode(keep));
    }

    [Fact]
    public async Task An_open_deleted_file_does_not_mark_a_recreated_path_as_in_use()
    {
        if (!OperatingSystem.IsLinux() || !File.Exists("/bin/sh"))
            return;

        var path = Path.Combine(_root, "replaced.txt");
        var ready = Path.Combine(_root, "ready");
        await File.WriteAllTextAsync(path, "old");

        using var child = Process.Start(new ProcessStartInfo("/bin/sh")
        {
            UseShellExecute = false,
            CreateNoWindow = true,
            ArgumentList =
            {
                "-c",
                "exec 3<\"$1\"; echo ready > \"$2\"; sleep 60",
                "sh",
                path,
                ready
            }
        });

        Assert.NotNull(child);

        try
        {
            var deadline = DateTime.UtcNow.AddSeconds(10);
            while (!File.Exists(ready) && !child!.HasExited && DateTime.UtcNow < deadline)
                await Task.Delay(50);

            Assert.True(File.Exists(ready), "the child did not open the file");

            File.Delete(path);
            await File.WriteAllTextAsync(path, "new");

            var payload = await FileUsageService.CheckAsync([path]);
            Assert.Empty(payload.Entries);
        }
        finally
        {
            Try.Run(() =>
            {
                if (!child!.HasExited)
                    child.Kill(entireProcessTree: true);
            });
            Try.Run(() => child!.WaitForExit(5000));
        }
    }
}
