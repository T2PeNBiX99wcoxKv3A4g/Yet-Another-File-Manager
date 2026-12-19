using Renci.SshNet;

namespace YetAnotherFileManager.Services;

internal sealed record SshRemoteItem(string Name, bool IsDirectory, long Size, DateTime ModifiedUtc,
    bool IsHidden = false);

/// <summary>What the SSH service needs from either built-in or system-SSH SFTP transport.</summary>
internal interface ISshTransport : IDisposable
{
    bool IsConnected { get; }
    /// <summary>The server's SSH banner when the transport read it; used to identify Windows servers.</summary>
    string? ServerVersion => null;
    Task<IReadOnlyList<SshRemoteItem>> ListDirectoryAsync(string path, CancellationToken token);
    Task DownloadFileAsync(string path, Stream destination, CancellationToken token);
    Task<bool> ExistsAsync(string path, CancellationToken token);
}

/// <summary>Wraps SSH.NET's SftpClient behind the shared transport contract.</summary>
internal sealed class SshNetTransport(SftpClient client) : ISshTransport
{
    public bool IsConnected => client.IsConnected;

    public string? ServerVersion
    {
        get
        {
            try
            {
                return client.ConnectionInfo.ServerVersion;
            }
            catch
            {
                return null;
            }
        }
    }

    public async Task<IReadOnlyList<SshRemoteItem>> ListDirectoryAsync(string path, CancellationToken token)
    {
        var items = new List<SshRemoteItem>();
        await foreach (var file in client.ListDirectoryAsync(path, token))
        {
            if (file.Name is "." or "..")
                continue;

            items.Add(new SshRemoteItem(
                file.Name,
                file.IsDirectory,
                file.IsDirectory ? 0 : Math.Max(0, file.Length),
                file.LastWriteTimeUtc));
        }

        return items;
    }

    public Task DownloadFileAsync(string path, Stream destination, CancellationToken token) =>
        client.DownloadFileAsync(path, destination, token);

    public async Task<bool> ExistsAsync(string path, CancellationToken token)
    {
        try
        {
            return await client.ExistsAsync(path, token);
        }
        catch
        {
            return false;
        }
    }

    public void Dispose() => client.Dispose();
}
