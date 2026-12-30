using System.Diagnostics;
using System.Runtime.Versioning;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The Linux file clipboard: <c>text/uri-list</c> written through <c>wl-copy</c> on Wayland, or
///     <c>xclip</c> on X11. Klipper already owns the selection on KDE; asking the command-line client
///     is what makes the files available to other file managers as well.
/// </summary>
[SupportedOSPlatform("linux")]
internal static class LinuxClipboard
{
    private static readonly (string Command, string[] Arguments)[] Readers =
    [
        ("wl-paste", ["--no-newline", "--type", "text/uri-list"]),
        ("xclip", ["-selection", "clipboard", "-t", "text/uri-list", "-o"])
    ];

    /// <summary>Puts the paths on the clipboard as <c>file://</c> URIs.</summary>
    public static bool WriteFiles(IReadOnlyList<string> paths)
    {
        var value = string.Join("\r\n", paths.Select(path => new Uri(path).AbsoluteUri)) + "\r\n";

        return RunWithInput("wl-copy", ["--type", "text/uri-list"], value)
               || RunWithInput("xclip", ["-selection", "clipboard", "-t", "text/uri-list", "-in"], value);
    }

    /// <summary>Reads the file list, or reports that no clipboard client could answer.</summary>
    public static (List<string> Paths, bool Read) ReadFiles()
    {
        foreach (var (command, arguments) in Readers)
            if (Run(command, arguments) is { } output)
                return (Parse(output), true);

        return ([], false);
    }

    /// <summary>Drops the selection after a cut was pasted, so it cannot be pasted twice.</summary>
    public static void Clear()
    {
        // An empty URI list replaces the files; wl-copy's --clear only drops the owner, and Klipper
        // then keeps serving the last file list to the next paste.
        if (RunWithInput("wl-copy", ["--type", "text/uri-list"], ""))
            return;

        _ = RunWithInput("xclip", ["-selection", "clipboard", "-t", "text/uri-list", "-in"], "");
    }

    /// <summary>Whether the clipboard offers plain text.</summary>
    public static bool HasText() =>
        Types().Any(type => type.StartsWith("text/plain", StringComparison.OrdinalIgnoreCase)
                            || type is "UTF8_STRING" or "STRING");

    /// <summary>Whether the clipboard offers a PNG image.</summary>
    public static bool HasImage() => Types().Any(type =>
        string.Equals(type, "image/png", StringComparison.OrdinalIgnoreCase));

    /// <summary>Reads the clipboard's text, or null when it has none.</summary>
    public static string? ReadText()
    {
        foreach (var (command, arguments) in new[]
                 {
                     ("wl-paste", new[]
                     {
                         "--no-newline"
                     }),
                     ("xclip", new[]
                     {
                         "-selection", "clipboard", "-o"
                     })
                 })
            if (Run(command, arguments) is { Length: > 0 } text)
                return text;

        return null;
    }

    /// <summary>Reads the clipboard's image as PNG bytes, or null when it has none.</summary>
    public static byte[]? ReadImagePng() =>
        RunBytes("wl-paste", ["--no-newline", "--type", "image/png"])
        ?? RunBytes("xclip", ["-selection", "clipboard", "-t", "image/png", "-o"]);

    /// <summary>Puts PNG bytes on the clipboard as <c>image/png</c>.</summary>
    public static bool WriteImagePng(byte[] png) =>
        RunBytesWithInput("wl-copy", ["--type", "image/png"], png)
        || RunBytesWithInput("xclip", ["-selection", "clipboard", "-t", "image/png", "-in"], png);

    private static string[] Types()
    {
        var types = Run("wl-paste", ["--list-types"])
                    ?? Run("xclip", ["-selection", "clipboard", "-t", "TARGETS", "-o"]);

        return types?.Split('\n', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries) ?? [];
    }

    /// <summary>
    ///     The effect an outside file manager advertised for its clipboard, when the desktop standard
    ///     <c>x-special/gnome-copied-files</c> format is present. Null when there is none.
    /// </summary>
    public static string? ReadEffect() =>
        ParseEffect(Run("wl-paste", ["--no-newline", "--type", "x-special/gnome-copied-files"])
                    ?? Run("xclip", ["-selection", "clipboard", "-t", "x-special/gnome-copied-files", "-o"]));

    internal static string? ParseEffect(string? value)
    {
        var header = value?.Split('\n', 2)[0].Trim();
        return header is "cut" or "copy" ? header : null;
    }

    /// <summary>The value compared with a later read, to tell a cut made here from an outside copy.</summary>
    public static string Signature(IReadOnlyList<string> paths) => string.Join('\n', paths);

    internal static List<string> Parse(string value)
    {
        var paths = new List<string>();

        foreach (var raw in value.Split('\n'))
        {
            var line = raw.Trim().TrimEnd('\r');
            if (line.Length == 0 || line.StartsWith('#'))
                continue;

            if (!Uri.TryCreate(line, UriKind.Absolute, out var uri) || !uri.IsFile)
                continue;

            var path = uri.LocalPath;
            if (File.Exists(path) || Directory.Exists(path))
                paths.Add(path);
        }

        return paths;
    }

    private static string? Run(string command, string[] arguments) =>
        Try.Run(() =>
        {
            var captured = Process.RunAndCaptureText(command, arguments, TimeSpan.FromSeconds(2));
            return captured.ExitStatus.ExitCode == 0 ? captured.StandardOutput : null;
        }).GetOrNull();

    private static byte[]? RunBytes(string command, string[] arguments) =>
        Try.Run(() =>
        {
            // Raw bytes, not text: an image on the clipboard is binary.
            using var process = Process.Start(Command(command, arguments));
            if (process is null)
                return null;

            var (output, _) = process.ReadAllBytes(TimeSpan.FromSeconds(2));

            return process.WaitForExit(2000) && process.ExitCode == 0 && output.Length > 0
                ? output
                : null;
        }).GetOrNull();

    private static bool RunWithInput(string command, string[] arguments, string input)
    {
        var startInfo = Command(command, arguments);
        startInfo.RedirectStandardInput = true;

        var process = Try.Run(() => Process.Start(startInfo)).GetOrNull();
        if (process is null)
            return false;

        using (process)
            try
            {
                process.StandardInput.Write(input);
                process.StandardInput.Close();

                return process.WaitForExit(2000) && process.ExitCode == 0;
            }
            catch
            {
                return false;
            }
    }

    private static bool RunBytesWithInput(string command, string[] arguments, byte[] input)
    {
        var startInfo = Command(command, arguments);
        startInfo.RedirectStandardInput = true;

        var process = Try.Run(() => Process.Start(startInfo)).GetOrNull();
        if (process is null)
            return false;

        using (process)
            try
            {
                process.StandardInput.BaseStream.Write(input, 0, input.Length);
                process.StandardInput.Close();

                return process.WaitForExit(2000) && process.ExitCode == 0;
            }
            catch
            {
                return false;
            }
    }

    private static ProcessStartInfo Command(string command, params string[] arguments)
    {
        var startInfo = new ProcessStartInfo(command)
        {
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true
        };

        foreach (var argument in arguments)
            startInfo.ArgumentList.Add(argument);

        return startInfo;
    }
}