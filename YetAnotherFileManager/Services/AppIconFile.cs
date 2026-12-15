using System.Reflection;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using Serilog;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Extracts the embedded window and tray icon into the app's own data folder. The shared helper
///     always writes under the real per-user local app data, which would escape an isolated profile.
/// </summary>
internal static class AppIconFile
{
    public static string? EnsureExtracted(Assembly assembly, string directory)
    {
        var fileName = OperatingSystem.IsWindows() ? "icon.ico" : "icon.png";
        var resourceName = $"{Constants.Name}.Resources.{fileName}";

        return Try.Run(() => Extract(assembly, directory, fileName, resourceName))
            .OnFailure(ex => Log.Warning(ex, "Failed to extract the app icon"))
            .GetOrNull();
    }

    private static string? Extract(Assembly assembly, string directory, string fileName, string resourceName)
    {
        using var stream = assembly.GetManifestResourceStream(resourceName);
        if (stream is null)
        {
            Log.Warning("Embedded icon {Resource} was not found", resourceName);
            return null;
        }

        using var memory = new MemoryStream();
        stream.CopyTo(memory);
        var bytes = memory.ToArray();
        var target = Path.Combine(directory, fileName);

        Directory.CreateDirectory(directory);
        if (!File.Exists(target) || !File.ReadAllBytes(target).AsSpan().SequenceEqual(bytes))
            File.WriteAllBytes(target, bytes);

        return target;
    }
}
