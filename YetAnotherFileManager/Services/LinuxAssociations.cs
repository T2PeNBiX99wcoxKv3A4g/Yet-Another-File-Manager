using System.Runtime.Versioning;
using System.Text;
using System.Text.RegularExpressions;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Platform;
using PhotinoNetUtils.Utils;
using Serilog;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Desktop entries and MIME defaults on Linux, the counterpart of the registry keys the
///     Windows services write.
/// </summary>
/// <remarks>
///     Two things differ from a plain <c>xdg-mime</c> call. GIO is asked first: it is what
///     <c>xdg-open</c> and the desktop's own launcher consult, and it resolves a quoted
///     <c>Exec</c> line, while <c>xdg-mime</c> cannot find the binary behind a quoted path and
///     silently reports another handler. The executable is also written without quotes whenever
///     its path allows it, so the older tool can follow it too.
/// </remarks>
[SupportedOSPlatform("linux")]
internal static partial class LinuxAssociations
{
    /// <summary>Characters a desktop entry's <c>Exec</c> line cannot carry unquoted.</summary>
    private static readonly char[] Reserved =
        [' ', '\t', '\n', '"', '\'', '\\', '>', '<', '~', '|', '&', ';', '$', '*', '?', '#', '(', ')', '`'];

    /// <summary>The executable as a desktop entry's <c>Exec</c> line spells it.</summary>
    public static string Executable(string path)
    {
        // Field codes are expanded after unquoting, so a literal percent is always doubled.
        var escaped = path.Replace("%", "%%");

        if (escaped.IndexOfAny(Reserved) < 0)
            return escaped;

        // A desktop entry value is unescaped before the quoting rules, so a literal backslash
        // needs four backslashes in the file and the other quoted escapes need their own
        // backslash escaped as well.
        var builder = new StringBuilder(escaped.Length + 8).Append('"');

        foreach (var character in escaped)
            switch (character)
            {
                case '\\':
                    builder.Append("\\\\\\\\");
                    break;
                case '"':
                    builder.Append("\\\\\"");
                    break;
                case '`':
                    builder.Append("\\\\`");
                    break;
                case '$':
                    builder.Append("\\\\$");
                    break;
                default:
                    builder.Append(character);
                    break;
            }

        return builder.Append('"').ToString();
    }

    /// <summary>The first argument of a desktop entry's <c>Exec</c> value, unquoted and unescaped.</summary>
    internal static string? DesktopExecutable(string value)
    {
        var text = UnescapeString(value).TrimStart();
        if (text.Length == 0)
            return null;

        var builder = new StringBuilder();
        var index = 0;

        if (text[0] == '"')
        {
            var closed = false;
            index = 1;

            while (index < text.Length)
            {
                var character = text[index++];

                if (character == '\\' && index < text.Length)
                {
                    builder.Append(text[index++]);
                    continue;
                }

                if (character == '"')
                {
                    closed = true;
                    break;
                }

                builder.Append(character);
            }

            if (!closed)
                return null;
        }
        else
        {
            while (index < text.Length && !char.IsWhiteSpace(text[index]))
            {
                var character = text[index++];

                if (character == '\\' && index < text.Length)
                {
                    builder.Append(text[index++]);
                    continue;
                }

                builder.Append(character);
            }
        }

        return UnescapeFieldCodes(builder.ToString());
    }

    /// <summary>The handler the desktop stored for a MIME type, or an empty string.</summary>
    public static string Query(string mimeType) =>
        GioQuery(mimeType) is { Length: > 0 } desktop ? desktop : LinuxDesktop.Query(mimeType);

    /// <summary>Points a MIME type at one of our desktop entries.</summary>
    public static void SetDefault(string desktop, string mimeType)
    {
        Try.Run(() => LinuxDesktop.Run("gio", ["mime", mimeType, desktop]))
            .OnFailure(ex => Log.Debug(ex, "gio could not set the handler for {Mime}", mimeType));

        // gio answers with the handler it actually stored, which is the answer a toggle needs.
        if (Query(mimeType) == desktop)
            return;

        LinuxDesktop.SetDefault(desktop, mimeType);
    }

    /// <summary>Removes our own entry from the user's MIME defaults when there was nothing before it.</summary>
    public static void ClearDefault(string mimeType, string desktop)
    {
        if (!string.Equals(Query(mimeType), desktop, StringComparison.Ordinal))
            return;

        var directory = ConfigHome();
        if (!Directory.Exists(directory))
            return;

        foreach (var file in Try.Run(() => Directory.EnumerateFiles(directory, "*mimeapps.list").ToList())
                     .GetOrElse(_ => []))
            Try.Run(() => RemoveDesktopFromMimeApps(file, mimeType, desktop))
                .OnFailure(ex => Log.Debug(ex, "Could not clean {File}", file));
    }

    /// <summary>Drops one desktop entry from a mimeapps.list file's default and added lists.</summary>
    internal static bool RemoveDesktopFromMimeApps(string file, string mimeType, string desktop)
    {
        var lines = File.ReadAllLines(file);
        var output = new List<string>(lines.Length);
        var changed = false;
        string? section = null;

        foreach (var line in lines)
        {
            var trimmed = line.Trim();

            if (trimmed.StartsWith('[') && trimmed.EndsWith(']'))
            {
                section = trimmed;
                output.Add(line);
                continue;
            }

            var separator = line.IndexOf('=');
            if (separator <= 0
                || section is not ("[Default Applications]" or "[Added Associations]")
                || !line[..separator].Trim().Equals(mimeType, StringComparison.Ordinal))
            {
                output.Add(line);
                continue;
            }

            var tokens = line[(separator + 1)..].Split(';', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
            var kept = tokens.Where(token => !string.Equals(token, desktop, StringComparison.Ordinal)).ToList();

            if (kept.Count == tokens.Length)
            {
                output.Add(line);
                continue;
            }

            changed = true;
            if (kept.Count > 0)
                output.Add($"{line[..separator]}={string.Join(';', kept)};");
        }

        if (changed)
            File.WriteAllLines(file, output);

        return changed;
    }

    /// <summary>The per-user config folder, ignoring a relative XDG_CONFIG_HOME as the spec requires.</summary>
    public static string ConfigHome() =>
        Absolute("XDG_CONFIG_HOME") ?? Path.Combine(UserHome, ".config");

    /// <summary>The per-user data folder, ignoring a relative XDG_DATA_HOME as the spec requires.</summary>
    public static string DataHome() =>
        Absolute("XDG_DATA_HOME") ?? Path.Combine(UserHome, ".local", "share");

    /// <summary>Where per-user desktop entries live.</summary>
    public static string UserApplications => Path.Combine(DataHome(), "applications");

    /// <summary>The system data directories desktop entries are looked up in.</summary>
    public static IReadOnlyList<string> DataDirectories()
    {
        var configured = (Environment.GetEnvironmentVariable("XDG_DATA_DIRS") ?? "")
            .Split(':', StringSplitOptions.RemoveEmptyEntries)
            .Where(Path.IsPathRooted)
            .ToList();

        if (configured.Count == 0)
            configured.AddRange(["/usr/local/share", "/usr/share"]);

        return configured;
    }

    /// <summary>Writes (or replaces) a per-user desktop entry.</summary>
    public static void WriteDesktop(string name, string content)
    {
        Directory.CreateDirectory(UserApplications);
        File.WriteAllText(Path.Combine(UserApplications, name), content);
    }

    /// <summary>Removes a per-user desktop entry.</summary>
    public static void RemoveDesktop(string name) => Try.Run(() => File.Delete(Path.Combine(UserApplications, name)));

    /// <summary>Whether a desktop entry with this id is installed in a system data directory.</summary>
    public static bool IsSystemInstalled(string name) =>
        DataDirectories().Any(directory => File.Exists(Path.Combine(directory, "applications", name)));

    /// <summary>The executable a desktop entry starts, or null when it is missing or unreadable.</summary>
    public static string? ExecutableOf(string name)
    {
        if (name.Length == 0)
            return null;

        var user = Path.Combine(UserApplications, name);
        if (File.Exists(user))
            return ReadDesktopExecutable(user);

        foreach (var directory in DataDirectories())
        {
            var path = Path.Combine(directory, "applications", name);
            if (File.Exists(path))
                return ReadDesktopExecutable(path);
        }

        return null;
    }

    /// <summary>The executable on a desktop entry file's <c>Exec</c> line.</summary>
    internal static string? ReadDesktopExecutable(string path) =>
        Try.Run(() =>
        {
            var line = File.ReadLines(path).FirstOrDefault(entry => entry.StartsWith("Exec=", StringComparison.Ordinal));
            return line is null ? null : DesktopExecutable(line["Exec=".Length..]);
        }).GetOrNull();

    private static string UserHome => Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);

    private static string? Absolute(string variable) =>
        Environment.GetEnvironmentVariable(variable) is { Length: > 0 } value && Path.IsPathRooted(value)
            ? value
            : null;

    private static string UnescapeString(string value)
    {
        var builder = new StringBuilder(value.Length);

        for (var index = 0; index < value.Length; index++)
        {
            var character = value[index];

            if (character != '\\' || index + 1 >= value.Length)
            {
                builder.Append(character);
                continue;
            }

            var escaped = value[index + 1];
            var replacement = escaped switch
            {
                's' => ' ',
                'n' => '\n',
                't' => '\t',
                'r' => '\r',
                '\\' => '\\',
                _ => '\0'
            };

            if (replacement == '\0')
            {
                builder.Append(character);
                continue;
            }

            builder.Append(replacement);
            index++;
        }

        return builder.ToString();
    }

    private static string UnescapeFieldCodes(string value)
    {
        var builder = new StringBuilder(value.Length);

        for (var index = 0; index < value.Length; index++)
        {
            var character = value[index];

            if (character == '%' && index + 1 < value.Length)
            {
                var next = value[index + 1];

                if (next == '%')
                {
                    builder.Append('%');
                    index++;
                    continue;
                }

                if (char.IsAsciiLetter(next))
                {
                    index++;
                    continue;
                }
            }

            builder.Append(character);
        }

        return builder.ToString();
    }

    private static string GioQuery(string mimeType)
    {
        var output = LinuxDesktop.Run("gio", ["mime", mimeType]);
        var line = output.Split('\n').FirstOrDefault() ?? "";

        // The first line is "Default application for …: name.desktop", localized; the file name
        // itself is not translated, so the rightmost *.desktop token is the answer.
        var matches = DesktopName().Matches(line);
        return matches.Count == 0 ? "" : matches[^1].Value;
    }

    [GeneratedRegex(@"[A-Za-z0-9._+@~-]+\.desktop")]
    private static partial Regex DesktopName();
}
