namespace YetAnotherFileManager.Models;

/// <summary>
///     One saved SSH/SFTP connection shown in the Overview and sidebar. Passwords and key
///     passphrases are never stored here: they are asked for when a connection is opened.
/// </summary>
public sealed record SshConnection(
    string Id,
    string Name,
    string Host,
    int Port,
    string Username,
    string Auth = "password",
    string? KeyPath = null,
    string? DefaultPath = null,
    string? Client = null);

/// <summary>What one saved SSH connection is doing right now.</summary>
internal sealed record SshConnectionStatus(string Id, bool Connected, string? WorkingDirectory = null);

/// <summary>One host key the user trusted for an SSH endpoint.</summary>
internal sealed record SshKnownHost(string Host, int Port, string Algorithm, string Fingerprint);
