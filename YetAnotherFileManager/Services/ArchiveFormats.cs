namespace YetAnotherFileManager.Services;

/// <summary>
///     The archive extensions this app can open, shared by the archive reader and the Windows
///     file-association registration so the two can never drift apart. Every extension here is one
///     the archive engine has a reader for.
/// </summary>
internal static class ArchiveFormats
{
    public static readonly string[] Extensions =
    [
        ".zip", ".zipx", ".jar", ".war", ".apk", ".xpi", ".ipa",
        ".7z", ".rar",
        ".tar", ".gz", ".tgz", ".bz2", ".tbz", ".tbz2", ".xz", ".txz", ".zst", ".tzst",
        ".arj", ".lzh", ".lha", ".cab", ".iso", ".wim", ".swm", ".esd", ".chm",
        ".udf", ".dmg", ".vhd", ".vhdx", ".vmdk", ".xar", ".z", ".lzma", ".lzma86", ".cpio",
        ".cramfs", ".rpm", ".deb", ".ar", ".nsis", ".squashfs", ".qcow2", ".vdi", ".luks",
        ".fat", ".ext", ".ext2", ".ext3", ".ext4", ".gpt", ".mbr", ".apm", ".img",
        ".hfs", ".hfsx", ".ntfs", ".apfs",
        ".swf", ".pmd", ".ppmd", ".simg", ".ihex", ".hex", ".b64", ".lpimg", ".mslz", ".mub",
        ".vpk", ".pak", ".unity3d", ".assetbundle", ".unitybundle", ".unitypackage",
        ".utoc", ".rpf", ".bsa", ".ba2", ".mpq", ".pck", ".rpa", ".asar",
        ".rgssad", ".rgss2a", ".rgss3a", ".xp3", ".lz4",
        ".macho", ".ucas", ".win",
        ".001"
    ];

    /// <summary>Installer packages Windows owns; the app may read one when asked, never registers for it.</summary>
    public static readonly string[] InstallerExtensions = [".msi", ".msp", ".msm"];

    /// <summary>
    ///     Formats older builds offered themselves for but this one cannot open: the archive engine
    ///     has no reader for ACE or ARC, so double-clicking one only produced an error. A start
    ///     puts the extension back the way the installers are put back.
    /// </summary>
    public static readonly string[] RetiredExtensions = [".ace", ".arc"];

    /// <summary>The extensions the app offers itself for in the shell.</summary>
    public static readonly string[] Associations =
        [.. Extensions.Except(InstallerExtensions, StringComparer.OrdinalIgnoreCase)];
}
