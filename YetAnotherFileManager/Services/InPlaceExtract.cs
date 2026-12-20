using System.Text.RegularExpressions;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;

namespace YetAnotherFileManager.Services;

/// <summary>Which way one extract-and-delete run goes.</summary>
internal enum ExtractRoute
{
    /// <summary>Extract into the folder, then delete the archive: what the app always did.</summary>
    Normal,

    /// <summary>Empty the archive into the folder, cutting the file down as the members come out.</summary>
    InPlace,

    /// <summary>Neither way fits on the destination's drive, so nothing is touched.</summary>
    NoRoom
}

/// <summary>
///     Whether one archive can be given up while it is unpacked, and whether that is worth doing.
///     Unpacking normally needs room for the archive and for everything inside it at the same time,
///     which a nearly full drive cannot offer; emptying the archive as it goes needs only the room for
///     the largest member. The ordinary extraction is quicker and keeps the archive whole until the
///     end, so it stays the answer whenever the drive can hold both.
/// </summary>
internal static class InPlaceExtract
{
    /// <summary>
    ///     Room an extraction leaves free, so a run does not end on a disk that filled up while it
    ///     was working. It is kept for both ways: what changes is which of the two is even on offer.
    /// </summary>
    public const long Margin = 2L * 1024 * 1024 * 1024;

    /// <summary>
    ///     The containers the engine can hand back from the back of the file are decided by the
    ///     engine's own capability probe, not by the file name alone: a ZIP or plain TAR is
    ///     drainable, a compressed TAR or a split set is not. A caller only reaches here after the
    ///     backend has already said the archive supports in-place extraction, and this re-checks
    ///     the same capability for the concrete file before any bytes are cut.
    /// </summary>
    private static readonly Regex Part = new(@"\.\d{3}$", RegexOptions.IgnoreCase);

    /// <summary>
    ///     Whether the engine can empty this file as it unpacks it. A set of parts is not one file to
    ///     cut, so it is not one of them, whatever the extension below the number says.
    /// </summary>
    public static bool Drains(string archivePath) =>
        !string.IsNullOrWhiteSpace(archivePath)
        && !Part.IsMatch(Path.GetFileName(archivePath))
        && ArchiveEngine.Capabilities(archivePath).SupportsInPlace;

    /// <summary>
    ///     Whether the archive and the folder it would be unpacked into are on the same volume. Only
    ///     there does cutting the archive free room the extraction can use: on another drive it hands
    ///     back space the destination cannot spend.
    /// </summary>
    public static bool SameVolume(string archivePath, string target) =>
        Volume(archivePath) is { } archive && Volume(target) is { } destination
        && string.Equals(archive, destination, OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal);

    /// <summary>The volume a path is on, as the system names it, or null when it cannot say.</summary>
    private static string? Volume(string path) =>
        VolumeRoot(path) is { Length: > 0 } root ? new DriveInfo(root).Name : null;

    /// <summary>
    ///     The mount point that holds a path. On Unix every path's root is "/", so the drive list is
    ///     searched for the longest mount point containing the path; Windows only has drive roots.
    /// </summary>
    private static string? VolumeRoot(string path) =>
        Try.Run(() =>
        {
            var full = Path.GetFullPath(path);
            if (OperatingSystem.IsWindows())
                return Path.GetPathRoot(full) is { Length: > 0 } root ? root : null;

            string? best = null;

            foreach (var drive in DriveInfo.GetDrives())
            {
                if (!Try.Run(() => drive.IsReady).GetOrElse(_ => false))
                    continue;

                var root = Path.TrimEndingDirectorySeparator(drive.RootDirectory.FullName);
                if (root.Length == 0)
                    continue;

                if (!IsInside(full, root))
                    continue;

                if (best is null || root.Length > best.Length)
                    best = root;
            }

            return best ?? Path.GetPathRoot(full);
        }).GetOrNull();

    private static bool IsInside(string path, string root) =>
        root == Path.DirectorySeparatorChar.ToString()
            ? path.StartsWith(root, StringComparison.Ordinal)
            : path.Equals(root, StringComparison.Ordinal)
              || path.StartsWith(root + Path.DirectorySeparatorChar, StringComparison.Ordinal);

    /// <summary>
    ///     How much the archive holds unpacked: the sum of its members, and the largest one. A
    ///     drain only ever needs room for the largest, because the archive gives up that much as each
    ///     member lands.
    /// </summary>
    public static (long Total, long Largest) Sizes(ArchiveListing listing)
    {
        var total = 0L;
        var largest = 0L;

        foreach (var entry in listing.Entries)
        {
            if (entry.IsDirectory)
                continue;

            var size = Math.Max(entry.Size, 0);
            total = total > long.MaxValue - size ? long.MaxValue : total + size;
            if (size > largest)
                largest = size;
        }

        return (total, largest);
    }

    /// <summary>
    ///     The free space of the drive that holds <paramref name="path" />. A drive the system will not
    ///     answer for counts as having room, so a question about space never stops an extraction the
    ///     machine could do.
    /// </summary>
    public static long FreeSpace(string path) =>
        Try.Run(() => VolumeRoot(path) is { Length: > 0 } root
                ? new DriveInfo(root).AvailableFreeSpace
                : long.MaxValue)
            .GetOrElse(_ => long.MaxValue);

    /// <summary>
    ///     Which way an extraction of <paramref name="total" /> bytes goes when the drive has
    ///     <paramref name="free" /> left and the largest member is <paramref name="largest" />. The
    ///     ordinary way wins whenever it fits; emptying the archive is only the answer when the two
    ///     together do not fit but the archive's own space does.
    /// </summary>
    public static ExtractRoute Route(long free, long total, long largest)
    {
        // The margin is taken off the free space rather than added to the totals, so neither side can
        // overflow on a volume the system reports as enormous.
        var usable = free - Margin;

        if (total <= usable)
            return ExtractRoute.Normal;

        return largest <= usable ? ExtractRoute.InPlace : ExtractRoute.NoRoom;
    }

    /// <summary>
    ///     The route for a real archive and folder: the caller's own flag, the format and the drive
    ///     rule out emptying it first, and only then is the space question worth an index read. The
    ///     flag itself is the caller's — a dialog or a quick entry can ask for the drain of one run,
    ///     whatever the setting says — so this is only what the machine allows.
    /// </summary>
    public static ExtractRoute Decide(string archivePath, string target, bool inPlace,
        string? password = null, int codePage = 0)
    {
        if (!inPlace || !Drains(archivePath) || !SameVolume(archivePath, target))
            return ExtractRoute.Normal;

        // The index is read with the page the drain itself would use, because the names are what the
        // destination is checked against.
        var listing = ArchiveEngine.List(archivePath, password,
            Archives.EngineCodePage(archivePath, codePage, password));
        var (total, largest) = Sizes(listing);
        var route = Route(FreeSpace(target), total, largest);

        // A drain never writes over a file the user already has: it fails on that member, with the
        // archive it has already given up half gone. The ordinary extraction passes such a file by,
        // so a folder that already holds one of these names is left to it.
        return route == ExtractRoute.InPlace && Occupied(listing, target) ? ExtractRoute.Normal : route;
    }

    /// <summary>
    ///     Whether the folder already holds something the archive would write: a file with a member's
    ///     name, or a folder where a member is a file. A folder that a member is a folder of is fine,
    ///     because making a folder that is already there is what a folder member does.
    /// </summary>
    internal static bool Occupied(ArchiveListing listing, string target) =>
        Try.Run(() =>
        {
            var root = Path.GetFullPath(target).TrimEnd(Path.DirectorySeparatorChar)
                       + Path.DirectorySeparatorChar;

            return listing.Entries
                .Select(entry => (entry.IsDirectory, Path: Path.GetFullPath(Path.Combine(root,
                    entry.Name.Replace('/', Path.DirectorySeparatorChar)
                        .TrimStart(Path.DirectorySeparatorChar)))))
                .Where(item => item.Path.StartsWith(root, PathComparison.Comparison))
                .Any(item => File.Exists(item.Path) || (!item.IsDirectory && Directory.Exists(item.Path)));
        }).GetOrElse(_ => true);
}
