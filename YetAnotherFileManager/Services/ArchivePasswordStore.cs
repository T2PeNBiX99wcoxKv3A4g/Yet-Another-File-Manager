using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Keeps the archive password manager in one encrypted file beside the settings. On Windows the
///     payload is protected by DPAPI for the current user; on Linux an AES-GCM key file owned by the
///     user protects it. Archive passwords are a convenience rather than high-value secrets, so the
///     file is protected at rest and the password never appears on disk in plain text.
/// </summary>
internal sealed class ArchivePasswordStore
{
    private const byte Version = 1;
    private const byte DpapiMode = 1;
    private const byte SoftwareMode = 2;

    private const int KeySize = 32;
    private const int NonceSize = 12;
    private const int TagSize = 16;

    private static readonly byte[] Magic = [.. "YFAP"u8];
    private static readonly byte[] Entropy = [.. "YetAnotherFileManager/ArchivePasswords/v1"u8];

    public static ArchivePasswordStore Instance { get; } = new(Constants.SettingsDirectory);

    private readonly string _directory;
    private readonly string _filePath;
    private readonly string _keyPath;
    private readonly Lock _gate = new();
    private ArchivePasswordState? _state;

    internal ArchivePasswordStore(string directory)
    {
        _directory = directory;
        _filePath = Path.Combine(directory, "archive-passwords.bin");
        _keyPath = Path.Combine(directory, "archive-passwords.key");
    }

    /// <summary>The saved passwords and remembered archives, newest first, for the settings page.</summary>
    public ArchivePasswordState Snapshot()
    {
        lock (_gate)
            return SnapshotLocked(LoadLocked());
    }

    /// <summary>The stored password for an archive when automatic decryption is allowed for it.</summary>
    public string? FindAutoDecrypt(string archivePath)
    {
        if (string.IsNullOrWhiteSpace(archivePath))
            return null;

        var full = FullPath(archivePath);

        lock (_gate)
        {
            var state = LoadLocked();

            foreach (var entry in state.Archives)
            {
                if (entry.AutoDecrypt && entry.Password.Length > 0
                    && string.Equals(FullPath(entry.Path), full, PathComparison.Comparison))
                    return entry.Password;
            }

            return null;
        }
    }

    /// <summary>
    ///     Records a password that just decrypted <paramref name="archivePath" />. An archive's
    ///     existing auto-decrypt choice is kept, so a manual retry after disabling it does not turn
    ///     automatic decryption back on behind the user's back; a new archive starts enabled.
    /// </summary>
    public ArchivePasswordState Remember(string archivePath, string password)
    {
        if (password.Length == 0)
            return Snapshot();

        var full = string.IsNullOrWhiteSpace(archivePath) ? "" : FullPath(archivePath);
        var now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();

        lock (_gate)
        {
            var state = LoadLocked();
            var passwords = state.Passwords.ToList();
            var archives = state.Archives.ToList();

            var passwordIndex = passwords.FindIndex(entry => entry.Password == password);
            if (passwordIndex >= 0)
                passwords[passwordIndex] = passwords[passwordIndex] with { LastUsed = now };
            else
                passwords.Add(new(password, now, now));

            if (full.Length > 0)
            {
                var archiveIndex = archives.FindIndex(entry =>
                    string.Equals(FullPath(entry.Path), full, PathComparison.Comparison));

                if (archiveIndex >= 0)
                {
                    archives[archiveIndex] = archives[archiveIndex] with
                    {
                        Path = full,
                        Password = password,
                        LastUsed = now
                    };
                }
                else
                {
                    archives.Add(new(full, password, true, now));
                }
            }

            _state = new(passwords, archives);
            SaveLocked(_state);
            return SnapshotLocked(_state);
        }
    }

    /// <summary>Turns automatic decryption on or off for one remembered archive.</summary>
    public ArchivePasswordState SetAutoDecrypt(string archivePath, bool enabled)
    {
        if (string.IsNullOrWhiteSpace(archivePath))
            return Snapshot();

        var full = FullPath(archivePath);

        lock (_gate)
        {
            var state = LoadLocked();
            var archives = state.Archives.ToList();
            var archiveIndex = archives.FindIndex(entry =>
                string.Equals(FullPath(entry.Path), full, PathComparison.Comparison));

            if (archiveIndex < 0)
                return SnapshotLocked(state);

            archives[archiveIndex] = archives[archiveIndex] with { AutoDecrypt = enabled };
            _state = state with { Archives = archives };
            SaveLocked(_state);
            return SnapshotLocked(_state);
        }
    }

    /// <summary>Forgets one remembered archive; its password stays available in the password list.</summary>
    public ArchivePasswordState ForgetArchive(string archivePath)
    {
        if (string.IsNullOrWhiteSpace(archivePath))
            return Snapshot();

        var full = FullPath(archivePath);

        lock (_gate)
        {
            var state = LoadLocked();
            var archives = state.Archives
                .Where(entry => !string.Equals(FullPath(entry.Path), full, PathComparison.Comparison))
                .ToList();

            if (archives.Count == state.Archives.Count)
                return SnapshotLocked(state);

            _state = state with { Archives = archives };
            SaveLocked(_state);
            return SnapshotLocked(_state);
        }
    }

    /// <summary>Removes a saved password and every remembered archive that used it.</summary>
    public ArchivePasswordState RemovePassword(string password)
    {
        if (password.Length == 0)
            return Snapshot();

        lock (_gate)
        {
            var state = LoadLocked();
            var passwords = state.Passwords.Where(entry => entry.Password != password).ToList();
            var archives = state.Archives.Where(entry => entry.Password != password).ToList();

            if (passwords.Count == state.Passwords.Count && archives.Count == state.Archives.Count)
                return SnapshotLocked(state);

            _state = new(passwords, archives);
            SaveLocked(_state);
            return SnapshotLocked(_state);
        }
    }

    private ArchivePasswordState LoadLocked()
    {
        if (_state is not null)
            return _state;

        _state = ReadLocked();
        return _state;
    }

    private ArchivePasswordState ReadLocked()
    {
        if (!File.Exists(_filePath))
            return new([], []);

        try
        {
            var file = File.ReadAllBytes(_filePath);
            if (file.Length < Magic.Length + 2 || !file.AsSpan(0, Magic.Length).SequenceEqual(Magic)
                || file[Magic.Length] != Version)
                return new([], []);

            var body = file.AsSpan(Magic.Length + 2);

            var payload = file[Magic.Length + 1] switch
            {
                DpapiMode when OperatingSystem.IsWindows() => ProtectedData.Unprotect([.. body], Entropy,
                    DataProtectionScope.CurrentUser),
                SoftwareMode => UnprotectWithSoftwareKey(body),
                _ => null
            };

            if (payload is null)
                return new([], []);

            try
            {
                var state = JsonSerializer.Deserialize(payload, AppJsonContext.Default.ArchivePasswordState);
                return state is null
                    ? new([], [])
                    : new(state.Passwords ?? [], state.Archives ?? []);
            }
            finally
            {
                CryptographicOperations.ZeroMemory(payload);
            }
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not read the saved archive passwords");
            return new([], []);
        }
    }

    private void SaveLocked(ArchivePasswordState state)
    {
        if (state.Passwords.Count == 0 && state.Archives.Count == 0)
        {
            Try.Run(() =>
            {
                if (File.Exists(_filePath))
                    File.Delete(_filePath);
            });
            return;
        }

        byte[]? payload = null;

        try
        {
            Directory.CreateDirectory(_directory);

            payload = JsonSerializer.SerializeToUtf8Bytes(state,
                AppJsonContext.Default.ArchivePasswordState);
            var (mode, body) = Protect(payload);

            var file = new byte[Magic.Length + 2 + body.Length];
            Magic.CopyTo(file, 0);
            file[Magic.Length] = Version;
            file[Magic.Length + 1] = mode;
            body.CopyTo(file, Magic.Length + 2);

            var temporary = _filePath + ".tmp";
            File.WriteAllBytes(temporary, file);

            if (!OperatingSystem.IsWindows())
                File.SetUnixFileMode(temporary, UnixFileMode.UserRead | UnixFileMode.UserWrite);

            File.Move(temporary, _filePath, true);
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not save the archive passwords");
        }
        finally
        {
            if (payload is not null)
                CryptographicOperations.ZeroMemory(payload);
        }
    }

    private (byte Mode, byte[] Body) Protect(byte[] payload)
    {
        if (OperatingSystem.IsWindows())
        {
            try
            {
                return (DpapiMode, ProtectedData.Protect(payload, Entropy, DataProtectionScope.CurrentUser));
            }
            catch (Exception ex)
            {
                Log.Warning(ex, "DPAPI refused the archive passwords; keeping them in memory only");
                throw;
            }
        }

        return (SoftwareMode, ProtectWithSoftwareKey(payload));
    }

    private byte[] ProtectWithSoftwareKey(byte[] payload)
    {
        var key = LoadOrCreateSoftwareKey();
        try
        {
            var nonce = RandomNumberGenerator.GetBytes(NonceSize);
            var tag = new byte[TagSize];
            var cipher = new byte[payload.Length];

            using (var aes = new AesGcm(key, TagSize))
                aes.Encrypt(nonce, payload, cipher, tag);

            var body = new byte[NonceSize + TagSize + cipher.Length];
            nonce.CopyTo(body, 0);
            tag.CopyTo(body, NonceSize);
            cipher.CopyTo(body, NonceSize + TagSize);
            return body;
        }
        finally
        {
            CryptographicOperations.ZeroMemory(key);
        }
    }

    private byte[]? UnprotectWithSoftwareKey(ReadOnlySpan<byte> body)
    {
        if (body.Length < NonceSize + TagSize)
            return null;

        var key = LoadSoftwareKey();
        if (key is null)
            return null;

        try
        {
            var nonce = body[..NonceSize].ToArray();
            var tag = body.Slice(NonceSize, TagSize).ToArray();
            var cipher = body[(NonceSize + TagSize)..].ToArray();
            var plain = new byte[cipher.Length];

            using (var aes = new AesGcm(key, TagSize))
                aes.Decrypt(nonce, cipher, tag, plain);

            return plain;
        }
        catch (CryptographicException)
        {
            return null;
        }
        finally
        {
            CryptographicOperations.ZeroMemory(key);
        }
    }

    private byte[] LoadOrCreateSoftwareKey()
    {
        if (LoadSoftwareKey() is { } existing)
            return existing;

        Directory.CreateDirectory(_directory);

        var key = RandomNumberGenerator.GetBytes(KeySize);
        var temporary = _keyPath + ".tmp";
        File.WriteAllBytes(temporary, key);

        if (!OperatingSystem.IsWindows())
            File.SetUnixFileMode(temporary, UnixFileMode.UserRead | UnixFileMode.UserWrite);

        File.Move(temporary, _keyPath, true);
        return key;
    }

    private byte[]? LoadSoftwareKey()
    {
        try
        {
            if (!File.Exists(_keyPath))
                return null;

            var key = File.ReadAllBytes(_keyPath);
            return key.Length == KeySize ? key : null;
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not read the archive password key");
            return null;
        }
    }

    private static ArchivePasswordState SnapshotLocked(ArchivePasswordState state) =>
        new(
            [.. state.Passwords.OrderByDescending(entry => entry.LastUsed)],
            [.. state.Archives
                .OrderByDescending(entry => entry.LastUsed)
                .ThenBy(entry => entry.Path, StringComparer.OrdinalIgnoreCase)]);

    private static string FullPath(string path) =>
        Try.Run(() => Path.GetFullPath(path)).GetOrElse(_ => path);
}
