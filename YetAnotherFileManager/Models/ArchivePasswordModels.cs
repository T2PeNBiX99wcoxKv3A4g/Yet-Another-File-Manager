namespace YetAnotherFileManager.Models;

/// <summary>One archive password that was entered, kept so the password dialog can offer it again.</summary>
public sealed record SavedArchivePassword(
    string Password,
    long Added,
    long LastUsed);

/// <summary>
///     An archive whose password actually opened it. Only a successful decryption creates one of
///     these, so remembering an archive never claims it opens when the password was still wrong.
/// </summary>
public sealed record SavedArchiveAccess(
    string Path,
    string Password,
    bool AutoDecrypt,
    long LastUsed);

/// <summary>The saved archive passwords and the archives remembered for automatic decryption.</summary>
public sealed record ArchivePasswordState(
    List<SavedArchivePassword> Passwords,
    List<SavedArchiveAccess> Archives);
