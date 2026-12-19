using System.Collections.Concurrent;
using System.Net.Sockets;
using System.Security.Cryptography;
using System.Text;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Messaging;
using PhotinoNetUtils.Utils;
using Renci.SshNet;
using Renci.SshNet.Common;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Direct SSH/SFTP connections: saved profiles live in settings, secrets stay in memory for the
///     running app, and trusted host keys live in their own small file beside the settings. Each
///     profile uses either the built-in SSH.NET client or the system OpenSSH executable. Remote
///     folders are exposed as <c>yafm://ssh/&lt;connection&gt;/...</c> virtual locations.
/// </summary>
[Singleton]
internal partial class SshService
{
    private const string SystemClient = "system";

    private static readonly TimeSpan ConnectTimeout = TimeSpan.FromSeconds(15);
    private static readonly TimeSpan OperationTimeout = TimeSpan.FromMinutes(2);

    private readonly ConcurrentDictionary<string, SshSession> _sessions = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, SshSecret> _secrets = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, string> _unlockedKeys = new(StringComparer.Ordinal);
    private readonly SemaphoreSlim _connectGate = new(1, 1);

    private sealed record SshSecret(string? Password, string? Passphrase);

    private sealed class SshSession(ISshTransport transport, string homePath, string startPath) : IDisposable
    {
        public ISshTransport Transport { get; } = transport;
        public string HomePath { get; } = homePath;
        public string StartPath { get; } = startPath;
        public bool IsConnected => Transport.IsConnected;
        public SemaphoreSlim Gate { get; } = new(1, 1);

        public void Dispose()
        {
            Try.Run(Transport.Dispose);
            Gate.Dispose();
        }
    }

    /// <summary>Whether a profile asks the system OpenSSH client rather than the built-in one.</summary>
    internal static bool UsesSystemSsh(SshConnection profile) =>
        string.Equals(profile.Client?.Trim(), SystemClient, StringComparison.OrdinalIgnoreCase);

    [NativeMessage("ssh.status")]
    private NativeResponse Status(NativeContext context) =>
        context.Reply("ssh.status.result", StatusPayload());

    [NativeMessage("ssh.connect")]
    private async Task<NativeResponse?> ConnectAsync(NativeContext context)
    {
        var request = context.Payload<SshConnectRequest>();
        if (request is not { ConnectionId.Length: > 0 })
            return context.Reply("ssh.connect.result",
                new SshConnectPayload(false, ErrorCode: "invalid", Error: "An SSH connection is required."));

        var profile = FindProfile(request.ConnectionId);
        if (profile is null)
            return context.Reply("ssh.connect.result",
                new SshConnectPayload(false, ErrorCode: "not_found", Error: "That SSH connection no longer exists."));

        await _connectGate.WaitAsync();
        try
        {
            // Clicking an already-open connection just returns to its landing folder. An explicit
            // secret means a deliberate reconnect, even when the old session still exists.
            if (string.IsNullOrEmpty(request.Password) && string.IsNullOrEmpty(request.Passphrase)
                && _sessions.TryGetValue(profile.Id, out var existing) && existing.IsConnected)
                return context.Reply("ssh.connect.result",
                    new SshConnectPayload(true, profile.Id, SshLocation.Build(profile.Id, existing.StartPath)));

            var result = await ConnectCoreAsync(profile, request);
            return context.Reply("ssh.connect.result", result);
        }
        finally
        {
            _connectGate.Release();
        }
    }

    [NativeMessage("ssh.disconnect")]
    private async Task<NativeResponse?> DisconnectAsync(NativeContext context)
    {
        var id = context.Payload<SshConnectionIdRequest>()?.ConnectionId ?? "";
        await _connectGate.WaitAsync();
        try
        {
            _secrets.TryRemove(id, out _);
            if (_sessions.TryRemove(id, out var session))
                session.Dispose();
            NotifyChanged();
            return context.Reply("ssh.disconnect.result", StatusPayload());
        }
        finally
        {
            _connectGate.Release();
        }
    }

    [NativeMessage("ssh.hostkey.forget")]
    private async Task<NativeResponse?> ForgetHostKeyAsync(NativeContext context)
    {
        var profile = FindProfile(context.Payload<SshConnectionIdRequest>()?.ConnectionId ?? "");
        if (profile is null)
            return context.Reply("ssh.hostkey.forget.result", StatusPayload());

        if (UsesSystemSsh(profile))
            await SystemSshClient.ForgetKnownHostAsync(profile.Host, profile.Port);
        else
            await SshHostKeyStore.Instance.ForgetAsync(profile.Host, profile.Port);

        await _connectGate.WaitAsync();
        try
        {
            _secrets.TryRemove(profile.Id, out _);
            if (_sessions.TryRemove(profile.Id, out var session))
                session.Dispose();
            NotifyChanged();
            return context.Reply("ssh.hostkey.forget.result", StatusPayload());
        }
        finally
        {
            _connectGate.Release();
        }
    }

    [NativeMessage("ssh.browse")]
    private async Task<NativeResponse?> BrowseAsync(NativeContext context)
    {
        var request = context.Payload<SshBrowseRequest>();
        if (request is not { ConnectionId.Length: > 0 })
            return context.Reply("ssh.browse.result",
                new SshBrowsePayload(false, Error: "An SSH connection is required."));

        var profile = FindProfile(request.ConnectionId);
        if (profile is null)
            return context.Reply("ssh.browse.result",
                new SshBrowsePayload(false, Error: "That SSH connection no longer exists."));

        var session = await EnsureSessionAsync(profile);
        if (session is null)
            return context.Reply("ssh.browse.result",
                new SshBrowsePayload(false, Error: "The SSH connection is not open. Connect again from the SSH panel."));

        try
        {
            var payload = await WithSessionAsync(session, async (transport, token) =>
            {
                var remote = SshLocation.Resolve(request.Path, session.HomePath);
                var entries = BuildBrowseEntries(profile.Id, remote, session.HomePath,
                    await transport.ListDirectoryAsync(remote, token), FileVisibility.ShowHidden,
                    DotfileRules.SettingEnabled, transport.ServerVersion);

                var signature = DirectoryIndex.SignatureOf(entries);
                var unchanged = ShareService.StillHolds(request.Since, signature);
                var parent = SshLocation.ParentOf(remote);

                return new SshBrowsePayload(
                    true,
                    SshLocation.Build(profile.Id, remote),
                    parent is null ? null : SshLocation.Build(profile.Id, parent),
                    unchanged ? [] : entries,
                    signature,
                    unchanged);
            }, CancellationToken.None);

            return context.Reply("ssh.browse.result", payload);
        }
        catch (Exception ex)
        {
            InvalidateIfDisconnected(profile.Id, session);
            return context.Reply("ssh.browse.result", new SshBrowsePayload(false, Error: ex.Message));
        }
    }

    [NativeMessage("ssh.download")]
    private async Task<NativeResponse?> DownloadAsync(NativeContext context)
    {
        var request = context.Payload<SshDownloadRequest>();
        if (request is not { ConnectionId.Length: > 0, Path.Length: > 0 })
            return context.Reply("ssh.download.result",
                new SshDownloadPayload(false, Error: "An SSH connection and file are required."));

        var profile = FindProfile(request.ConnectionId);
        if (profile is null)
            return context.Reply("ssh.download.result",
                new SshDownloadPayload(false, Error: "That SSH connection no longer exists."));

        var session = await EnsureSessionAsync(profile);
        if (session is null)
            return context.Reply("ssh.download.result",
                new SshDownloadPayload(false, Error: "The SSH connection is not open. Connect again from the SSH panel."));

        var remote = SshLocation.Resolve(request.Path, session.HomePath);
        if (remote == "/")
            return context.Reply("ssh.download.result",
                new SshDownloadPayload(false, Error: "A file is required."));

        var destination = LocalCachePath(profile.Id, remote);
        try
        {
            await WithSessionAsync(session, async (transport, token) =>
            {
                Directory.CreateDirectory(Path.GetDirectoryName(destination)!);
                await using var stream = new FileStream(destination, FileMode.Create, FileAccess.Write, FileShare.None,
                    81920, useAsync: true);
                await transport.DownloadFileAsync(remote, stream, token);
            }, CancellationToken.None);

            return context.Reply("ssh.download.result", new SshDownloadPayload(true, destination));
        }
        catch (Exception ex)
        {
            Try.Run(() => File.Delete(destination));
            InvalidateIfDisconnected(profile.Id, session);
            return context.Reply("ssh.download.result", new SshDownloadPayload(false, Error: ex.Message));
        }
    }

    /// <summary>
    ///     A drive-letter home path (for example <c>C:/Users/me</c>, sometimes spelled
    ///     <c>/C:/Users/me</c> by an SFTP server) identifies a Windows remote.
    /// </summary>
    internal static bool RemoteLooksWindows(string? homePath, string? serverVersion = null)
    {
        if (serverVersion is { Length: > 0 }
            && serverVersion.Contains("Windows", StringComparison.OrdinalIgnoreCase))
            return true;

        if (string.IsNullOrWhiteSpace(homePath))
            return false;

        var path = homePath.Replace('\\', '/');
        if (path.Length >= 2 && char.IsAsciiLetter(path[0]) && path[1] == ':')
            return true;

        return path.Length > 2 && path[0] == '/' && char.IsAsciiLetter(path[1]) && path[2] == ':';
    }

    /// <summary>
    ///     A POSIX home path identifies a Unix-like remote, where dot-names are always hidden.
    ///     A Windows remote follows the app's own "treat dotfiles as hidden" setting instead.
    /// </summary>
    internal static bool RemoteHidesDotfiles(string? homePath, bool hideDotfilesSetting,
        string? serverVersion = null)
    {
        if (RemoteLooksWindows(homePath, serverVersion))
            return hideDotfilesSetting;

        return !string.IsNullOrWhiteSpace(homePath) && homePath.StartsWith('/');
    }

    /// <summary>
    ///     Builds the rows of one remote folder and applies the hidden-files filter. A Unix-like
    ///     remote marks dot-names hidden; a Windows remote applies the app's dotfile setting and
    ///     any hidden flag the transport could read. Hidden rows appear when Show hidden files is on.
    /// </summary>
    internal static List<FileEntry> BuildBrowseEntries(string connectionId, string remote, string homePath,
        IEnumerable<SshRemoteItem> files, bool showHidden, bool hideDotfilesSetting,
        string? serverVersion = null)
    {
        var dotfilesHidden = RemoteHidesDotfiles(homePath, hideDotfilesSetting, serverVersion);
        var entries = new List<FileEntry>();

        foreach (var file in files)
        {
            var hidden = file.IsHidden || dotfilesHidden && file.Name.StartsWith('.');
            if (hidden && !showHidden)
                continue;

            var child = SshLocation.Join(remote, file.Name);
            var directory = file.IsDirectory;
            var modified = ToUnixMilliseconds(file.ModifiedUtc);
            entries.Add(new FileEntry(
                file.Name,
                SshLocation.Build(connectionId, child),
                directory,
                directory ? 0 : Math.Max(0, file.Size),
                modified,
                hidden,
                false,
                null,
                Created: modified));
        }

        entries.Sort((left, right) =>
        {
            var byKind = right.IsDirectory.CompareTo(left.IsDirectory);
            return byKind != 0 ? byKind : StringComparer.OrdinalIgnoreCase.Compare(left.Name, right.Name);
        });

        return entries;
    }

    private static SshConnection? FindProfile(string? id)
    {
        if (string.IsNullOrWhiteSpace(id))
            return null;

        return SettingsService.Instance.Current.SshConnections?.FirstOrDefault(connection =>
            string.Equals(connection.Id, id, StringComparison.Ordinal));
    }

    private async Task<SshSession?> EnsureSessionAsync(SshConnection profile)
    {
        if (_sessions.TryGetValue(profile.Id, out var current) && current.IsConnected)
            return current;

        var hasSecret = _secrets.TryGetValue(profile.Id, out var secret);
        var usesSystem = UsesSystemSsh(profile);
        // A system-SSH profile or a key connection without a cached passphrase can reopen by
        // itself (for example a tab restored at launch). Encrypted built-in keys simply fail here
        // with passphrase_required and the user reconnects from the SSH panel.
        if (!hasSecret && !usesSystem
            && !string.Equals(profile.Auth?.Trim(), "key", StringComparison.OrdinalIgnoreCase))
            return null;

        await _connectGate.WaitAsync();
        try
        {
            if (_sessions.TryGetValue(profile.Id, out current) && current.IsConnected)
                return current;

            if (_sessions.TryRemove(profile.Id, out var dead))
                dead.Dispose();

            var result = await ConnectCoreAsync(profile,
                secret is null
                    ? new SshConnectRequest(profile.Id)
                    : new SshConnectRequest(profile.Id, secret.Password, secret.Passphrase));
            return result.Ok && _sessions.TryGetValue(profile.Id, out current) ? current : null;
        }
        finally
        {
            _connectGate.Release();
        }
    }

    private async Task<SshConnectPayload> ConnectCoreAsync(SshConnection profile, SshConnectRequest request)
    {
        var host = profile.Host?.Trim() ?? "";
        if (host.Length == 0)
            return Fail("invalid", "The SSH connection has an invalid host.");

        if (UsesSystemSsh(profile))
            return await ConnectSystemAsync(profile);

        var username = profile.Username?.Trim() ?? "";
        var auth = (profile.Auth ?? "password").Trim().ToLowerInvariant();
        if (username.Length == 0 || profile.Port is < 1 or > 65535 || auth is not ("password" or "key"))
            return Fail("invalid", "The SSH connection has an invalid host, user, port or authentication method.");

        PrivateKeyFile? keyFile = null;
        if (auth == "key")
        {
            var keyId = profile.KeyId?.Trim() ?? "";
            var configuredPath = KeyPathFor(profile, SettingsService.Instance.Current.SshKeys, out var keyError);
            if (keyError is not null)
                return Fail("key_error", keyError);

            string? keyPath;
            try
            {
                keyPath = ResolveKeyPath(configuredPath);
            }
            catch (Exception ex)
            {
                return Fail("key_error", ex.Message);
            }

            if (keyPath is null || !File.Exists(keyPath))
                return Fail("key_error", "The private key file does not exist.");

            if (IsPublicKeyPath(keyPath))
                return Fail("public_key_selected",
                    "The selected file is a public key (.pub). Choose the private key without the .pub extension; "
                    + "the public key belongs in the server's ~/.ssh/authorized_keys.");

            // Like ssh-agent, a passphrase unlocked once stays in memory for the rest of the app
            // session, shared by every connection that uses the same key file, whether through a
            // managed key or a saved legacy path.
            var unlockKey = $"path:{keyPath}";
            var passphrase = request.Passphrase;
            string? cached = null;
            var fromCache = string.IsNullOrEmpty(passphrase)
                            && _unlockedKeys.TryGetValue(unlockKey, out cached);
            if (fromCache)
                passphrase = cached;

            try
            {
                keyFile = string.IsNullOrEmpty(passphrase)
                    ? new PrivateKeyFile(keyPath)
                    : new PrivateKeyFile(keyPath, passphrase);
                _unlockedKeys[unlockKey] = passphrase ?? "";
            }
            catch (SshPassPhraseNullOrEmptyException ex)
            {
                if (fromCache)
                    _unlockedKeys.TryRemove(unlockKey, out _);
                return Fail("passphrase_required", ex.Message);
            }
            catch (Exception ex)
            {
                if (fromCache)
                    _unlockedKeys.TryRemove(unlockKey, out _);
                var code = KeyFailureCode(ex, passphrase);
                return Fail(code, ex.Message);
            }
        }
        else if (string.IsNullOrEmpty(request.Password))
        {
            return Fail("password_required", "A password is required.");
        }

        var methods = new List<AuthenticationMethod>();
        if (keyFile is not null)
        {
            methods.Add(new PrivateKeyAuthenticationMethod(username, keyFile));
        }
        else
        {
            var password = request.Password!;
            methods.Add(new PasswordAuthenticationMethod(username, password));
            var interactive = new KeyboardInteractiveAuthenticationMethod(username);
            interactive.AuthenticationPrompt += (_, e) =>
            {
                foreach (var prompt in e.Prompts)
                    prompt.Response = password;
            };
            methods.Add(interactive);
        }

        var connectionInfo = new ConnectionInfo(host, profile.Port, username, methods.ToArray())
        {
            Timeout = ConnectTimeout
        };
        var client = new SftpClient(connectionInfo)
        {
            OperationTimeout = OperationTimeout,
            KeepAliveInterval = TimeSpan.FromSeconds(30)
        };

        var known = SshHostKeyStore.Instance.Find(host, profile.Port);
        string presentedAlgorithm = "";
        string presentedFingerprint = "";
        string? hostKeyBlock = null;
        SshKnownHost? newlyTrusted = null;

        client.HostKeyReceived += (_, e) =>
        {
            presentedAlgorithm = e.HostKeyName ?? "";
            presentedFingerprint = $"SHA256:{e.FingerPrintSHA256}";

            if (known.Any(item => item.Algorithm == presentedAlgorithm && item.Fingerprint == presentedFingerprint))
            {
                e.CanTrust = true;
                return;
            }

            if (known.Count == 0 && request.TrustHostKey
                && string.Equals(request.HostKeyFingerprint, presentedFingerprint, StringComparison.Ordinal))
            {
                e.CanTrust = true;
                newlyTrusted = new SshKnownHost(host, profile.Port, presentedAlgorithm, presentedFingerprint);
                return;
            }

            e.CanTrust = false;
            hostKeyBlock = known.Count == 0 ? "host_key_unknown" : "host_key_changed";
        };

        try
        {
            await client.ConnectAsync(CancellationToken.None);

            if (hostKeyBlock is not null)
            {
                client.Dispose();
                return HostKeyFailure(hostKeyBlock, known, presentedAlgorithm, presentedFingerprint);
            }

            if (newlyTrusted is not null)
                await SshHostKeyStore.Instance.TrustAsync(newlyTrusted);

            var home = SshLocation.NormalizeAbsolute(
                Try.Run(() => client.WorkingDirectory).GetOrNull() ?? "/", "/");
            var start = SshLocation.Resolve(profile.DefaultPath, home);
            if (start != home && !await SafeExistsAsync(client, start))
                start = home;

            if (_sessions.TryRemove(profile.Id, out var previous))
                previous.Dispose();

            var session = new SshSession(new SshNetTransport(client), home, start);
            _sessions[profile.Id] = session;
            _secrets[profile.Id] = new SshSecret(request.Password, request.Passphrase);
            NotifyChanged();
            return new SshConnectPayload(true, profile.Id, SshLocation.Build(profile.Id, start));
        }
        catch (Exception) when (hostKeyBlock is not null)
        {
            client.Dispose();
            return HostKeyFailure(hostKeyBlock, known, presentedAlgorithm, presentedFingerprint);
        }
        catch (SshAuthenticationException ex)
        {
            client.Dispose();
            return Fail("auth_failed", ex.Message);
        }
        catch (Exception ex) when (ex is SshConnectionException or SshOperationTimeoutException or SocketException
                                       or IOException or TimeoutException or OperationCanceledException)
        {
            client.Dispose();
            return Fail("connection_failed", ex.Message);
        }
        catch (Exception ex)
        {
            client.Dispose();
            return Fail("connection_failed", ex.Message);
        }
    }

    private async Task<SshConnectPayload> ConnectSystemAsync(SshConnection profile)
    {
        if (profile.Port is < 0 or > 65535)
            return Fail("invalid", "The SSH connection has an invalid port.");

        SystemSshClient client;
        try
        {
            client = await SystemSshClient.ConnectAsync(profile, CancellationToken.None);
        }
        catch (SystemSshException ex)
        {
            return Fail(ex.Code, ex.Message);
        }
        catch (Exception ex)
        {
            return Fail("connection_failed", ex.Message);
        }

        try
        {
            var home = client.HomePath;
            var start = SshLocation.Resolve(profile.DefaultPath, home);
            if (start != home && !await client.ExistsAsync(start, CancellationToken.None))
                start = home;

            if (_sessions.TryRemove(profile.Id, out var previous))
                previous.Dispose();

            var session = new SshSession(client, home, start);
            _sessions[profile.Id] = session;
            _secrets.TryRemove(profile.Id, out _);
            NotifyChanged();
            return new SshConnectPayload(true, profile.Id, SshLocation.Build(profile.Id, start));
        }
        catch (Exception ex)
        {
            client.Dispose();
            return Fail("connection_failed", ex.Message);
        }
    }

    /// <summary>
    ///     A <c>.pub</c> file is the public half that belongs in the server's authorized_keys; the
    ///     client has to present the private key file next to it.
    /// </summary>
    internal static bool IsPublicKeyPath(string? path) =>
        path is not null && path.Trim().EndsWith(".pub", StringComparison.OrdinalIgnoreCase);

    /// <summary>
    ///     The private key file a built-in key connection names: a managed key's path when the
    ///     profile refers to one, otherwise its saved path (or automatic discovery when empty).
    ///     <paramref name="error" /> is set when the referenced managed key no longer exists.
    /// </summary>
    internal static string? KeyPathFor(SshConnection profile, IReadOnlyList<SshKey>? managedKeys,
        out string? error)
    {
        error = null;
        var keyId = profile.KeyId?.Trim() ?? "";
        if (keyId.Length == 0)
            return profile.KeyPath;

        var managed = managedKeys?.FirstOrDefault(key => string.Equals(key.Id, keyId, StringComparison.Ordinal));
        if (managed is null || string.IsNullOrWhiteSpace(managed.Path))
        {
            error = "The managed SSH key no longer exists.";
            return null;
        }

        return managed.Path;
    }

    /// <summary>
    ///     Drops cached passphrases whose key file is no longer managed or used by any built-in key
    ///     connection, so removing a key from the list also forgets its unlocked secret.
    /// </summary>
    internal void PruneUnlockedKeys(AppSettings settings)
    {
        if (_unlockedKeys.IsEmpty)
            return;

        var keep = new HashSet<string>(StringComparer.Ordinal);

        void Keep(string? configured)
        {
            try
            {
                if (ResolveKeyPath(configured) is { Length: > 0 } path)
                    keep.Add(path);
            }
            catch (Exception)
            {
                // An unusable path cannot match a cached file anyway.
            }
        }

        foreach (var key in settings.SshKeys ?? [])
            Keep(key.Path);

        foreach (var connection in settings.SshConnections ?? [])
        {
            if (UsesSystemSsh(connection)
                || !string.Equals(connection.Auth?.Trim(), "key", StringComparison.OrdinalIgnoreCase))
                continue;

            if (KeyPathFor(connection, settings.SshKeys, out var error) is { } configured && error is null)
                Keep(configured);
        }

        foreach (var cached in _unlockedKeys.Keys)
        {
            if (cached.StartsWith("path:", StringComparison.Ordinal)
                && !keep.Contains(cached["path:".Length..]))
                _unlockedKeys.TryRemove(cached, out _);
        }
    }

    private static string KeyFailureCode(Exception exception, string? passphrase)
    {
        if (exception is SshPassPhraseNullOrEmptyException)
            return "passphrase_required";

        // SSH.NET reports a wrong passphrase as a generic SshException (the OpenSSH random-check
        // bytes did not match), without mentioning passphrases, so a supplied passphrase that still
        // fails to open the key is treated as the wrong one.
        if (!string.IsNullOrEmpty(passphrase))
            return "invalid_passphrase";

        var detail = $"{exception.Message} {exception.InnerException?.Message}";
        var mentionsPassphrase = detail.Contains("passphrase", StringComparison.OrdinalIgnoreCase)
                                 || detail.Contains("encrypted", StringComparison.OrdinalIgnoreCase)
                                 || detail.Contains("password", StringComparison.OrdinalIgnoreCase);

        return mentionsPassphrase ? "passphrase_required" : "key_error";
    }

    private static SshConnectPayload HostKeyFailure(string code, IReadOnlyList<SshKnownHost> known,
        string algorithm, string fingerprint) =>
        new(false,
            ErrorCode: code,
            Error: code == "host_key_unknown"
                ? "The server's host key has not been trusted yet."
                : "The server's host key differs from the one previously trusted for this host.",
            HostKeyAlgorithm: algorithm,
            HostKeyFingerprint: fingerprint,
            ExpectedHostKeyFingerprint: known.FirstOrDefault()?.Fingerprint);

    private static SshConnectPayload Fail(string code, string? error) =>
        new(false, ErrorCode: code, Error: error);

    private static async Task<bool> SafeExistsAsync(SftpClient client, string path)
    {
        try
        {
            return await client.ExistsAsync(path, CancellationToken.None);
        }
        catch
        {
            return false;
        }
    }

    private static async Task<T> WithSessionAsync<T>(SshSession session,
        Func<ISshTransport, CancellationToken, Task<T>> action, CancellationToken token)
    {
        await session.Gate.WaitAsync(token);
        try
        {
            return await action(session.Transport, token);
        }
        finally
        {
            session.Gate.Release();
        }
    }

    private static async Task WithSessionAsync(SshSession session,
        Func<ISshTransport, CancellationToken, Task> action, CancellationToken token)
    {
        await session.Gate.WaitAsync(token);
        try
        {
            await action(session.Transport, token);
        }
        finally
        {
            session.Gate.Release();
        }
    }

    private void InvalidateIfDisconnected(string connectionId, SshSession session)
    {
        if (session.IsConnected)
            return;

        if (_sessions.TryGetValue(connectionId, out var current) && ReferenceEquals(current, session))
        {
            _sessions.TryRemove(connectionId, out _);
            session.Dispose();
            NotifyChanged();
        }
    }

    private static string? ResolveKeyPath(string? configured)
    {
        var home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        var value = configured?.Trim() ?? "";
        if (value.Length == 0)
        {
            var candidates = new[]
            {
                Path.Combine(home, ".ssh", "id_ed25519"),
                Path.Combine(home, ".ssh", "id_ecdsa"),
                Path.Combine(home, ".ssh", "id_rsa")
            };
            return candidates.FirstOrDefault(File.Exists);
        }

        if (value == "~")
            value = home;
        else if (value.StartsWith("~/", StringComparison.Ordinal) || value.StartsWith("~\\", StringComparison.Ordinal))
            value = Path.Combine(home, value[2..]);

        return Path.GetFullPath(value);
    }

    private static long ToUnixMilliseconds(DateTime value)
    {
        if (value == default)
            return 0;

        var utc = value.Kind == DateTimeKind.Utc ? value : DateTime.SpecifyKind(value, DateTimeKind.Utc);
        return new DateTimeOffset(utc).ToUnixTimeMilliseconds();
    }

    private static string LocalCachePath(string connectionId, string remotePath)
    {
        var normalized = SshLocation.NormalizeAbsolute(remotePath, "/");
        var segments = normalized.Split('/', StringSplitOptions.RemoveEmptyEntries);
        var name = segments.Length > 0 ? SafeFileName(segments[^1]) : "file";
        var hash = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(normalized)))[..12];
        return Path.Combine(Constants.TempDirectory, "yafm-ssh", SafeFileName(connectionId), hash, name);
    }

    private static string SafeFileName(string value)
    {
        var invalid = Path.GetInvalidFileNameChars();
        var builder = new StringBuilder(value.Length);
        foreach (var character in value)
            builder.Append(invalid.Contains(character) || character == ':' || char.IsControl(character)
                ? '_'
                : character);

        var clean = builder.ToString().Trim();
        if (clean.Length == 0 || clean is "." or "..")
            clean = "item";

        return clean.Length > 120 ? clean[..120] : clean;
    }

    private SshStatusPayload StatusPayload() =>
        new(_sessions
            .Where(pair => pair.Value.IsConnected)
            .Select(pair => new SshConnectionStatus(pair.Key, true, pair.Value.StartPath))
            .ToList());

    private static void NotifyChanged()
    {
        Try.Run(() =>
            {
                if (!WindowManager.Instance.IsWebViewReady)
                    return;

                WindowManager.Instance.RunOnMainWindow(() =>
                    WindowManager.Instance.Notify("ssh.changed", new OkPayload()));
            })
            .OnFailure(ex => Constants.Logger.Debug(ex, "Failed to push ssh.changed"));
    }
}
