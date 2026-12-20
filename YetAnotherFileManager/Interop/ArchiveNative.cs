using System.Buffers;
using System.Runtime.CompilerServices;
using System.Runtime.ExceptionServices;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using PhotinoNetUtils.Localization;
using Serilog;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Interop;

/// <summary>The writers the engine offers, numbered the way <c>yafm_archive_create</c> takes them.</summary>
internal enum ArchiveFormat : uint
{
    Zip = 1,
    SevenZip = 2,
    Tar = 3,
    Gzip = 4,
    Bzip2 = 5,
    Xz = 6,
    Zstd = 7
}

/// <summary>
///     How a new archive is written: the method and the level, the protection and its password, and
///     whether a 7z header and its file names are sealed too. The names cross as they are, so a
///     method a container cannot write fails instead of quietly becoming another one.
/// </summary>
internal sealed record CreateOptions(string Method, int Level, string Encryption, string? Password,
    bool EncryptHeader = false);

/// <summary>
///     The archive engine's C ABI: one opened archive lists its members and hands them back one at a
///     time, and one writer adds them in batches. Names, passwords and paths cross as UTF-8 in a
///     pointer and length pair, and every string the library returns is freed here, so no caller owns
///     one.
/// </summary>
/// <remarks>
///     The calls that hand back a handle or a string only answer null when they fail; the reason is
///     the thread-local last-error text, so it is read on the same thread immediately after the
///     failure. The calls that answer with a status code are turned into an
///     <see cref="ArchiveEngineException" /> here, together with the words the interface shows.
/// </remarks>
internal static unsafe class ArchiveNative
{
    /// <summary>The answer a status-returning call gives, mirroring the engine's own error type.</summary>
    private enum Served
    {
        Ok = 0,
        Unsupported = 1,
        Damaged = 2,
        PasswordRequired = 3,
        WrongPassword = 4,
        Io = 5,
        Cancelled = 6,
        Failed = 7
    }

    private static readonly delegate* unmanaged[Cdecl]<byte*, nuint, byte*, nuint, uint, nint> OpenNative;
    private static readonly delegate* unmanaged[Cdecl]<nint, nint> ListNative;
    private static readonly delegate* unmanaged[Cdecl]<nint, nuint, byte*, nuint, nint, nint, int> ExtractNative;
    private static readonly delegate* unmanaged[Cdecl]<nint, nuint, ulong, nuint, byte*, nuint, nint, nint, int> ExtractRangeNative;
    private static readonly delegate* unmanaged[Cdecl]<byte*, nuint, byte*, nuint, byte*, nuint, uint, nint, nint, int> ExtractInPlaceNative;
    private static readonly delegate* unmanaged[Cdecl]<uint, byte*, nuint, byte*, nint> CreateNative;
    private static readonly delegate* unmanaged[Cdecl]<nint, byte*, nuint, byte*, nuint, ulong, long, int> AddFileNative;
    private static readonly delegate* unmanaged[Cdecl]<nint, byte*, nuint, int> AddDirectoryNative;
    private static readonly delegate* unmanaged[Cdecl]<nint, AddEntry*, nuint, byte*, nuint, nint, nint, int> AddBatchNative;
    private static readonly delegate* unmanaged[Cdecl]<nint, int> FinishNative;
    private static readonly delegate* unmanaged[Cdecl]<nint, void> CloseNative;
    private static readonly delegate* unmanaged[Cdecl]<nint> LastErrorNative;
    private static readonly delegate* unmanaged[Cdecl]<nint, void> FreeStringNative;
    private static readonly delegate* unmanaged[Cdecl]<byte*, nuint, nint> CapabilitiesNative;
    private static readonly delegate* unmanaged[Cdecl]<byte*, nuint, int> IsEncryptedNative;

    /// <summary>The engine reports on the thread that called it, so one extraction runs at a time.</summary>
    private static Action<long, long, string>? _report;

    /// <summary>Asked by the engine whether the caller has stopped waiting.</summary>
    private static CancellationToken _cancelled;

    /// <summary>An exception thrown by a progress callback, rethrown after the native call returns.</summary>
    private static Exception? _callbackError;

    /// <summary>The report callback address, shared by every extraction.</summary>
    private static readonly nint ReportPointer =
        (nint)(delegate* unmanaged[Cdecl]<ulong, ulong, byte*, nuint, void*, int>)&Report;

    static ArchiveNative()
    {
        // The archive entry points live in the same library the filesystem helper already loaded,
        // so there is one extraction and one load rather than two racing over the same file.
        var handle = RustNative.Library;

        OpenNative = (delegate* unmanaged[Cdecl]<byte*, nuint, byte*, nuint, uint, nint>)
            NativeLibrary.GetExport(handle, "yafm_archive_open");
        ListNative = (delegate* unmanaged[Cdecl]<nint, nint>)
            NativeLibrary.GetExport(handle, "yafm_archive_list");
        ExtractNative = (delegate* unmanaged[Cdecl]<nint, nuint, byte*, nuint, nint, nint, int>)
            NativeLibrary.GetExport(handle, "yafm_archive_extract");
        ExtractRangeNative = (delegate* unmanaged[Cdecl]<nint, nuint, ulong, nuint, byte*, nuint, nint, nint, int>)
            NativeLibrary.GetExport(handle, "yafm_archive_extract_range");
        ExtractInPlaceNative = (delegate* unmanaged[Cdecl]<byte*, nuint, byte*, nuint, byte*, nuint, uint, nint, nint, int>)
            NativeLibrary.GetExport(handle, "yafm_archive_extract_in_place");
        CreateNative = (delegate* unmanaged[Cdecl]<uint, byte*, nuint, byte*, nint>)
            NativeLibrary.GetExport(handle, "yafm_archive_create");
        AddFileNative = (delegate* unmanaged[Cdecl]<nint, byte*, nuint, byte*, nuint, ulong, long, int>)
            NativeLibrary.GetExport(handle, "yafm_archive_add_file");
        AddDirectoryNative = (delegate* unmanaged[Cdecl]<nint, byte*, nuint, int>)
            NativeLibrary.GetExport(handle, "yafm_archive_add_directory");
        AddBatchNative = (delegate* unmanaged[Cdecl]<nint, AddEntry*, nuint, byte*, nuint, nint, nint, int>)
            NativeLibrary.GetExport(handle, "yafm_archive_add_batch");
        FinishNative = (delegate* unmanaged[Cdecl]<nint, int>)
            NativeLibrary.GetExport(handle, "yafm_archive_finish");
        CloseNative = (delegate* unmanaged[Cdecl]<nint, void>)
            NativeLibrary.GetExport(handle, "yafm_archive_close");
        LastErrorNative = (delegate* unmanaged[Cdecl]<nint>)
            NativeLibrary.GetExport(handle, "yafm_archive_last_error");
        FreeStringNative = (delegate* unmanaged[Cdecl]<nint, void>)
            NativeLibrary.GetExport(handle, "yafm_archive_free_string");
        CapabilitiesNative = (delegate* unmanaged[Cdecl]<byte*, nuint, nint>)
            NativeLibrary.GetExport(handle, "yafm_archive_capabilities");
        IsEncryptedNative = (delegate* unmanaged[Cdecl]<byte*, nuint, int>)
            NativeLibrary.GetExport(handle, "yafm_archive_is_encrypted");

        Log.Information("The Rust archive engine is ready");
    }

    /// <summary>Opens the archive at <paramref name="path" />, with an optional password and code page.</summary>
    public static ArchiveHandle Open(string path, string? password, int codePage)
    {
        Span<byte> pathScratch = stackalloc byte[Utf8Scratch.StackLimit];
        using var pathBytes = new Utf8Scratch(path, pathScratch);
        Span<byte> passwordScratch = stackalloc byte[Utf8Scratch.StackLimit];
        using var passwordBytes = new Utf8Scratch(password, passwordScratch, sensitive: true);
        nint handle;

        fixed (byte* pathPointer = pathBytes.Bytes)
        fixed (byte* passwordPointer = passwordBytes.Bytes)
        {
            handle = OpenNative(pathPointer, (nuint)pathBytes.Length, passwordPointer,
                (nuint)passwordBytes.Length, (uint)Math.Max(codePage, 0));
        }

        return handle != 0
            ? new(handle)
            : throw Fault(LastError(), OpenFallback);
    }

    /// <summary>
    ///     Probes what the engine can do with the file at <paramref name="path" /> without opening or
    ///     listing it, as the engine's JSON. A missing path or a directory answers a non-archive
    ///     capability object instead of failing.
    /// </summary>
    public static string Capabilities(string path)
    {
        Span<byte> scratch = stackalloc byte[Utf8Scratch.StackLimit];
        using var pathBytes = new Utf8Scratch(path, scratch);
        nint pointer;

        fixed (byte* pathPointer = pathBytes.Bytes)
        {
            pointer = CapabilitiesNative(pathPointer, (nuint)pathBytes.Length);
        }

        if (pointer == 0)
            throw Fault(LastError(), OpenFallback);

        try
        {
            return Marshal.PtrToStringUTF8(pointer) ?? "";
        }
        finally
        {
            FreeStringNative(pointer);
        }
    }

    /// <summary>
    ///     Whether the archive at <paramref name="path" /> needs a password, from the engine's
    ///     metadata probe. Unreadable or unsupported files answer false.
    /// </summary>
    public static bool IsEncrypted(string path)
    {
        Span<byte> scratch = stackalloc byte[Utf8Scratch.StackLimit];
        using var pathBytes = new Utf8Scratch(path, scratch);
        nint result;

        fixed (byte* pathPointer = pathBytes.Bytes)
        {
            result = IsEncryptedNative(pathPointer, (nuint)pathBytes.Length);
        }

        return result != 0;
    }

    /// <summary>The open archive's index as the engine's JSON, which the caller parses.</summary>
    public static string List(ArchiveHandle archive)
    {
        var pointer = ListNative(archive.Pointer);

        if (pointer == 0)
            throw Fault(LastError(), OpenFallback);

        try
        {
            return Marshal.PtrToStringUTF8(pointer) ?? "";
        }
        finally
        {
            FreeStringNative(pointer);
        }
    }

    /// <summary>
    ///     Writes one member to <paramref name="destination" />, creating the folders on the way. A
    ///     non-zero answer from <paramref name="progress" />, or a signalled token, stops the write.
    /// </summary>
    public static void Extract(ArchiveHandle archive, int index, string destination,
        Action<long, long, string>? progress = null, CancellationToken cancellationToken = default)
    {
        lock (typeof(ArchiveNative))
        {
            _report = progress;
            _cancelled = cancellationToken;
            _callbackError = null;
            Exception? callbackError = null;

            try
            {
                Span<byte> scratch = stackalloc byte[Utf8Scratch.StackLimit];
                using var destinationBytes = new Utf8Scratch(destination, scratch);
                int status;

                fixed (byte* pointer = destinationBytes.Bytes)
                {
                    status = ExtractNative(archive.Pointer, (nuint)index, pointer, (nuint)destinationBytes.Length,
                        Callback(), 0);
                }

                if (_callbackError is null)
                    Check(status);
            }
            finally
            {
                callbackError = ResetCallbacks();
            }

            Rethrow(callbackError);
        }
    }

    /// <summary>Writes <paramref name="length" /> bytes starting at <paramref name="offset" /> of one member.</summary>
    public static void ExtractRange(ArchiveHandle archive, int index, long offset, int length, string destination,
        Action<long, long, string>? progress = null, CancellationToken cancellationToken = default)
    {
        lock (typeof(ArchiveNative))
        {
            _report = progress;
            _cancelled = cancellationToken;
            _callbackError = null;
            Exception? callbackError = null;

            try
            {
                Span<byte> scratch = stackalloc byte[Utf8Scratch.StackLimit];
                using var destinationBytes = new Utf8Scratch(destination, scratch);
                int status;

                fixed (byte* pointer = destinationBytes.Bytes)
                {
                    status = ExtractRangeNative(archive.Pointer, (nuint)index, (ulong)Math.Max(offset, 0),
                        (nuint)Math.Max(length, 0), pointer, (nuint)destinationBytes.Length, Callback(), 0);
                }

                if (_callbackError is null)
                    Check(status);
            }
            finally
            {
                callbackError = ResetCallbacks();
            }

            Rethrow(callbackError);
        }
    }

    /// <summary>
    ///     Empties the archive at <paramref name="path" /> into the folder
    ///     <paramref name="destination" />: the members come out from the back of the file and it is
    ///     cut down behind each one, so the space it held is handed back as the extraction runs and
    ///     the file is gone once the last member is out. A member that is already on disk is a
    ///     failure rather than something to write over, and a cancelled run leaves what is left of the
    ///     archive closed again so it still opens. The engine answers <c>Unsupported</c> for every
    ///     container but a ZIP and a plain TAR, and for a ZIP that is split into parts.
    /// </summary>
    /// <remarks>
    ///     Progress counts uncompressed bytes written so far out of the archive's total, reported
    ///     while a large member streams as well as when each member lands; <c>name</c> is the member
    ///     being written. A non-zero answer, like a signalled token, stops the run before the next
    ///     member.
    /// </remarks>
    public static void ExtractInPlace(string path, string destination, string? password, int codePage,
        Action<long, long, string>? progress = null, CancellationToken cancellationToken = default)
    {
        lock (typeof(ArchiveNative))
        {
            _report = progress;
            _cancelled = cancellationToken;
            _callbackError = null;
            Exception? callbackError = null;

            try
            {
                Span<byte> pathScratch = stackalloc byte[Utf8Scratch.StackLimit];
                using var pathBytes = new Utf8Scratch(path, pathScratch);
                Span<byte> destinationScratch = stackalloc byte[Utf8Scratch.StackLimit];
                using var destinationBytes = new Utf8Scratch(destination, destinationScratch);
                Span<byte> passwordScratch = stackalloc byte[Utf8Scratch.StackLimit];
                using var passwordBytes = new Utf8Scratch(password, passwordScratch, sensitive: true);
                int status;

                fixed (byte* pathPointer = pathBytes.Bytes)
                fixed (byte* destinationPointer = destinationBytes.Bytes)
                fixed (byte* passwordPointer = passwordBytes.Bytes)
                {
                    status = ExtractInPlaceNative(pathPointer, (nuint)pathBytes.Length, destinationPointer,
                        (nuint)destinationBytes.Length, passwordPointer, (nuint)passwordBytes.Length,
                        (uint)Math.Max(codePage, 0), Callback(), 0);
                }

                if (_callbackError is null)
                    Check(status);
            }
            finally
            {
                callbackError = ResetCallbacks();
            }

            Rethrow(callbackError);
        }
    }

    /// <summary>Frees the engine's file and index. Only ever called once per handle.</summary>
    public static void Close(nint archive) => CloseNative(archive);

    /// <summary>
    ///     Starts a new archive at <paramref name="path" />. The settings travel as the JSON document
    ///     the engine parses, which is also why a field a container cannot use fails here instead of
    ///     being ignored.
    /// </summary>
    public static ArchiveHandle Create(ArchiveFormat format, string path, CreateOptions options)
    {
        Span<byte> scratch = stackalloc byte[Utf8Scratch.StackLimit];
        using var pathBytes = new Utf8Scratch(path, scratch);

        // The options are the one string crossing as a NUL-terminated C string, because the call has
        // no length argument for them. The source-generated context keeps the write trim-safe.
        byte[] settings = [.. JsonSerializer.SerializeToUtf8Bytes(options, AppJsonContext.Default.CreateOptions), 0];

        nint handle;

        try
        {
            fixed (byte* pathPointer = pathBytes.Bytes)
            fixed (byte* settingsPointer = settings)
            {
                handle = CreateNative((uint)format, pathPointer, (nuint)pathBytes.Length, settingsPointer);
            }
        }
        finally
        {
            CryptographicOperations.ZeroMemory(settings);
        }

        return handle != 0 ? new(handle) : throw Fault(LastError(), WriteFallback);
    }

    /// <summary>Adds one file from disk under the name it keeps inside the archive.</summary>
    public static void AddFile(ArchiveHandle archive, string name, string source, long size, long modified)
    {
        Span<byte> nameScratch = stackalloc byte[Utf8Scratch.StackLimit];
        using var nameBytes = new Utf8Scratch(name, nameScratch);
        Span<byte> sourceScratch = stackalloc byte[Utf8Scratch.StackLimit];
        using var sourceBytes = new Utf8Scratch(source, sourceScratch);
        int status;

        fixed (byte* namePointer = nameBytes.Bytes)
        fixed (byte* sourcePointer = sourceBytes.Bytes)
        {
            status = AddFileNative(archive.Pointer, namePointer, (nuint)nameBytes.Length, sourcePointer,
                (nuint)sourceBytes.Length, (ulong)Math.Max(size, 0), modified);
        }

        Check(status, WriteFallback);
    }

    /// <summary>Adds an empty folder, which is what keeps a folder that holds nothing.</summary>
    public static void AddDirectory(ArchiveHandle archive, string name)
    {
        Span<byte> scratch = stackalloc byte[Utf8Scratch.StackLimit];
        using var nameBytes = new Utf8Scratch(name, scratch);
        int status;

        fixed (byte* namePointer = nameBytes.Bytes)
        {
            status = AddDirectoryNative(archive.Pointer, namePointer, (nuint)nameBytes.Length);
        }

        Check(status, WriteFallback);
    }

    /// <summary>
    ///     Adds members in order, packing their names and source paths into one UTF-8 arena per
    ///     bounded chunk so one native call writes the chunk. Progress reports after each file and a
    ///     non-zero cancellation answer stops before the next member. A single entry larger than the
    ///     256 KiB arena limit gets a chunk of its own, provided its lengths and arena offsets fit in
    ///     32 bits and its arena fits an int.
    /// </summary>
    public static void AddBatch(ArchiveHandle archive, IReadOnlyList<ArchiveAddItem> items,
        Action<long, long, string>? report = null, CancellationToken token = default)
    {
        token.ThrowIfCancellationRequested();

        const int maxEntries = 1024;
        const int maxArena = 256 * 1024;

        lock (typeof(ArchiveNative))
        {
            var totalFiles = 0;

            foreach (var item in items)
            {
                if (!item.IsDirectory)
                    totalFiles++;
            }

            long completed = 0;
            _report = report is null
                ? null
                : (_, _, name) => report(++completed, totalFiles, name);
            _cancelled = token;
            _callbackError = null;
            Exception? callbackError = null;

            try
            {
                for (var start = 0; start < items.Count;)
                {
                    token.ThrowIfCancellationRequested();

                    var end = start;
                    long arenaLength = 0;

                    while (end < items.Count && end - start < maxEntries)
                    {
                        var item = items[end];
                        var nameLength = Encoding.UTF8.GetByteCount((item.Name ?? "").AsSpan());
                        var sourceLength = item.Source is { } source
                            ? Encoding.UTF8.GetByteCount(source.AsSpan())
                            : 0;
                        var needed = BatchEntryLength(nameLength, sourceLength);

                        if (end > start && checked(arenaLength + needed) > maxArena)
                            break;

                        arenaLength = checked(arenaLength + needed);
                        end++;
                    }

                    var count = end - start;

                    if (arenaLength > int.MaxValue)
                        throw new OverflowException("The archive batch arena is too large.");

                    var arenaSize = (int)arenaLength;
                    var nativeEntries = ArrayPool<AddEntry>.Shared.Rent(count);
                    byte[]? arena = null;

                    try
                    {
                        arena = ArrayPool<byte>.Shared.Rent(Math.Max(arenaSize, 1));
                        var arenaSpan = arena.AsSpan();
                        long offset = 0;

                        for (var index = 0; index < count; index++)
                        {
                            var item = items[start + index];
                            var name = item.Name ?? "";
                            var nameLength = Encoding.UTF8.GetByteCount(name.AsSpan());
                            BatchSlot(offset, nameLength, arenaSize, out var nameOffset, out var nameLengthValue);
                            Encoding.UTF8.GetBytes(name.AsSpan(),
                                arenaSpan.Slice(checked((int)offset), nameLength));
                            offset = checked(offset + nameLength);

                            if (item.Source is { } source)
                            {
                                var sourceLength = Encoding.UTF8.GetByteCount(source.AsSpan());
                                BatchSlot(offset, sourceLength, arenaSize, out var sourceOffset,
                                    out var sourceLengthValue);
                                Encoding.UTF8.GetBytes(source.AsSpan(),
                                    arenaSpan.Slice(checked((int)offset), sourceLength));
                                offset = checked(offset + sourceLength);
                                nativeEntries[index] = new()
                                {
                                    NameOffset = nameOffset,
                                    NameLength = nameLengthValue,
                                    SourceOffset = sourceOffset,
                                    SourceLength = sourceLengthValue,
                                    Size = item.Size,
                                    Modified = item.Modified,
                                    Flags = 0
                                };
                            }
                            else
                            {
                                nativeEntries[index] = new()
                                {
                                    NameOffset = nameOffset,
                                    NameLength = nameLengthValue,
                                    Flags = 1
                                };
                            }
                        }

                        int status;

                        fixed (AddEntry* entriesPointer = nativeEntries)
                        fixed (byte* arenaPointer = arena)
                        {
                            status = AddBatchNative(archive.Pointer, entriesPointer, (nuint)count,
                                arenaPointer, (nuint)arenaSize, Callback(), 0);
                        }

                        if (_callbackError is null)
                        {
                            if (status == (int)Served.Cancelled && token.IsCancellationRequested)
                                throw new OperationCanceledException(token);

                            Check(status, WriteFallback);
                        }
                        else
                        {
                            break;
                        }
                    }
                    finally
                    {
                        ArrayPool<AddEntry>.Shared.Return(nativeEntries);

                        if (arena is not null)
                            ArrayPool<byte>.Shared.Return(arena);
                    }

                    start = end;
                }
            }
            finally
            {
                callbackError = ResetCallbacks();
            }

            Rethrow(callbackError);
        }
    }

    /// <summary>One entry's UTF-8 arena bytes, checked to fit one rented arena array.</summary>
    private static int BatchEntryLength(int nameLength, int sourceLength)
    {
        long name = nameLength;
        long source = sourceLength;
        var total = checked(name + source);

        if (name < 0 || source < 0 || name > uint.MaxValue || source > uint.MaxValue || total > int.MaxValue)
            throw new OverflowException("The archive batch entry does not fit in one arena.");

        return (int)total;
    }

    /// <summary>Checks one slice's offset and length before narrowing them to the C fields' 32 bits.</summary>
    private static void BatchSlot(long offset, int length, int arenaSize, out uint offsetValue,
        out uint lengthValue)
    {
        long size = length;
        var end = checked(offset + size);

        if (offset < 0 || size < 0 || end > arenaSize || offset > uint.MaxValue || size > uint.MaxValue
            || end > uint.MaxValue)
            throw new OverflowException("The archive batch entry extends past its arena.");

        offsetValue = (uint)offset;
        lengthValue = (uint)size;
    }

    /// <summary>Writes the end of the archive. The handle stays until it is disposed.</summary>
    public static void Finish(ArchiveHandle archive) => Check(FinishNative(archive.Pointer), WriteFallback);

    /// <summary>What a failed write says when the engine named no reason of its own.</summary>
    private static string WriteFallback => Localization.Get("could_not_create_the_archive");

    /// <summary>What a failed open or listing says when the engine named no reason of its own.</summary>
    private static string OpenFallback => Localization.Get("this_file_could_not_be_opened_as_an_archive");

    /// <summary>The callback address, or zero when the caller wants neither reports nor a stop.</summary>
    private static nint Callback() =>
        _report is null && !_cancelled.CanBeCanceled ? 0 : ReportPointer;

    [UnmanagedCallersOnly(CallConvs = [typeof(CallConvCdecl)])]
    private static int Report(ulong done, ulong total, byte* name, nuint nameLength, void* user)
    {
        try
        {
            if (_report is not null)
            {
                var text = name is null || nameLength == 0
                    ? ""
                    : Marshal.PtrToStringUTF8((nint)name, checked((int)nameLength)) ?? "";

                _report((long)done, (long)total, text);
            }
        }
        catch (Exception error)
        {
            // The callback runs behind a reverse P/Invoke boundary, so its exception is carried
            // back and rethrown only after the native call has returned.
            _callbackError = error;
            return 1;
        }

        // The engine stops writing and answers with its cancelled status, which the caller maps to
        // the stop it already knows.
        return _cancelled.IsCancellationRequested ? 1 : 0;
    }

    /// <summary>Clears the callback state and hands back any exception the callback left.</summary>
    private static Exception? ResetCallbacks()
    {
        var error = _callbackError;
        _report = null;
        _cancelled = default;
        _callbackError = null;
        return error;
    }

    /// <summary>Rethrows a progress callback exception on the managed caller's stack.</summary>
    private static void Rethrow(Exception? error)
    {
        if (error is not null)
            ExceptionDispatchInfo.Capture(error).Throw();
    }

    /// <summary>One member a batch add writes, as the engine takes it.</summary>
    internal readonly record struct ArchiveAddItem(string Name, string? Source, ulong Size, long Modified)
    {
        public bool IsDirectory => Source is null;

        public static ArchiveAddItem File(string name, string source, ulong size, long modified) =>
            new(name, source, size, modified);

        public static ArchiveAddItem Directory(string name) => new(name, null, 0, 0);
    }

    /// <summary>The C layout <c>YafmArchiveAddEntry</c>: 40 bytes, names and paths relative to one arena.</summary>
    [StructLayout(LayoutKind.Sequential)]
    private struct AddEntry
    {
        public uint NameOffset;
        public uint NameLength;
        public uint SourceOffset;
        public uint SourceLength;
        public ulong Size;
        public long Modified;
        public ulong Flags;
    }

    private static void Check(int status, string? fallback = null)
    {
        if (status != 0)
            throw Fault(status, LastError(), fallback);
    }

    /// <summary>The text the last failure on this thread left, which is empty until something fails.</summary>
    private static string LastError()
    {
        var pointer = LastErrorNative();
        return pointer == 0 ? "" : Marshal.PtrToStringUTF8(pointer) ?? "";
    }

    /// <summary>
    ///     A failure of a call that only says null or a number. The status-code calls carry their own
    ///     answer; the ones that hand back a handle or a string spell the reason in the last error, so
    ///     it is read back into the same set of statuses here.
    /// </summary>
    private static ArchiveEngineException Fault(int status, string detail, string? fallback = null) =>
        Fault(Enum.IsDefined(typeof(Served), status) ? (Served)status : Served.Failed, detail, fallback);

    /// <summary>
    ///     The same for a call that answered null, with the words to use when the library named no
    ///     reason of its own: reading and writing do not fail for the same obvious cause.
    /// </summary>
    private static ArchiveEngineException Fault(string detail, string? fallback = null) =>
        Fault(StatusOf(detail), detail, fallback);

    private static Served StatusOf(string detail) => detail switch
    {
        _ when detail.StartsWith("unsupported format", StringComparison.Ordinal) => Served.Unsupported,
        _ when detail.StartsWith("the archive needs a password", StringComparison.Ordinal) => Served.PasswordRequired,
        _ when detail.StartsWith("the password is wrong", StringComparison.Ordinal) => Served.WrongPassword,
        _ when detail.StartsWith("the archive is damaged", StringComparison.Ordinal) => Served.Damaged,
        _ when detail.StartsWith("i/o error", StringComparison.Ordinal) => Served.Io,
        "cancelled" => Served.Cancelled,
        _ => Served.Failed
    };

    /// <summary>The exception a status becomes, worded the way the interface tells the user.</summary>
    private static ArchiveEngineException Fault(Served status, string detail, string? fallback = null)
    {
        var message = status switch
        {
            // The interface decides whether to ask for a password from the status code, not from
            // this translated text, so the same prompt works in every language.
            Served.PasswordRequired => Localization.Get("this_archive_is_encrypted_enter_its_password"),
            Served.WrongPassword => Localization.Get("that_password_did_not_open_the_archive_try_again"),
            Served.Unsupported => UnsupportedMessage(detail),
            Served.Damaged => DetailMessage(Localization.Get("this_archive_is_damaged"), "the archive is damaged",
                detail),
            Served.Io => DetailMessage(Localization.Get("the_archive_could_not_be_read"), "i/o error", detail),
            _ => DetailMessage(fallback ?? Localization.Get("could_not_extract_the_archive"), null, detail)
        };

        return new(status.ToString(), message, status == Served.Io ? OsError(detail) : null);
    }

    /// <summary>
    ///     An unsupported container: a later part of a split set says which part to open, a split set
    ///     missing its parts gets its own sentence, and anything else keeps the engine's own detail
    ///     under the translated refusal.
    /// </summary>
    private static string UnsupportedMessage(string detail)
    {
        var reason = StripPrefix(detail, "unsupported format");

        if (SplitArchiveStart(reason) is { Length: > 0 } first)
            return $"{Localization.Get("this_is_a_later_part_of_a_split_archive_open_its_first_part_instead")}\n{first}";

        if (reason.StartsWith("a ZIP split over several volumes whose other parts are missing", StringComparison.Ordinal))
            return Localization.Get("this_is_a_split_archive_with_missing_parts");

        return DetailMessage(Localization.Get("that_archive_format_is_not_supported"), null, reason);
    }

    /// <summary>
    ///     The first part named by the engine's refusal of a later RAR volume, or the later part's own
    ///     name when it names none; null when the detail is not that refusal.
    /// </summary>
    private static string? SplitArchiveStart(string reason)
    {
        const string marker = " is a later part of a multi-volume RAR; open its first part ";
        var at = reason.IndexOf(marker, StringComparison.Ordinal);
        if (at < 0)
            return null;

        var rest = reason[(at + marker.Length)..].Trim();

        if (rest.EndsWith(" instead", StringComparison.Ordinal))
            rest = rest[..^" instead".Length].Trim();

        return rest.Length > 0 && !rest.Equals("instead", StringComparison.Ordinal)
            ? rest
            : reason[..at];
    }

    /// <summary>A translated sentence first, with the engine's own text on the line below it.</summary>
    private static string DetailMessage(string sentence, string? prefix, string detail)
    {
        var text = prefix is null ? detail : StripPrefix(detail, prefix);
        return text.Length > 0 ? $"{sentence}\n{text}" : sentence;
    }

    private static string StripPrefix(string detail, string prefix) =>
        detail.StartsWith(prefix + ": ", StringComparison.Ordinal)
            ? detail[(prefix.Length + 2)..]
            : detail;

    /// <summary>
    ///     The operating system's error number when the engine's message names one. A denied write is
    ///     what makes the app finish an extraction elevated, and the engine answers that as a number
    ///     instead of throwing the exception, so the number is carried back into the answer.
    /// </summary>
    private static int? OsError(string detail)
    {
        const string marker = "(os error ";
        var at = detail.LastIndexOf(marker, StringComparison.Ordinal);

        if (at < 0)
            return null;

        var end = detail.IndexOf(')', at + marker.Length);
        var text = end > at ? detail[(at + marker.Length)..end] : "";

        return int.TryParse(text, out var code) ? code : null;
    }
}

/// <summary>
///     One opened archive. The engine keeps the file and its index inside it and marks nothing as
///     busy, so a handle is used by one thread at a time.
/// </summary>
internal sealed class ArchiveHandle(nint pointer) : IDisposable
{
    private nint _pointer = pointer;

    public nint Pointer => _pointer;

    public void Dispose()
    {
        var pointer = _pointer;
        _pointer = 0;

        if (pointer != 0)
            ArchiveNative.Close(pointer);
    }
}

/// <summary>
///     What an engine call answered, in the words the interface shows. The status is the engine's own
///     answer, kept so a caller can fall back instead of reporting a failure.
/// </summary>
internal sealed class ArchiveEngineException : IOException
{
    public ArchiveEngineException(string status, string message, int? osError = null) : base(message)
    {
        Status = status;

        // Windows reports "access denied" this way, and the app decides from it whether to finish the
        // extraction with an elevated copy, so the number the engine named is kept as the answer.
        if (osError is { } code)
            HResult = code;
    }

    /// <summary>The engine's own name for the failure: <c>Unsupported</c>, <c>PasswordRequired</c>, ...</summary>
    public string Status { get; }

    /// <summary>Whether this engine cannot read the container at all, so an older reader may.</summary>
    public bool Unsupported => Status == "Unsupported";

    /// <summary>Whether the caller's own stop ended the work.</summary>
    public bool Cancelled => Status == "Cancelled";
}
