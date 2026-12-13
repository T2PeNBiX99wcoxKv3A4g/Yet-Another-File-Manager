namespace YetAnotherFileManager.Services;

/// <summary>
///     The archive extensions this app can open, shared by the archive reader and the Windows
///     file-association registration so the two can never drift apart.
/// </summary>
internal static class ArchiveFormats
{
    public static readonly string[] Extensions =
    [
        ".zip", ".zipx", ".jar", ".war", ".apk", ".xpi", ".ipa",
        ".7z", ".rar",
        ".tar", ".gz", ".tgz", ".bz2", ".tbz", ".tbz2", ".xz", ".txz",
        ".arj", ".ace", ".arc",
        ".lzh", ".lha", ".cab", ".iso", ".wim", ".swm", ".esd", ".chm",
        ".udf", ".dmg", ".vhd", ".vmdk", ".xar", ".z", ".lzma", ".lzma86", ".cpio",
        ".cramfs", ".rpm", ".deb", ".ar", ".apm", ".nsis", ".squashfs", ".qcow2", ".vdi",
        ".zst", ".tzst", ".001"
    ];

    /// <summary>Installer packages Windows owns; the app may read one when asked, never registers for it.</summary>
    public static readonly string[] InstallerExtensions = [".msi", ".msp", ".msm"];

    /// <summary>
    ///     Formats older builds offered themselves for but this one cannot open: the archive reader
    ///     refuses a .vhdx as an unknown type, so double-clicking one only produced an error. A start
    ///     puts the extension back the way the installers are put back.
    /// </summary>
    public static readonly string[] RetiredExtensions = [".vhdx"];

    /// <summary>The extensions the app offers itself for in the shell.</summary>
    public static readonly string[] Associations =
        [.. Extensions.Except(InstallerExtensions, StringComparer.OrdinalIgnoreCase)];
}
