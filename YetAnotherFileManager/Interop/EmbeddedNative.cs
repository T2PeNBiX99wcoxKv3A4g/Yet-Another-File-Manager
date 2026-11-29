using System.Runtime.InteropServices;
using Photino.NET;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Interop;

/// <summary>
///     The native libraries that travel inside this assembly: Photino's window layer and the Rust
///     filesystem helper. A single-file build extracts them under the build's own folder and loads
///     them from there, so no loose library has to sit beside the executable.
/// </summary>
internal static class EmbeddedNative
{
    private static bool _photinoInstalled;

    /// <summary>Where Photino's library was extracted, or null when this build kept it beside the exe.</summary>
    internal static string? PhotinoPath { get; private set; }

    /// <summary>Installs Photino's import resolver once, before the first Photino call.</summary>
    public static void InstallPhotino()
    {
        if (_photinoInstalled)
            return;

        _photinoInstalled = true;

        var name = OperatingSystem.IsWindows()
            ? "Photino.Native.dll"
            : OperatingSystem.IsMacOS()
                ? "Photino.Native.dylib"
                : "Photino.Native.so";

        var path = Try.Run(() => TryExtract(name)).GetOrNull();

        if (path is null)
            return;

        PhotinoPath = path;

        NativeLibrary.SetDllImportResolver(typeof(PhotinoWindow).Assembly, (library, _, _) =>
            string.Equals(library, "Photino.Native", StringComparison.Ordinal)
                ? NativeLibrary.Load(path)
                : IntPtr.Zero);
    }

    /// <summary>
    ///     Writes an embedded native library under the build's own folder, or returns null when this
    ///     build does not carry it. A concurrent process can win the race; the file it leaves is the
    ///     same library.
    /// </summary>
    internal static string? TryExtract(string name)
    {
        var resource = $"YetAnotherFileManager.Native.{name}";
        using var stream = typeof(EmbeddedNative).Assembly.GetManifestResourceStream(resource);

        if (stream is null)
            return null;

        var directory = Path.Combine(Constants.DataDirectory, "native", AppInfoService.BuildToken);
        var path = Path.Combine(directory, name);

        if (File.Exists(path) && new FileInfo(path).Length == stream.Length)
        {
            MakeExecutable(path);
            return path;
        }

        Directory.CreateDirectory(directory);

        // A new build gets its own folder; the ones older builds left behind are dead weight.
        var root = Path.GetDirectoryName(directory);

        if (root is { Length: > 0 })
        {
            foreach (var stale in Directory.EnumerateDirectories(root))
            {
                if (string.Equals(stale, directory, StringComparison.Ordinal))
                    continue;

                Try.Run(() => Directory.Delete(stale, true));
            }
        }

        var temporary = $"{path}.{Guid.NewGuid():N}.tmp";

        try
        {
            using (var file = File.Create(temporary))
                stream.CopyTo(file);

            MakeExecutable(temporary);
            File.Move(temporary, path, true);
            return path;
        }
        catch (IOException) when (File.Exists(path))
        {
            // Another process wrote it while this one was copying; its file is the same library.
            return path;
        }
        finally
        {
            Try.Run(() => File.Delete(temporary));
        }
    }

    private static void MakeExecutable(string path)
    {
        if (OperatingSystem.IsWindows())
            return;

        File.SetUnixFileMode(path,
            UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute |
            UnixFileMode.GroupRead | UnixFileMode.GroupExecute |
            UnixFileMode.OtherRead | UnixFileMode.OtherExecute);
    }
}
