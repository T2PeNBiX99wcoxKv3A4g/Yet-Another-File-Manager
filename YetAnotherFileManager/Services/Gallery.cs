using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Finds the pictures the gallery shows: the folders configured in the settings, or the user's
///     Pictures folder. The scan is kept in memory, because the interface walks the whole list as it
///     scrolls; a refresh walks the disk again behind the pictures already on screen.
/// </summary>
[Singleton]
internal partial class Gallery
{
    private const int Depth = 3;

    private static readonly HashSet<string> Extensions =
    [
        with(StringComparer.OrdinalIgnoreCase),
        ".jpg", ".jpeg", ".jpe", ".jfif", ".png", ".apng", ".gif", ".webp", ".bmp", ".avif",
        ".tif", ".tiff", ".svg", ".svgz", ".ico", ".cur", ".psd", ".psb", ".tga", ".dds",
        ".hdr", ".exr", ".pcx", ".dib", ".jxl", ".qoi", ".pnm", ".pbm", ".pgm", ".ppm",
        ".pam", ".ff"
    ];

    private static readonly string ExtensionList = string.Join(';', Extensions);

    /// <summary>One scan at a time, so a first look and a refresh of it never walk the disk together.</summary>
    private readonly SemaphoreSlim _scanGate = new(1, 1);

    /// <summary>The whole gallery, newest first, or null when it has not been scanned yet.</summary>
    private List<GalleryEntry>? _entries;

    private int _refreshing;

    /// <summary>One slice of the gallery and how many pictures there are in total.</summary>
    public async Task<(IReadOnlyList<GalleryEntry> Entries, int Total)> PageAsync(int offset, int count, bool refresh)
    {
        // Nothing has been scanned yet: that first look waits, because an empty wall that fills in a
        // moment later is worse than a short pause. Every look after it is served from the list the
        // last scan made, and a refresh walks the disk again behind it.
        if (Volatile.Read(ref _entries) is null)
            Volatile.Write(ref _entries, await ScanAsync());
        else if (refresh)
            StartRefresh();

        var entries = Volatile.Read(ref _entries);

        if (entries is null)
            return ([], 0);

        var visible = VisibleEntries(entries, FileVisibility.ShowHidden, DotfileRules.TreatedAsHidden);
        var start = Math.Clamp(offset, 0, visible.Count);
        var take = Math.Clamp(count, 0, visible.Count - start);

        return (visible.GetRange(start, take), visible.Count);
    }

    /// <summary>
    ///     The pictures the Show hidden files switch lets through. A file hidden by its attributes
    ///     stays hidden until the switch is on; a dot-path follows the platform's dotfile rule, so
    ///     Linux always hides it and Windows hides it when the setting asks for that.
    /// </summary>
    internal static List<GalleryEntry> VisibleEntries(IReadOnlyList<GalleryEntry> entries,
        bool showHidden, bool dotfilesHidden)
    {
        if (showHidden)
            return [.. entries];

        return [.. entries.Where(entry =>
            !entry.IsHidden && !(entry.IsDotHidden && dotfilesHidden))];
    }

    /// <summary>Walks the configured folders once; null when the walk failed.</summary>
    private async Task<List<GalleryEntry>?> ScanAsync()
    {
        await _scanGate.WaitAsync();

        try
        {
            return await Task.Run(Scan);
        }
        catch (Exception ex)
        {
            Serilog.Log.Warning(ex, "Could not scan the gallery");
            return null;
        }
        finally
        {
            _scanGate.Release();
        }
    }

    /// <summary>
    ///     Starts a scan behind the pictures already on screen and tells the page when the new list is
    ///     ready, so a large tree of pictures never holds the first paint.
    /// </summary>
    private void StartRefresh()
    {
        if (Interlocked.Exchange(ref _refreshing, 1) == 1)
            return;

        _ = Task.Run(async () =>
        {
            try
            {
                if (await ScanAsync() is not { } entries)
                    return;

                Volatile.Write(ref _entries, entries);

                WindowManager.Instance.RunOnMainWindow(() =>
                    WindowManager.Instance.Notify("app.gallery.changed", new OkPayload()));
            }
            finally
            {
                Interlocked.Exchange(ref _refreshing, 0);
            }
        });
    }

    private static List<GalleryEntry> Scan()
    {
        var configured = SettingsService.Instance.Current.ScanRoots;
        var roots = configured.Count > 0
            ? configured
            : [Environment.GetFolderPath(Environment.SpecialFolder.MyPictures)];

        return
        [
            .. roots
                .Where(root => root.Length > 0)
                .SelectMany(Read)
                .Where(entry => !DirectoryIndex.IsIndexFile(entry.Name))
                .OrderByDescending(entry => entry.Modified)
        ];
    }

    private static List<GalleryEntry> Read(string root)
    {
        if (!Directory.Exists(root))
            return [];

        return [.. RustNative.ScanImages(root, Depth, ExtensionList).Select(entry => entry with
        {
            IsHidden = HasHiddenAttribute(entry.Path),
            IsDotHidden = HasDotSegment(root, entry.Path),
        })];
    }

    private static bool HasHiddenAttribute(string path) =>
        Try.Run(() => File.GetAttributes(path).HasFlag(FileAttributes.Hidden)).GetOrElse(_ => false);

    private static bool HasDotSegment(string root, string path)
    {
        try
        {
            var relative = Path.GetRelativePath(root, path);
            return relative
                .Split([Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar],
                    StringSplitOptions.RemoveEmptyEntries)
                .Any(segment => DotfileRules.IsHidden(segment, true));
        }
        catch
        {
            return false;
        }
    }
}
