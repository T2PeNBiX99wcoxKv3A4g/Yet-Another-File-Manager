using System.Reflection;
using System.Runtime.InteropServices;
using Photino.NET;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Interop;

/// <summary>
///     Extracts the Photino native library that travels inside this assembly, and answers the
///     framework's <c>Photino.Native</c> imports from it. A single-file build then needs no loose
///     native file beside the executable, on any platform.
/// </summary>
internal static class PhotinoNativeLoader
{
    private static bool _installed;

    /// <summary>Where the library was extracted, or null when this build kept it beside the exe.</summary>
    internal static string? NativePath { get; private set; }

    /// <summary>Installs the resolver once, before the first Photino call.</summary>
    public static void Install()
    {
        if (_installed)
            return;

        _installed = true;

        var name = OperatingSystem.IsWindows()
            ? "Photino.Native.dll"
            : OperatingSystem.IsMacOS()
                ? "Photino.Native.dylib"
                : "Photino.Native.so";

        var path = Try.Run(() => Extract(name)).GetOrNull();

        if (path is null)
            return;

        NativePath = path;

        NativeLibrary.SetDllImportResolver(typeof(PhotinoWindow).Assembly, (library, _, _) =>
            string.Equals(library, "Photino.Native", StringComparison.Ordinal)
                ? NativeLibrary.Load(path)
                : IntPtr.Zero);
    }

    /// <summary>
    ///     Writes the resource under the build's own folder, so an upgrade never serves the native
    ///     half of an older managed library. A concurrent process can win the race; the file it
    ///     leaves is the same bytes.
    /// </summary>
    private static string Extract(string name)
    {
        var resource = $"YetAnotherFileManager.Native.{name}";
        using var stream = typeof(PhotinoNativeLoader).Assembly.GetManifestResourceStream(resource)
                           ?? throw new InvalidOperationException($"The embedded {resource} is missing.");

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
