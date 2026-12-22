using System.Diagnostics.CodeAnalysis;
using System.Runtime.InteropServices;
using System.Runtime.InteropServices.ComTypes;
using System.Runtime.Versioning;
using Serilog;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Interop;

/// <summary>
///     Starts a native Windows file drag. HTML5 drag data cannot carry CF_HDROP, so Explorer and
///     other desktop applications never received the files; this presents the paths through the
///     shell's own OLE drag formats instead. DoDragDrop runs on the window's STA thread because
///     the OLE modal loop needs a message-pumping apartment; Windows itself pumps that loop until
///     the user drops or cancels.
/// </summary>
[SupportedOSPlatform("windows")]
internal static unsafe partial class WindowsFileDrag
{
    private const int DropEffectCopy = 1;
    private const int DropEffectMove = 2;
    private const int DropEffectNone = 0;
    private const int MkLButton = 0x0001;
    private const int SFalse = 1;
    private const int SOk = 0;
    private const int DropDrop = 0x00040100;
    private const int DropCancel = 0x00040101;
    private const int DropUseDefaultCursors = 0x00040102;
    private const int EventFormatEtc = unchecked((int)0x80040064);
    private const int EventTyMed = unchecked((int)0x80040069);
    private const int EventAdvise = unchecked((int)0x80040003);
    private const int DataSameFormatEtc = 0x00040130;
    private const short CfUnicodeText = 13;
    private const short CfHDrop = 15;
    private const int GmemMoveable = 0x0002;
    private const int DropFilesHeaderSize = 20;

    private static readonly short PreferredDropEffect = (short)RegisterClipboardFormatW("Preferred DropEffect");
    private static readonly short UriListFormat = (short)RegisterClipboardFormatW("text/uri-list");
    private static readonly short YafmPathsFormat = (short)RegisterClipboardFormatW("application/x-yafm-paths");

    public static Task<bool> StartAsync(IReadOnlyList<string> paths, bool move)
    {
        if (!OperatingSystem.IsWindows() || paths.Count == 0
            || WindowManager.Instance.MainWindow is not { IsInitialized: true })
            return Task.FromResult(false);

        var files = paths.Where(path => !string.IsNullOrWhiteSpace(path))
            .Select(path => Path.GetFullPath(path, Environment.CurrentDirectory))
            .Where(path => File.Exists(path) || Directory.Exists(path))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToArray();

        if (files.Length == 0)
            return Task.FromResult(false);

        Log.Debug("Starting native file drag with {Count} files", files.Length);
        var completion = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);

        // OLE drag needs the STA thread that owns the window and its message loop.
        WindowManager.Instance.RunOnMainWindow(() =>
        {
            try
            {
                completion.TrySetResult(Run(files, move));
            }
            catch (Exception ex)
            {
                completion.TrySetException(ex);
            }
        });

        return completion.Task;
    }

    [UnconditionalSuppressMessage("Trimming", "IL2050",
        Justification = "The managed COM callbacks and their interfaces are preserved below.")]
    [DynamicDependency(DynamicallyAccessedMemberTypes.All, typeof(FileDataObject))]
    [DynamicDependency(DynamicallyAccessedMemberTypes.All, typeof(FormatEnumerator))]
    [DynamicDependency(DynamicallyAccessedMemberTypes.All, typeof(FileDropSource))]
    [DynamicDependency(DynamicallyAccessedMemberTypes.All, typeof(IDataObject))]
    [DynamicDependency(DynamicallyAccessedMemberTypes.All, typeof(IEnumFORMATETC))]
    [DynamicDependency(DynamicallyAccessedMemberTypes.All, typeof(IDropSource))]
    private static bool Run(string[] paths, bool move)
    {
        var initialized = OleInitialize(IntPtr.Zero);
        if (initialized < 0)
        {
            Log.Warning("Native file drag could not initialize OLE: 0x{Error:X8}", initialized);
            return false;
        }

        try
        {
            var data = new FileDataObject(paths, move);
            var source = new FileDropSource();
            var effect = DoDragDrop(data, source, DropEffectCopy | DropEffectMove, out var result);
            if (effect < 0)
            {
                Log.Warning("Native file drag did not start: 0x{Error:X8}", effect);
                return false;
            }

            Log.Debug("Native file drag finished with effect 0x{Effect:X8}", result);
            return true;
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Native file drag failed");
            return false;
        }
        finally
        {
            OleUninitialize();
        }
    }

    private static IntPtr AllocateGlobal(ReadOnlySpan<byte> bytes)
    {
        var handle = GlobalAlloc(GmemMoveable, (nuint)Math.Max(bytes.Length, 1));
        if (handle == IntPtr.Zero)
            return IntPtr.Zero;

        var pointer = GlobalLock(handle);
        if (pointer == IntPtr.Zero)
        {
            GlobalFree(handle);
            return IntPtr.Zero;
        }

        try
        {
            bytes.CopyTo(new Span<byte>((void*)pointer, bytes.Length));
        }
        finally
        {
            GlobalUnlock(handle);
        }

        return handle;
    }

    private static IntPtr AllocateUtf16(string text)
    {
        var bytes = MemoryMarshal.AsBytes((text + "\0").AsSpan());
        return AllocateGlobal(bytes);
    }

    private static IntPtr AllocateDropFiles(string[] paths)
    {
        var text = string.Join('\0', paths) + "\0\0";
        var textBytes = MemoryMarshal.AsBytes(text.AsSpan());
        var buffer = new byte[DropFilesHeaderSize + textBytes.Length];

        // DROPFILES: pFiles, POINT, fNC, fWide followed by the double-null-terminated wide paths.
        BitConverter.GetBytes(DropFilesHeaderSize).CopyTo(buffer, 0);
        BitConverter.GetBytes(1).CopyTo(buffer, 16);
        textBytes.CopyTo(buffer.AsSpan(DropFilesHeaderSize));

        return AllocateGlobal(buffer);
    }

    private static IntPtr AllocateBytes(ReadOnlySpan<byte> bytes) => AllocateGlobal(bytes);

    private static int QueryFormat(ref FORMATETC format)
    {
        if (format.dwAspect != DVASPECT.DVASPECT_CONTENT)
            return unchecked((int)0x8004006B); // DV_E_DVASPECT

        if (format.lindex != -1)
            return unchecked((int)0x8004006D); // DV_E_LINDEX

        if ((format.tymed & TYMED.TYMED_HGLOBAL) == 0)
            return EventTyMed;

        return format.cfFormat is CfHDrop or CfUnicodeText
            || format.cfFormat == PreferredDropEffect
            || format.cfFormat == UriListFormat
            || format.cfFormat == YafmPathsFormat
            ? SOk
            : EventFormatEtc;
    }

    private static IntPtr DataFor(short format, string[] paths, bool move)
    {
        if (format == CfHDrop)
            return AllocateDropFiles(paths);

        if (format == CfUnicodeText)
        {
            var text = string.Join("\r\n", paths);
            // WebView2 exposes only the standard text formats of a native drop to the page. A
            // copy-mode drag carries this ignored-by-path-parsers marker so the in-app drop
            // handlers keep the same copy/move choice as the source.
            if (!move)
                text += "\r\n#yafm:copy";
            return AllocateUtf16(text);
        }

        if (format == PreferredDropEffect)
        {
            var effect = move ? DropEffectMove : DropEffectCopy;
            return AllocateBytes(MemoryMarshal.AsBytes(MemoryMarshal.CreateReadOnlySpan(ref effect, 1)));
        }

        if (format == UriListFormat)
            return AllocateUtf16(string.Join("\r\n", paths.Select(Uri)));

        if (format == YafmPathsFormat)
        {
            var json = System.Text.Json.JsonSerializer.Serialize(new NativeDragRequest(paths, move),
                AppJsonContext.Default.NativeDragRequest);
            return AllocateUtf16(json);
        }

        return IntPtr.Zero;
    }

    private static string Uri(string path) => new Uri(path).AbsoluteUri;

    [ComVisible(true)]
    [ClassInterface(ClassInterfaceType.None)]
    private sealed class FileDataObject(string[] paths, bool move) : IDataObject
    {
        private readonly string[] _paths = paths;
        private readonly bool _move = move;

        public void GetData(ref FORMATETC format, out STGMEDIUM medium)
        {
            if (QueryFormat(ref format) != SOk)
            {
                medium = default;
                throw new COMException("The requested drag format is not available.", EventFormatEtc);
            }

            var handle = DataFor(format.cfFormat, _paths, _move);
            if (handle == IntPtr.Zero)
            {
                medium = default;
                throw new OutOfMemoryException("Could not allocate the drag data.");
            }

            medium = new STGMEDIUM
            {
                tymed = TYMED.TYMED_HGLOBAL,
                unionmember = handle,
                pUnkForRelease = null
            };
        }

        public void GetDataHere(ref FORMATETC format, ref STGMEDIUM medium)
        {
            if (QueryFormat(ref format) != SOk || medium.tymed != TYMED.TYMED_HGLOBAL
                || medium.unionmember == IntPtr.Zero)
            {
                throw new COMException("The requested drag format is not available.", EventFormatEtc);
            }

            var source = DataFor(format.cfFormat, _paths, _move);
            if (source == IntPtr.Zero)
                throw new OutOfMemoryException("Could not allocate the drag data.");

            try
            {
                var size = (nuint)GlobalSize(source);
                var targetSize = (nuint)GlobalSize(medium.unionmember);
                var sourcePointer = GlobalLock(source);
                var targetPointer = GlobalLock(medium.unionmember);

                try
                {
                    if (sourcePointer == IntPtr.Zero || targetPointer == IntPtr.Zero || targetSize < size)
                        throw new COMException("The drag medium is too small.", EventTyMed);

                    Buffer.MemoryCopy((void*)sourcePointer, (void*)targetPointer, (long)targetSize, (long)size);
                }
                finally
                {
                    if (sourcePointer != IntPtr.Zero)
                        GlobalUnlock(source);
                    if (targetPointer != IntPtr.Zero)
                        GlobalUnlock(medium.unionmember);
                }
            }
            finally
            {
                GlobalFree(source);
            }
        }

        public int QueryGetData(ref FORMATETC format) => QueryFormat(ref format);

        public int GetCanonicalFormatEtc(ref FORMATETC formatIn, out FORMATETC formatOut)
        {
            formatOut = formatIn;
            formatOut.ptd = IntPtr.Zero;
            return DataSameFormatEtc;
        }

        public void SetData(ref FORMATETC formatIn, ref STGMEDIUM medium, bool release) =>
            throw new COMException("Drag data is read-only.", EventFormatEtc);

        public IEnumFORMATETC EnumFormatEtc(DATADIR direction)
        {
            if (direction != DATADIR.DATADIR_GET)
                throw new COMException("Only drag data can be enumerated.", EventFormatEtc);

            return new FormatEnumerator([
                Format(CfHDrop),
                Format(CfUnicodeText),
                Format(PreferredDropEffect),
                Format(UriListFormat),
                Format(YafmPathsFormat)
            ]);
        }

        public int DAdvise(ref FORMATETC formatetc, ADVF advf, IAdviseSink adviseSink, out int connection)
        {
            connection = 0;
            return EventAdvise;
        }

        public void DUnadvise(int connection) =>
            throw new COMException("No drag data notifications are supported.", EventAdvise);

        public int EnumDAdvise(out IEnumSTATDATA enumAdvise)
        {
            enumAdvise = null!;
            return EventAdvise;
        }

        private static FORMATETC Format(short format) => new()
        {
            cfFormat = format,
            ptd = IntPtr.Zero,
            dwAspect = DVASPECT.DVASPECT_CONTENT,
            lindex = -1,
            tymed = TYMED.TYMED_HGLOBAL
        };
    }

    [ComVisible(true)]
    [ClassInterface(ClassInterfaceType.None)]
    private sealed class FormatEnumerator(FORMATETC[] formats) : IEnumFORMATETC
    {
        private int _index;

        public int Next(int celt, FORMATETC[] rgelt, int[] pceltFetched)
        {
            var count = 0;
            while (count < celt && _index < formats.Length)
            {
                rgelt[count++] = formats[_index++];
            }

            if (pceltFetched.Length > 0)
                pceltFetched[0] = count;

            return count == celt ? SOk : SFalse;
        }

        public int Skip(int celt)
        {
            var next = Math.Min(formats.Length, _index + celt);
            var skipped = next - _index;
            _index = next;
            return skipped == celt ? SOk : SFalse;
        }

        public int Reset()
        {
            _index = 0;
            return SOk;
        }

        public void Clone(out IEnumFORMATETC newEnum) => newEnum = new FormatEnumerator(formats);
    }

    [ComVisible(true)]
    [ClassInterface(ClassInterfaceType.None)]
    private sealed class FileDropSource : IDropSource
    {
        public int QueryContinueDrag(bool fEscapePressed, int grfKeyState)
        {
            if (fEscapePressed)
                return DropCancel;

            return (grfKeyState & MkLButton) == 0 ? DropDrop : SOk;
        }

        public int GiveFeedback(int dwEffect) => DropUseDefaultCursors;
    }

    [ComImport]
    [Guid("00000111-0000-0000-C000-000000000046")]
    [InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    private interface IDropSource
    {
        [PreserveSig]
        int QueryContinueDrag([MarshalAs(UnmanagedType.Bool)] bool fEscapePressed, int grfKeyState);

        [PreserveSig]
        int GiveFeedback(int dwEffect);
    }

    [DllImport("ole32.dll")]
    private static extern int OleInitialize(IntPtr reserved);

    [DllImport("ole32.dll")]
    private static extern void OleUninitialize();

    [DllImport("ole32.dll")]
    private static extern int DoDragDrop(
        [MarshalAs(UnmanagedType.Interface)] IDataObject dataObject,
        [MarshalAs(UnmanagedType.Interface)] IDropSource dropSource,
        int okEffects,
        out int effect);

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    private static extern uint RegisterClipboardFormatW(string format);

    [LibraryImport("kernel32.dll", SetLastError = true)]
    private static partial IntPtr GlobalAlloc(uint flags, nuint bytes);

    [LibraryImport("kernel32.dll", SetLastError = true)]
    private static partial IntPtr GlobalLock(IntPtr memory);

    [LibraryImport("kernel32.dll", SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool GlobalUnlock(IntPtr memory);

    [LibraryImport("kernel32.dll", SetLastError = true)]
    private static partial nuint GlobalSize(IntPtr memory);

    [LibraryImport("kernel32.dll", SetLastError = true)]
    private static partial IntPtr GlobalFree(IntPtr memory);
}
