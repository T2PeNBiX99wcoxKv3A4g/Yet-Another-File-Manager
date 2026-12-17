using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.Json;
using PhotinoNetUtils.Localization;
using Serilog;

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
///     How a new archive is written: the method and the level, the protection and its password. The
///     names cross as they are, so a method a container cannot write fails instead of quietly
///     becoming another one.
/// </summary>
internal sealed record CreateOptions(string Method, int Level, string Encryption, string? Password);

/// <summary>
///     The archive engine's C ABI: one opened archive lists its members and hands them back one at a
///     time, and one writer takes them one at a time. Names, passwords and paths cross as UTF-8 in a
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

    private static readonly OpenDelegate OpenNative;
    private static readonly ListDelegate ListNative;
    private static readonly ExtractDelegate ExtractNative;
    private static readonly ExtractRangeDelegate ExtractRangeNative;
    private static readonly ExtractInPlaceDelegate ExtractInPlaceNative;
    private static readonly CreateDelegate CreateNative;
    private static readonly AddFileDelegate AddFileNative;
    private static readonly AddDirectoryDelegate AddDirectoryNative;
    private static readonly FinishDelegate FinishNative;
    private static readonly CloseDelegate CloseNative;
    private static readonly LastErrorDelegate LastErrorNative;
    private static readonly FreeStringDelegate FreeStringNative;
    private static readonly CapabilitiesDelegate CapabilitiesNative;

    /// <summary>The engine reports on the thread that called it, so one extraction runs at a time.</summary>
    private static Action<long, long, string>? _report;

    /// <summary>Asked by the engine whether the caller has stopped waiting.</summary>
    private static Func<bool>? _cancelled;

    static ArchiveNative()
    {
        // The archive entry points live in the same library the filesystem helper already loaded,
        // so there is one extraction and one load rather than two racing over the same file.
        var handle = RustNative.Library;

        OpenNative = RustNative.Resolve<OpenDelegate>(handle, "yafm_archive_open");
        ListNative = RustNative.Resolve<ListDelegate>(handle, "yafm_archive_list");
        ExtractNative = RustNative.Resolve<ExtractDelegate>(handle, "yafm_archive_extract");
        ExtractRangeNative = RustNative.Resolve<ExtractRangeDelegate>(handle, "yafm_archive_extract_range");
        ExtractInPlaceNative = RustNative.Resolve<ExtractInPlaceDelegate>(handle, "yafm_archive_extract_in_place");
        CreateNative = RustNative.Resolve<CreateDelegate>(handle, "yafm_archive_create");
        AddFileNative = RustNative.Resolve<AddFileDelegate>(handle, "yafm_archive_add_file");
        AddDirectoryNative = RustNative.Resolve<AddDirectoryDelegate>(handle, "yafm_archive_add_directory");
        FinishNative = RustNative.Resolve<FinishDelegate>(handle, "yafm_archive_finish");
        CloseNative = RustNative.Resolve<CloseDelegate>(handle, "yafm_archive_close");
        LastErrorNative = RustNative.Resolve<LastErrorDelegate>(handle, "yafm_archive_last_error");
        FreeStringNative = RustNative.Resolve<FreeStringDelegate>(handle, "yafm_archive_free_string");
        CapabilitiesNative = RustNative.Resolve<CapabilitiesDelegate>(handle, "yafm_archive_capabilities");

        Log.Information("The Rust archive engine is ready");
    }

    /// <summary>Opens the archive at <paramref name="path" />, with an optional password and code page.</summary>
    public static ArchiveHandle Open(string path, string? password, int codePage)
    {
        var pathBytes = Encoding.UTF8.GetBytes(path);
        var passwordBytes = password is { Length: > 0 } ? Encoding.UTF8.GetBytes(password) : null;
        nint handle;

        fixed (byte* pathPointer = pathBytes)
        fixed (byte* passwordPointer = passwordBytes)
        {
            handle = OpenNative(pathPointer, (nuint)pathBytes.Length, passwordPointer,
                (nuint)(passwordBytes?.Length ?? 0), (uint)Math.Max(codePage, 0));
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
        var pathBytes = Encoding.UTF8.GetBytes(path);
        nint pointer;

        fixed (byte* pathPointer = pathBytes)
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
            _cancelled = cancellationToken.CanBeCanceled
                ? () => cancellationToken.IsCancellationRequested
                : null;

            try
            {
                var destinationBytes = Encoding.UTF8.GetBytes(destination);
                int status;

                fixed (byte* pointer = destinationBytes)
                {
                    status = ExtractNative(archive.Pointer, (nuint)index, pointer, (nuint)destinationBytes.Length,
                        Callback(), 0);
                }

                Check(status);
            }
            finally
            {
                _report = null;
                _cancelled = null;
            }
        }
    }

    /// <summary>Writes <paramref name="length" /> bytes starting at <paramref name="offset" /> of one member.</summary>
    public static void ExtractRange(ArchiveHandle archive, int index, long offset, int length, string destination,
        Action<long, long, string>? progress = null, CancellationToken cancellationToken = default)
    {
        lock (typeof(ArchiveNative))
        {
            _report = progress;
            _cancelled = cancellationToken.CanBeCanceled
                ? () => cancellationToken.IsCancellationRequested
                : null;

            try
            {
                var destinationBytes = Encoding.UTF8.GetBytes(destination);
                int status;

                fixed (byte* pointer = destinationBytes)
                {
                    status = ExtractRangeNative(archive.Pointer, (nuint)index, (ulong)Math.Max(offset, 0),
                        (nuint)Math.Max(length, 0), pointer, (nuint)destinationBytes.Length, Callback(), 0);
                }

                Check(status);
            }
            finally
            {
                _report = null;
                _cancelled = null;
            }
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
    ///     The progress callback counts members here, not bytes: <c>done</c> of <c>total</c> members
    ///     are out and <c>name</c> is the one that just landed. A non-zero answer, like a signalled
    ///     token, stops the run before the next member.
    /// </remarks>
    public static void ExtractInPlace(string path, string destination, string? password, int codePage,
        Action<long, long, string>? progress = null, CancellationToken cancellationToken = default)
    {
        lock (typeof(ArchiveNative))
        {
            _report = progress;
            _cancelled = cancellationToken.CanBeCanceled
                ? () => cancellationToken.IsCancellationRequested
                : null;

            try
            {
                var pathBytes = Encoding.UTF8.GetBytes(path);
                var destinationBytes = Encoding.UTF8.GetBytes(destination);
                var passwordBytes = password is { Length: > 0 } ? Encoding.UTF8.GetBytes(password) : null;
                int status;

                fixed (byte* pathPointer = pathBytes)
                fixed (byte* destinationPointer = destinationBytes)
                fixed (byte* passwordPointer = passwordBytes)
                {
                    status = ExtractInPlaceNative(pathPointer, (nuint)pathBytes.Length, destinationPointer,
                        (nuint)destinationBytes.Length, passwordPointer, (nuint)(passwordBytes?.Length ?? 0),
                        (uint)Math.Max(codePage, 0), Callback(), 0);
                }

                Check(status);
            }
            finally
            {
                _report = null;
                _cancelled = null;
            }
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
        var pathBytes = Encoding.UTF8.GetBytes(path);

        // The options are the one string crossing as a NUL-terminated C string, because the call has
        // no length argument for them.
        var settings = Encoding.UTF8.GetBytes(JsonSerializer.Serialize(new
        {
            method = options.Method,
            level = options.Level,
            encryption = options.Encryption,
            password = options.Password
        }) + "\0");

        nint handle;

        fixed (byte* pathPointer = pathBytes)
        fixed (byte* settingsPointer = settings)
        {
            handle = CreateNative((uint)format, pathPointer, (nuint)pathBytes.Length, settingsPointer);
        }

        return handle != 0 ? new(handle) : throw Fault(LastError(), WriteFallback);
    }

    /// <summary>Adds one file from disk under the name it keeps inside the archive.</summary>
    public static void AddFile(ArchiveHandle archive, string name, string source, long size, long modified)
    {
        var nameBytes = Encoding.UTF8.GetBytes(name);
        var sourceBytes = Encoding.UTF8.GetBytes(source);
        int status;

        fixed (byte* namePointer = nameBytes)
        fixed (byte* sourcePointer = sourceBytes)
        {
            status = AddFileNative(archive.Pointer, namePointer, (nuint)nameBytes.Length, sourcePointer,
                (nuint)sourceBytes.Length, (ulong)Math.Max(size, 0), modified);
        }

        Check(status, WriteFallback);
    }

    /// <summary>Adds an empty folder, which is what keeps a folder that holds nothing.</summary>
    public static void AddDirectory(ArchiveHandle archive, string name)
    {
        var nameBytes = Encoding.UTF8.GetBytes(name);
        int status;

        fixed (byte* namePointer = nameBytes)
        {
            status = AddDirectoryNative(archive.Pointer, namePointer, (nuint)nameBytes.Length);
        }

        Check(status, WriteFallback);
    }

    /// <summary>Writes the end of the archive. The handle stays until it is disposed.</summary>
    public static void Finish(ArchiveHandle archive) => Check(FinishNative(archive.Pointer), WriteFallback);

    /// <summary>What a failed write says when the engine named no reason of its own.</summary>
    private static string WriteFallback => Localization.Get("could_not_create_the_archive");

    /// <summary>What a failed open or listing says when the engine named no reason of its own.</summary>
    private static string OpenFallback => Localization.Get("this_file_could_not_be_opened_as_an_archive");

    /// <summary>The callback address, or zero when the caller wants neither reports nor a stop.</summary>
    private static nint Callback() =>
        _report is null && _cancelled is null
            ? 0
            : (nint)(delegate* unmanaged[Cdecl]<ulong, ulong, byte*, nuint, void*, int>)&Report;

    [UnmanagedCallersOnly(CallConvs = [typeof(CallConvCdecl)])]
    private static int Report(ulong done, ulong total, byte* name, nuint nameLength, void* user)
    {
        var text = name is null || nameLength == 0
            ? ""
            : Marshal.PtrToStringUTF8((nint)name, checked((int)nameLength)) ?? "";

        _report?.Invoke((long)done, (long)total, text);

        // The engine stops writing and answers with its cancelled status, which the caller maps to
        // the stop it already knows.
        return _cancelled?.Invoke() == true ? 1 : 0;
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
            // The interface looks for these two in the text before it asks for the password, so a
            // translated message that says nothing about it would hide the prompt.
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

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate nint OpenDelegate(byte* path, nuint pathLength, byte* password, nuint passwordLength,
        uint codePage);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate nint ListDelegate(nint archive);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int ExtractDelegate(nint archive, nuint index, byte* destination, nuint destinationLength,
        nint progress, nint user);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int ExtractRangeDelegate(nint archive, nuint index, ulong offset, nuint length,
        byte* destination, nuint destinationLength, nint progress, nint user);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int ExtractInPlaceDelegate(byte* path, nuint pathLength, byte* destination,
        nuint destinationLength, byte* password, nuint passwordLength, uint codePage, nint progress, nint user);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate nint CreateDelegate(uint format, byte* path, nuint pathLength, byte* options);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int AddFileDelegate(nint archive, byte* name, nuint nameLength, byte* source,
        nuint sourceLength, ulong size, long modified);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int AddDirectoryDelegate(nint archive, byte* name, nuint nameLength);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int FinishDelegate(nint archive);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate void CloseDelegate(nint archive);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate nint LastErrorDelegate();

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate void FreeStringDelegate(nint text);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate nint CapabilitiesDelegate(byte* path, nuint pathLength);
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
