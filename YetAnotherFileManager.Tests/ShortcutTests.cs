using Photino.NET;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     "Create shortcut" writes a real shell link, so the test reads it back through the same
///     native reader the listing uses instead of trusting the file's name.
/// </summary>
public sealed class ShortcutTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-shortcut-tests", Guid.NewGuid().ToString("N"));

    public ShortcutTests() => Directory.CreateDirectory(_root);

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    [Fact]
    public async Task A_shortcut_is_written_beside_its_target_and_points_at_it()
    {
        if (!OperatingSystem.IsWindows()) return;

        var folder = Path.Combine(_root, "folder");
        Directory.CreateDirectory(folder);

        var target = Path.Combine(folder, "tool.exe");
        await File.WriteAllBytesAsync(target, new byte[64]);

        var result = await FileOperations.NewShortcutAsync(target);

        Assert.True(result.Ok, result.Error);
        Assert.False(string.IsNullOrEmpty(result.Path));
        Assert.True(File.Exists(result.Path));
        Assert.EndsWith(".lnk", result.Path!, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("tool.exe", Path.GetFileName(result.Path), StringComparison.OrdinalIgnoreCase);
        Assert.Equal(target, PhotinoShortcut.ReadTarget(result.Path));
    }
}
