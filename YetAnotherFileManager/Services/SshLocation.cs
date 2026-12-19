using System.Text;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     POSIX paths and <c>yafm://ssh/...</c> virtual locations for SFTP connections. The remote
///     side always uses forward slashes regardless of the host platform.
/// </summary>
internal static class SshLocation
{
    public const string Scheme = "yafm://ssh/";

    /// <summary>
    ///     Normalizes a remote path: <c>~</c> expands to the login home, relative paths resolve
    ///     against the home folder, and <c>.</c>/<c>..</c> are folded without escaping the root.
    /// </summary>
    public static string Resolve(string? path, string home)
    {
        var homePath = NormalizeAbsolute(home, "/");
        var value = (path ?? "").Trim().Replace('\\', '/');
        if (value.Length == 0 || value == "~")
            return homePath;
        if (value.StartsWith("~/", StringComparison.Ordinal))
            value = homePath.TrimEnd('/') + "/" + value[2..];
        else if (!value.StartsWith('/'))
            value = homePath.TrimEnd('/') + "/" + value;

        return NormalizeAbsolute(value, homePath);
    }

    public static string NormalizeAbsolute(string? path, string fallback = "/")
    {
        var value = (path ?? "").Trim().Replace('\\', '/');
        if (value.Length == 0)
            return fallback;

        var segments = new List<string>();
        foreach (var part in value.Split('/', StringSplitOptions.RemoveEmptyEntries))
        {
            if (part == ".")
                continue;
            if (part == "..")
            {
                if (segments.Count > 0)
                    segments.RemoveAt(segments.Count - 1);
                continue;
            }

            segments.Add(part);
        }

        return segments.Count == 0 ? "/" : "/" + string.Join('/', segments);
    }

    public static string Join(string directory, string name)
    {
        var cleanName = name.Replace('/', '_');
        var cleanDirectory = NormalizeAbsolute(directory, "/");
        return cleanDirectory == "/" ? "/" + cleanName : cleanDirectory + "/" + cleanName;
    }

    public static string? ParentOf(string path)
    {
        var normalized = NormalizeAbsolute(path, "/");
        if (normalized == "/")
            return null;

        var slash = normalized.LastIndexOf('/');
        return slash <= 0 ? "/" : normalized[..slash];
    }

    public static string Build(string connectionId, string remotePath)
    {
        var normalized = NormalizeAbsolute(remotePath, "/");
        var builder = new StringBuilder(Scheme).Append(Uri.EscapeDataString(connectionId));
        if (normalized == "/")
            return builder.ToString();

        foreach (var segment in normalized.Split('/', StringSplitOptions.RemoveEmptyEntries))
            builder.Append('/').Append(Uri.EscapeDataString(segment));

        return builder.ToString();
    }

    /// <summary>The host a known-host entry is keyed by; names are case-insensitive.</summary>
    public static string HostKey(string host) => host.Trim().ToLowerInvariant();
}
