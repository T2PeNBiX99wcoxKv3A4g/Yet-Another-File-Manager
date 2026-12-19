using System.Text.Json;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The host keys the user has trusted for SSH endpoints, stored separately from settings so a
///     settings save can never forget a key and a changed key can be recognised instead of blindly
///     accepted.
/// </summary>
internal sealed class SshHostKeyStore
{
    private static readonly string DefaultPath = Path.Combine(Constants.SettingsDirectory, "ssh-known-hosts.json");

    private readonly string _filePath;
    private readonly Lock _gate = new();
    private readonly SemaphoreSlim _writeGate = new(1, 1);
    private List<SshKnownHost> _hosts = [];

    public SshHostKeyStore() : this(DefaultPath)
    {
    }

    internal SshHostKeyStore(string filePath)
    {
        _filePath = filePath;
        Load();
    }

    public static SshHostKeyStore Instance { get; } = new();

    /// <summary>The keys trusted for one endpoint, with host names compared case-insensitively.</summary>
    public IReadOnlyList<SshKnownHost> Find(string host, int port)
    {
        var key = SshLocation.HostKey(host);
        lock (_gate)
            return _hosts.Where(item => item.Port == port && SshLocation.HostKey(item.Host) == key).ToArray();
    }

    /// <summary>Remembers one accepted key, replacing an older key of the same algorithm for the host.</summary>
    public async Task TrustAsync(SshKnownHost entry)
    {
        await _writeGate.WaitAsync();
        try
        {
            lock (_gate)
            {
                _hosts.RemoveAll(item => item.Port == entry.Port
                                         && SshLocation.HostKey(item.Host) == SshLocation.HostKey(entry.Host)
                                         && item.Algorithm == entry.Algorithm);
                _hosts.Add(entry with { Host = entry.Host.Trim() });
            }

            await WriteAsync();
        }
        finally
        {
            _writeGate.Release();
        }
    }

    /// <summary>Forgets every trusted key for an endpoint so its next connection can ask again.</summary>
    public async Task ForgetAsync(string host, int port)
    {
        await _writeGate.WaitAsync();
        try
        {
            var key = SshLocation.HostKey(host);
            lock (_gate)
                _hosts.RemoveAll(item => item.Port == port && SshLocation.HostKey(item.Host) == key);

            await WriteAsync();
        }
        finally
        {
            _writeGate.Release();
        }
    }

    private void Load()
    {
        if (!File.Exists(_filePath))
            return;

        var text = Try.Run(() => File.ReadAllText(_filePath)).GetOrNull();
        if (text is null)
            return;

        try
        {
            var stored = JsonSerializer.Deserialize(text, AppJsonContext.Default.ListSshKnownHost);
            if (stored is not null)
                _hosts = stored;
        }
        catch (JsonException ex)
        {
            Serilog.Log.Warning(ex, "Could not read SSH host keys from {File}", _filePath);
        }
    }

    private async Task WriteAsync()
    {
        List<SshKnownHost> snapshot;
        lock (_gate)
            snapshot = [.. _hosts];

        try
        {
            var directory = Path.GetDirectoryName(_filePath);
            if (!string.IsNullOrEmpty(directory))
                Directory.CreateDirectory(directory);

            if (snapshot.Count == 0)
            {
                Try.Run(() => File.Delete(_filePath));
                return;
            }

            var json = JsonSerializer.Serialize(snapshot, AppJsonContext.Default.ListSshKnownHost);
            await File.WriteAllTextAsync(_filePath, json);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            Serilog.Log.Warning(ex, "Could not save SSH host keys to {File}", _filePath);
        }
    }
}
