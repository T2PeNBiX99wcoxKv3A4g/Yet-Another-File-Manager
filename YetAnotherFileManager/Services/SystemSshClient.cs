using System.Buffers.Binary;
using System.ComponentModel;
using System.Diagnostics;
using System.Globalization;
using System.Text;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

internal sealed class SystemSshException(string code, string message) : Exception(message)
{
    public string Code { get; } = code;
}

/// <summary>
///     A small SFTP v3 client speaking over the stdio of the system OpenSSH client
///     (<c>ssh -s ... sftp</c>). Authentication, <c>~/.ssh/config</c>, ssh-agent, ProxyJump and
///     known_hosts therefore follow the user's installed OpenSSH instead of the built-in library.
/// </summary>
internal sealed class SystemSshClient : ISshTransport
{
    private const byte Init = 1;
    private const byte Version = 2;
    private const byte Open = 3;
    private const byte Close = 4;
    private const byte Read = 5;
    private const byte OpenDirectory = 11;
    private const byte ReadDirectory = 12;
    private const byte RealPath = 16;
    private const byte Stat = 17;
    private const byte Status = 101;
    private const byte Handle = 102;
    private const byte Data = 103;
    private const byte Name = 104;
    private const byte Attrs = 105;
    private const uint StatusOk = 0;
    private const uint StatusEof = 1;
    private const uint StatusNoSuchFile = 2;
    private const uint StatusPermissionDenied = 3;
    private const uint ReadChunk = 32768;

    private readonly Process _process;
    private readonly Stream _input;
    private readonly Stream _output;
    private readonly Task<string> _stderr;
    private bool _disposed;

    private SystemSshClient(Process process, Stream input, Stream output, Task<string> stderr)
    {
        _process = process;
        _input = input;
        _output = output;
        _stderr = stderr;
    }

    public string HomePath { get; private set; } = "/";
    public bool IsConnected => !_disposed && !_process.HasExited;

    public static async Task<SystemSshClient> ConnectAsync(SshConnection profile, CancellationToken token,
        IReadOnlyList<string>? extraArguments = null)
    {
        var host = profile.Host?.Trim() ?? "";
        var username = profile.Username?.Trim() ?? "";
        var start = new ProcessStartInfo(ResolveOpenSshBinary("ssh"))
        {
            UseShellExecute = false,
            RedirectStandardInput = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            CreateNoWindow = true
        };

        start.ArgumentList.Add("-T");
        start.ArgumentList.Add("-s");
        start.ArgumentList.Add("-o");
        start.ArgumentList.Add("BatchMode=yes");
        start.ArgumentList.Add("-o");
        start.ArgumentList.Add("StrictHostKeyChecking=accept-new");
        start.ArgumentList.Add("-o");
        start.ArgumentList.Add("ConnectTimeout=15");
        start.ArgumentList.Add("-o");
        start.ArgumentList.Add("ServerAliveInterval=30");
        start.ArgumentList.Add("-o");
        start.ArgumentList.Add("LogLevel=ERROR");
        if (profile.Port is >= 1 and <= 65535 && profile.Port != 22)
        {
            start.ArgumentList.Add("-p");
            start.ArgumentList.Add(profile.Port.ToString(CultureInfo.InvariantCulture));
        }
        if (username.Length > 0)
        {
            start.ArgumentList.Add("-l");
            start.ArgumentList.Add(username);
        }
        if (extraArguments is not null)
        {
            foreach (var argument in extraArguments)
                start.ArgumentList.Add(argument);
        }
        start.ArgumentList.Add(host);
        start.ArgumentList.Add("sftp");

        Process? process = null;
        try
        {
            process = Process.Start(start);
            if (process is null)
                throw new SystemSshException("system_ssh_missing", "The system OpenSSH client (ssh) could not be started.");
        }
        catch (Win32Exception)
        {
            process?.Dispose();
            throw new SystemSshException("system_ssh_missing",
                "The system OpenSSH client (ssh) was not found. Install OpenSSH or use the built-in client.");
        }

        var stderr = process.StandardError.ReadToEndAsync();
        var client = new SystemSshClient(process, process.StandardInput.BaseStream, process.StandardOutput.BaseStream, stderr);
        try
        {
            using var timeout = CancellationTokenSource.CreateLinkedTokenSource(token);
            timeout.CancelAfter(TimeSpan.FromSeconds(20));
            await client.HandshakeAsync(timeout.Token);
            client.HomePath = await client.RealPathAsync(".", timeout.Token);
            return client;
        }
        catch (Exception ex)
        {
            var detail = "";
            try
            {
                detail = (await stderr.WaitAsync(TimeSpan.FromSeconds(2))).Trim();
            }
            catch
            {
                // No stderr arrived before the process had to be killed.
            }

            try
            {
                if (!process.HasExited)
                    process.Kill(true);
            }
            catch
            {
                // The client may have closed on its own while failing.
            }

            client.Dispose();
            var message = detail.Length > 0 ? detail : ex.Message;
            throw new SystemSshException(ClassifyError(ex, detail), message);
        }
    }

    public async Task<IReadOnlyList<SshRemoteItem>> ListDirectoryAsync(string path, CancellationToken token)
    {
        await SendRequestAsync(OpenDirectory, stream => SshWire.WriteString(stream, path), token);
        var handle = await ReadHandleAsync(token);
        try
        {
            var items = new List<SshRemoteItem>();
            while (true)
            {
                await SendRequestAsync(ReadDirectory, stream => SshWire.WriteBytes(stream, handle), token);
                var (type, payload) = await ReadPacketAsync(token);
                if (type == Status)
                {
                    var status = ReadStatus(payload);
                    if (status.Code == StatusEof)
                        break;
                    throw status.ToException(path);
                }

                EnsureResponse(type, Name, payload);
                var reader = new SshReader(payload);
                reader.ReadUInt32(); // request id
                var count = reader.ReadUInt32();
                for (var index = 0; index < count; index++)
                {
                    var name = reader.ReadString();
                    var longname = reader.ReadString();
                    var attributes = ReadAttributes(ref reader);
                    if (name is "." or "..")
                        continue;

                    var directory = attributes.Mode is { } mode
                        ? (mode & 0xF000) == 0x4000
                        : longname.StartsWith('d');
                    var modified = attributes.Modified is { } seconds
                        ? DateTimeOffset.FromUnixTimeSeconds(seconds).UtcDateTime
                        : default;
                    items.Add(new SshRemoteItem(name, directory, directory ? 0 : (long)attributes.Size, modified));
                }
            }

            return items;
        }
        finally
        {
            await CloseHandleQuietlyAsync(handle, token);
        }
    }

    public async Task DownloadFileAsync(string path, Stream destination, CancellationToken token)
    {
        await SendRequestAsync(Open, stream =>
        {
            SshWire.WriteString(stream, path);
            SshWire.WriteUInt32(stream, 1); // SSH_FXF_READ
            SshWire.WriteUInt32(stream, 0); // empty attrs
        }, token);
        var handle = await ReadHandleAsync(token);
        try
        {
            ulong offset = 0;
            while (true)
            {
                await SendRequestAsync(Read, stream =>
                {
                    SshWire.WriteBytes(stream, handle);
                    SshWire.WriteUInt64(stream, offset);
                    SshWire.WriteUInt32(stream, ReadChunk);
                }, token);
                var (type, payload) = await ReadPacketAsync(token);
                if (type == Status)
                {
                    var status = ReadStatus(payload);
                    if (status.Code == StatusEof)
                        break;
                    throw status.ToException(path);
                }

                EnsureResponse(type, Data, payload);
                var reader = new SshReader(payload);
                reader.ReadUInt32(); // request id
                var data = reader.ReadBytes();
                if (data.Length == 0)
                    break;
                await destination.WriteAsync(data, token);
                offset += (ulong)data.Length;
            }
        }
        finally
        {
            await CloseHandleQuietlyAsync(handle, token);
        }
    }

    public async Task<bool> ExistsAsync(string path, CancellationToken token)
    {
        try
        {
            await SendRequestAsync(Stat, stream => SshWire.WriteString(stream, path), token);
            var (type, payload) = await ReadPacketAsync(token);
            EnsureResponse(type, Attrs, payload);
            return true;
        }
        catch
        {
            return false;
        }
    }

    public static async Task ForgetKnownHostAsync(string host, int port)
    {
        try
        {
            var start = new ProcessStartInfo(ResolveOpenSshBinary("ssh-keygen"))
            {
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true
            };
            start.ArgumentList.Add("-R");
            start.ArgumentList.Add(port is >= 1 and <= 65535 && port != 22 ? $"[{host}]:{port}" : host);
            using var process = Process.Start(start);
            if (process is null)
                return;

            using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(5));
            try
            {
                await process.WaitForExitAsync(timeout.Token);
            }
            catch (OperationCanceledException)
            {
                try
                {
                    process.Kill(true);
                }
                catch
                {
                    // The helper already exited.
                }
            }
        }
        catch
        {
            // Removing a known-host entry is best effort; the system ssh error still names the host.
        }
    }

    public void Dispose()
    {
        if (_disposed)
            return;

        _disposed = true;
        try
        {
            _input.Dispose();
        }
        catch
        {
            // The pipe may already be closed by ssh.
        }

        try
        {
            if (!_process.HasExited)
            {
                _process.Kill(true);
                _process.WaitForExit(2000);
            }
        }
        catch
        {
            // The process ended between the check and the kill.
        }

        try
        {
            _process.Dispose();
        }
        catch
        {
            // Nothing else owns the handle.
        }

        _ = _stderr.ContinueWith(static task => _ = task.Exception,
            CancellationToken.None, TaskContinuationOptions.OnlyOnFaulted, TaskScheduler.Default);
    }

    private async Task HandshakeAsync(CancellationToken token)
    {
        using var payload = new MemoryStream();
        SshWire.WriteUInt32(payload, 3);
        await SendPacketAsync(Init, payload.ToArray(), token);
        var (type, _) = await ReadPacketAsync(token);
        if (type != Version)
            throw new IOException("The OpenSSH client did not start the SFTP subsystem.");
    }

    private async Task<string> RealPathAsync(string path, CancellationToken token)
    {
        await SendRequestAsync(RealPath, stream => SshWire.WriteString(stream, path), token);
        var (type, payload) = await ReadPacketAsync(token);
        EnsureResponse(type, Name, payload);
        var reader = new SshReader(payload);
        reader.ReadUInt32(); // request id
        var count = reader.ReadUInt32();
        if (count == 0)
            return "/";

        var value = reader.ReadString();
        return SshLocation.NormalizeAbsolute(value, "/");
    }

    private async Task<byte[]> ReadHandleAsync(CancellationToken token)
    {
        var (type, payload) = await ReadPacketAsync(token);
        EnsureResponse(type, Handle, payload);
        var reader = new SshReader(payload);
        reader.ReadUInt32(); // request id
        return reader.ReadBytes();
    }

    private async Task SendRequestAsync(byte type, Action<Stream> payload, CancellationToken token)
    {
        using var body = new MemoryStream();
        SshWire.WriteUInt32(body, _nextId++);
        payload(body);
        await SendPacketAsync(type, body.ToArray(), token);
    }

    private uint _nextId = 1;

    private async Task SendPacketAsync(byte type, byte[] payload, CancellationToken token)
    {
        var packet = new byte[5 + payload.Length];
        BinaryPrimitives.WriteUInt32BigEndian(packet, (uint)(1 + payload.Length));
        packet[4] = type;
        payload.CopyTo(packet.AsSpan(5));
        await _input.WriteAsync(packet, token).AsTask().WaitAsync(token);
        await _input.FlushAsync(token).WaitAsync(token);
    }

    private async Task<(byte Type, byte[] Payload)> ReadPacketAsync(CancellationToken token)
    {
        var header = new byte[4];
        await ReadExactAsync(header, token);
        var length = BinaryPrimitives.ReadUInt32BigEndian(header);
        if (length is < 1 or > 16 * 1024 * 1024)
            throw new IOException("The SFTP server sent an invalid packet length.");

        var packet = new byte[length];
        await ReadExactAsync(packet, token);
        return (packet[0], packet[1..]);
    }

    private async Task ReadExactAsync(byte[] buffer, CancellationToken token)
    {
        var read = 0;
        while (read < buffer.Length)
        {
            var got = await _output.ReadAsync(buffer.AsMemory(read), token).AsTask().WaitAsync(token);
            if (got == 0)
                throw new EndOfStreamException("The SSH connection closed unexpectedly.");
            read += got;
        }
    }

    private async Task CloseHandleQuietlyAsync(byte[] handle, CancellationToken token)
    {
        try
        {
            await SendRequestAsync(Close, stream => SshWire.WriteBytes(stream, handle), token);
            await ReadPacketAsync(token);
        }
        catch
        {
            // A failed close must not hide the operation's own result or error.
        }
    }

    private static void EnsureResponse(byte type, byte expected, byte[] payload)
    {
        if (type == Status)
            throw ReadStatus(payload).ToException("");

        if (type != expected)
            throw new IOException($"Unexpected SFTP response type {type}.");
    }

    private static SftpStatus ReadStatus(byte[] payload)
    {
        var reader = new SshReader(payload);
        reader.ReadUInt32(); // request id
        var code = reader.ReadUInt32();
        var message = "";
        try
        {
            if (reader.HasRemaining)
                message = reader.ReadString();
        }
        catch
        {
            // A missing status text still leaves the numeric status usable.
        }

        return new SftpStatus(code, message);
    }

    private static SftpAttributes ReadAttributes(ref SshReader reader)
    {
        var flags = reader.ReadUInt32();
        ulong size = 0;
        uint? mode = null;
        uint? modified = null;
        if ((flags & 0x00000001) != 0)
            size = reader.ReadUInt64();
        if ((flags & 0x00000002) != 0)
        {
            reader.ReadUInt32();
            reader.ReadUInt32();
        }
        if ((flags & 0x00000004) != 0)
            mode = reader.ReadUInt32();
        if ((flags & 0x00000008) != 0)
        {
            reader.ReadUInt32(); // atime
            modified = reader.ReadUInt32();
        }
        if ((flags & 0x80000000) != 0)
        {
            var extended = reader.ReadUInt32();
            for (var index = 0; index < extended; index++)
            {
                reader.ReadString();
                reader.ReadString();
            }
        }

        return new SftpAttributes(size, mode, modified);
    }

    private static string ClassifyError(Exception exception, string stderr)
    {
        if (exception is SystemSshException ssh)
            return ssh.Code;

        var detail = $"{stderr} {exception.Message}";
        if (detail.Contains("Permission denied", StringComparison.OrdinalIgnoreCase)
            || detail.Contains("Authentication failed", StringComparison.OrdinalIgnoreCase)
            || detail.Contains("Too many authentication failures", StringComparison.OrdinalIgnoreCase))
            return "auth_failed";

        if (detail.Contains("Host key verification failed", StringComparison.OrdinalIgnoreCase)
            || detail.Contains("REMOTE HOST IDENTIFICATION HAS CHANGED", StringComparison.OrdinalIgnoreCase))
            return "host_key_failed";

        return "connection_failed";
    }

    private static string ResolveOpenSshBinary(string name)
    {
        if (!OperatingSystem.IsWindows())
            return name;

        var directory = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.System), "OpenSSH");
        var executable = Path.Combine(directory, $"{name}.exe");
        return File.Exists(executable) ? executable : name;
    }

    private readonly record struct SftpStatus(uint Code, string Message)
    {
        public Exception ToException(string path) => Code switch
        {
            StatusNoSuchFile => new FileNotFoundException(
                Message.Length > 0 ? Message : $"No such file or directory: {path}"),
            StatusPermissionDenied => new UnauthorizedAccessException(
                Message.Length > 0 ? Message : $"Permission denied: {path}"),
            _ => new IOException(
                Message.Length > 0 ? Message : $"SFTP request failed (status {Code}): {path}")
        };
    }

    private readonly record struct SftpAttributes(ulong Size, uint? Mode, uint? Modified);

    private ref struct SshReader(ReadOnlySpan<byte> data)
    {
        private readonly ReadOnlySpan<byte> _data = data;
        private int _position;

        public bool HasRemaining => _position < _data.Length;

        public uint ReadUInt32()
        {
            Ensure(4);
            var value = BinaryPrimitives.ReadUInt32BigEndian(_data[_position..]);
            _position += 4;
            return value;
        }

        public ulong ReadUInt64()
        {
            Ensure(8);
            var value = BinaryPrimitives.ReadUInt64BigEndian(_data[_position..]);
            _position += 8;
            return value;
        }

        public byte[] ReadBytes()
        {
            var length = ReadUInt32();
            if (length > int.MaxValue)
                throw new IOException("The SFTP string is too large.");

            Ensure((int)length);
            var value = _data.Slice(_position, (int)length).ToArray();
            _position += (int)length;
            return value;
        }

        public string ReadString() => Encoding.UTF8.GetString(ReadBytes());

        private void Ensure(int count)
        {
            if (_position + count > _data.Length)
                throw new IOException("The SFTP packet ended unexpectedly.");
        }
    }

    private static class SshWire
    {
        public static void WriteUInt32(Stream stream, uint value)
        {
            Span<byte> buffer = stackalloc byte[4];
            BinaryPrimitives.WriteUInt32BigEndian(buffer, value);
            stream.Write(buffer);
        }

        public static void WriteUInt64(Stream stream, ulong value)
        {
            Span<byte> buffer = stackalloc byte[8];
            BinaryPrimitives.WriteUInt64BigEndian(buffer, value);
            stream.Write(buffer);
        }

        public static void WriteBytes(Stream stream, ReadOnlySpan<byte> value)
        {
            WriteUInt32(stream, (uint)value.Length);
            stream.Write(value);
        }

        public static void WriteString(Stream stream, string value) =>
            WriteBytes(stream, Encoding.UTF8.GetBytes(value));
    }
}
