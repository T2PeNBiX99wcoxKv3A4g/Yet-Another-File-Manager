using System.Runtime.Versioning;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Pure Linux platform logic: desktop Exec quoting, systemd units, trash paths, URI lists and
///     icon selection. The tests that need real Unix path semantics return on other hosts.
/// </summary>
[SupportedOSPlatform("linux")]
public sealed class LinuxPlatformAuditTests
{
    [Theory]
    [InlineData("/opt/yafm", "/opt/yafm")]
    [InlineData("/opt/100%/yafm", "/opt/100%%/yafm")]
    [InlineData("/opt/a b/yafm", "\"/opt/a b/yafm\"")]
    [InlineData("/opt/a% b/yafm", "\"/opt/a%% b/yafm\"")]
    [InlineData("/opt/$x", "\"/opt/\\\\$x\"")]
    [InlineData("/opt/`x", "\"/opt/\\\\`x\"")]
    [InlineData("/opt/a\\b", "\"/opt/a\\\\\\\\b\"")]
    [InlineData("/opt/a\"b", "\"/opt/a\\\\\"b\"")]
    public void Desktop_exec_line_escapes_paths_per_specification(string path, string expected)
    {
        Assert.Equal(expected, LinuxAssociations.Executable(path));
        Assert.Equal(path, LinuxAssociations.DesktopExecutable(expected));
    }

    [Theory]
    [InlineData("\"/opt/My App/yafm\" %F", "/opt/My App/yafm")]
    [InlineData("/usr/bin/yafm %U", "/usr/bin/yafm")]
    [InlineData("\"/opt/a\\\\$b/yafm\" --flag", "/opt/a$b/yafm")]
    public void Desktop_exec_parser_handles_existing_entries(string value, string expected)
    {
        Assert.Equal(expected, LinuxAssociations.DesktopExecutable(value));
    }

    [Fact]
    public void Mimeapps_cleanup_removes_only_our_desktop_entry()
    {
        var root = Path.Combine(Path.GetTempPath(), $"yafm-mime-tests-{Guid.NewGuid():N}");
        Directory.CreateDirectory(root);
        var file = Path.Combine(root, "mimeapps.list");

        try
        {
            File.WriteAllLines(file,
            [
                "[Default Applications]",
                "application/zip=yafm-archive.desktop;org.kde.ark.desktop;",
                "inode/directory=org.kde.dolphin.desktop;",
                "",
                "[Added Associations]",
                "application/zip=org.kde.ark.desktop;yafm-archive.desktop;",
                "text/plain=gedit.desktop;"
            ]);

            Assert.True(LinuxAssociations.RemoveDesktopFromMimeApps(file, "application/zip", "yafm-archive.desktop"));

            var lines = File.ReadAllLines(file);
            Assert.Contains("application/zip=org.kde.ark.desktop;", lines);
            Assert.Contains("application/zip=org.kde.ark.desktop;", lines);
            Assert.Contains("inode/directory=org.kde.dolphin.desktop;", lines);
            Assert.Contains("text/plain=gedit.desktop;", lines);
            Assert.DoesNotContain(lines, line => line.StartsWith("application/zip=yafm-archive.desktop"));

            Assert.False(LinuxAssociations.RemoveDesktopFromMimeApps(file, "application/zip", "yafm-archive.desktop"));
        }
        finally
        {
            Try.Run(() => Directory.Delete(root, true));
        }
    }

    [Fact]
    public void Trash_record_names_reject_empty_and_traversal_names()
    {
        Assert.Null(RecycleBin.StoredPathName(".trashinfo"));
        Assert.Null(RecycleBin.StoredPathName("..trashinfo"));
        Assert.Null(RecycleBin.StoredPathName("...trashinfo"));
        Assert.Equal("report.txt", RecycleBin.StoredPathName("report.txt.trashinfo"));
        Assert.Equal("report.txt.2", RecycleBin.StoredPathName("report.txt.2.trashinfo"));
        Assert.Equal("file #%.txt", Uri.UnescapeDataString(RecycleBin.EscapeTrashPath("file #%.txt")));
        Assert.Equal("a%20b/c%23d%25e.txt", RecycleBin.EscapeTrashPath("a b/c#d%e.txt"));
    }

    [Fact]
    public void Trash_paths_are_relative_on_volume_trash_and_resolve_against_the_mount()
    {
        if (!OperatingSystem.IsLinux())
            return;

        var mount = Path.Combine(Path.GetTempPath(), $"yafm-trash-tests-{Guid.NewGuid():N}");
        var source = Path.Combine(mount, "dir", "file #%.txt");
        var root = Path.Combine(mount, $".Trash-{Environment.UserName}");

        try
        {
            Directory.CreateDirectory(mount);

            var value = RecycleBin.TrashPathValue(root, source);
            Assert.Equal("dir/file%20%23%25.txt", value);
            Assert.Equal(source, RecycleBin.TrashOriginalPath(root, value));

            var shared = Path.Combine(mount, ".Trash", "1000");
            Assert.Equal("dir/file%20%23%25.txt", RecycleBin.TrashPathValue(shared, source));
            Assert.Equal(source, RecycleBin.TrashOriginalPath(shared, "dir/file%20%23%25.txt"));

            Assert.Null(RecycleBin.TrashOriginalPath(root, "../../etc/passwd"));
            Assert.Equal("/tmp/x", RecycleBin.TrashOriginalPath(root, "%2Ftmp%2Fx"));
        }
        finally
        {
            Try.Run(() => Directory.Delete(mount, true));
        }
    }

    [Fact]
    public void Systemd_unit_quotes_paths_and_parses_back_to_the_executable()
    {
        const string executable = "/opt/100%/My App/yafm";
        var unit = StartupService.BuildSystemdUnit(executable);

        Assert.Contains("ExecStart=\"/opt/100%%/My App/yafm\" --autostart", unit);
        Assert.Contains($"WorkingDirectory={StartupService.SystemdPath(Path.GetDirectoryName(executable)!)}", unit);
        Assert.DoesNotContain("WorkingDirectory=\"", unit);

        var line = unit.Split('\n').First(item => item.StartsWith("ExecStart=", StringComparison.Ordinal));
        var (parsed, arguments) = StartupService.ParseSystemdExecStart(line);
        Assert.Equal(executable, parsed);
        Assert.Equal(["--autostart"], arguments);

        const string special = "/opt/a b/$HOME/`q\\b\"d";
        var encoded = StartupService.SystemdArgument(special);
        Assert.Equal(special, StartupService.ParseSystemdExecStart($"ExecStart={encoded} --autostart").Executable);
    }

    [Fact]
    public void Clipboard_effect_header_is_recognized()
    {
        Assert.Equal("cut", LinuxClipboard.ParseEffect("cut\nfile:///tmp/a\r\n"));
        Assert.Equal("copy", LinuxClipboard.ParseEffect("copy\r\nfile:///tmp/a\r\n"));
        Assert.Null(LinuxClipboard.ParseEffect(null));
        Assert.Null(LinuxClipboard.ParseEffect(""));
        Assert.Null(LinuxClipboard.ParseEffect("move\nfile:///tmp/a\n"));
    }

    [Fact]
    public void Clipboard_uri_list_round_trips_special_file_names()
    {
        if (!OperatingSystem.IsLinux())
            return;

        var root = Path.Combine(Path.GetTempPath(), $"yafm-clip-tests-{Guid.NewGuid():N}");
        Directory.CreateDirectory(root);

        try
        {
            var paths = new[]
            {
                Path.Combine(root, "plain.txt"),
                Path.Combine(root, "with space #hash %percent.txt"),
                Path.Combine(root, "ünïcode.txt")
            };

            foreach (var path in paths)
                File.WriteAllText(path, "x");

            var uriList = string.Join("\r\n", paths.Select(path => new Uri(path).AbsoluteUri)) + "\r\n";
            var parsed = LinuxClipboard.Parse(uriList);

            Assert.Equal(paths, parsed);
        }
        finally
        {
            Try.Run(() => Directory.Delete(root, true));
        }
    }

    [Fact]
    public void Icon_size_directories_are_scored_by_width()
    {
        var small = LinuxIcons.Score("/usr/share/icons/hicolor/32x32/apps/foo.png", false, false);
        var large = LinuxIcons.Score("/usr/share/icons/hicolor/48x48/apps/foo.png", false, true);
        var huge = LinuxIcons.Score("/usr/share/icons/hicolor/256x256/apps/foo.png", false, false);

        Assert.True(small < huge);
        Assert.True(large < huge);
    }

    [Fact]
    public void Mount_paths_unescape_the_four_octal_escapes()
    {
        if (!OperatingSystem.IsLinux())
            return;

        Assert.Equal("/media/My Drive", PathProperties.SimplifyMountPath("/media/My\\040Drive"));
        Assert.Equal("/mnt/a\tb", PathProperties.SimplifyMountPath("/mnt/a\\011b"));
        Assert.Equal("/mnt/a\nb", PathProperties.SimplifyMountPath("/mnt/a\\012b"));
        Assert.Equal("/mnt/a\\b", PathProperties.SimplifyMountPath("/mnt/a\\134b"));
    }
}
