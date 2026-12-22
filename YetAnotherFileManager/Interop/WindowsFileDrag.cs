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
    private const uint ClsCtxInprocServer = 0x1;
    private const int SystemMetricXVirtualScreen = 76;
    private const int SystemMetricYVirtualScreen = 77;
    private const int SystemMetricCVirtualScreen = 78;
    private const int SystemMetricCVirtualScreenHeight = 79;
    private const uint MagentaColorKey = 0x00FF00FF;
    private const byte DragImageOpacity = 170;
    private const uint CaptureRop = 0x40CC0020;

    private static readonly short PreferredDropEffect = (short)RegisterClipboardFormatW("Preferred DropEffect");
    private static readonly short UriListFormat = (short)RegisterClipboardFormatW("text/uri-list");
    private static readonly short YafmPathsFormat = (short)RegisterClipboardFormatW("application/x-yafm-paths");
    private static readonly Guid DragDropHelperClsid = new("4657278A-411B-11D2-839A-00C04FD918D0");
    private static readonly Guid DragSourceHelperIid = new("DE5BF786-477A-11D2-839D-00C04FD918D0");

    public static Task<bool> StartAsync(IReadOnlyList<string> paths, bool move,
        NativeDragImage? dragImage = null, IntPtr sourceWindow = default)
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
                completion.TrySetResult(Run(files, move, dragImage, sourceWindow));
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
    [DynamicDependency(DynamicallyAccessedMemberTypes.All, typeof(IDragSourceHelper))]
    private static bool Run(string[] paths, bool move, NativeDragImage? dragImage, IntPtr sourceWindow)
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
            try
            {
                AttachDragImage(data, dragImage, sourceWindow);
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
            finally
            {
                data.ReleaseFormats();
            }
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

    /// <summary>
    ///     Gives the drag the same visual feedback as Explorer: a translucent snapshot of the row
    ///     that follows the pointer while dragging. The row bounds come from the DOM so the preview
    ///     is exact even if the pointer moved before the native drag started.
    /// </summary>
    [UnconditionalSuppressMessage("Trimming", "IL2050",
        Justification = "The shell helper interface is preserved for the drag image.")]
    [DynamicDependency(DynamicallyAccessedMemberTypes.All, typeof(IDragSourceHelper))]
    private static void AttachDragImage(FileDataObject data, NativeDragImage? dragImage, IntPtr sourceWindow)
    {
        var bitmapHandle = IntPtr.Zero;
        var handedOff = false;
        try
        {
            var virtualLeft = GetSystemMetrics(SystemMetricXVirtualScreen);
            var virtualTop = GetSystemMetrics(SystemMetricYVirtualScreen);
            var virtualWidth = GetSystemMetrics(SystemMetricCVirtualScreen);
            var virtualHeight = GetSystemMetrics(SystemMetricCVirtualScreenHeight);
            if (virtualWidth <= 0 || virtualHeight <= 0)
                return;

            int left;
            int top;
            int width;
            int height;
            int offsetX;
            int offsetY;
            var origin = default(NativePoint);
            if (dragImage is { Width: > 0, Height: > 0 } preview
                && sourceWindow != IntPtr.Zero
                && ClientToScreen(sourceWindow, ref origin))
            {
                var scale = preview.Scale > 0
                    ? preview.Scale
                    : Math.Max(1.0, GetDpiForWindow(sourceWindow) / 96.0);
                left = origin.X + (int)Math.Round(preview.Left * scale);
                top = origin.Y + (int)Math.Round(preview.Top * scale);
                width = Math.Max(1, (int)Math.Round(preview.Width * scale));
                height = Math.Max(1, (int)Math.Round(preview.Height * scale));
                offsetX = (int)Math.Round(preview.OffsetX * scale);
                offsetY = (int)Math.Round(preview.OffsetY * scale);

                if (left < virtualLeft)
                {
                    var clip = virtualLeft - left;
                    left = virtualLeft;
                    width -= clip;
                    offsetX -= clip;
                }

                if (top < virtualTop)
                {
                    var clip = virtualTop - top;
                    top = virtualTop;
                    height -= clip;
                    offsetY -= clip;
                }

                width = Math.Min(width, virtualLeft + virtualWidth - left);
                height = Math.Min(height, virtualTop + virtualHeight - top);
                if (width <= 0 || height <= 0)
                    return;

                offsetX = Math.Clamp(offsetX, 0, width);
                offsetY = Math.Clamp(offsetY, 0, height);
            }
            else
            {
                if (!GetCursorPos(out var cursor))
                    return;

                var dpi = sourceWindow != IntPtr.Zero
                    ? GetDpiForWindow(sourceWindow)
                    : GetDpiForSystem();
                var scale = Math.Max(1.0, (dpi > 0 ? dpi : 96) / 96.0);
                width = Math.Min(virtualWidth, Math.Max(1, (int)Math.Round(280 * scale)));
                height = Math.Min(virtualHeight, Math.Max(1, (int)Math.Round(36 * scale)));
                offsetX = (int)Math.Round(20 * scale);
                offsetY = (int)Math.Round(18 * scale);
                left = Math.Clamp(cursor.X - offsetX, virtualLeft, virtualLeft + virtualWidth - width);
                top = Math.Clamp(cursor.Y - offsetY, virtualTop, virtualTop + virtualHeight - height);
            }

            bitmapHandle = CaptureHBitmap(left, top, width, height, DragImageOpacity);
            if (bitmapHandle == IntPtr.Zero)
                return;

            var classId = DragDropHelperClsid;
            var interfaceId = DragSourceHelperIid;
            var result = CoCreateInstance(ref classId, IntPtr.Zero, ClsCtxInprocServer,
                ref interfaceId, out var helper);
            if (result < 0)
            {
                Log.Debug("The shell drag image helper is unavailable: 0x{Result:X8}", result);
                return;
            }

            try
            {
                var shellImage = new ShDragImage
                {
                    Size = new NativeSize { Width = width, Height = height },
                    Offset = new NativePoint { X = offsetX, Y = offsetY },
                    Bitmap = bitmapHandle,
                    ColorKey = MagentaColorKey
                };
                result = helper.InitializeFromBitmap(ref shellImage, data);
                if (result < 0)
                {
                    Log.Debug("The shell drag image could not be initialized: 0x{Result:X8}", result);
                    return;
                }

                handedOff = true;
            }
            finally
            {
                Marshal.ReleaseComObject(helper);
            }
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not attach a drag image");
        }
        finally
        {
            if (!handedOff && bitmapHandle != IntPtr.Zero)
                DeleteObject(bitmapHandle);
        }
    }

    private static IntPtr CaptureHBitmap(int left, int top, int width, int height, byte alpha)
    {
        var screen = GetDC(IntPtr.Zero);
        if (screen == IntPtr.Zero)
            return IntPtr.Zero;

        IntPtr memory = IntPtr.Zero;
        IntPtr previous = IntPtr.Zero;
        IntPtr handle = IntPtr.Zero;
        try
        {
            var header = new BitmapInfoHeader
            {
                Size = (uint)Marshal.SizeOf<BitmapInfoHeader>(),
                Width = width,
                Height = -height,
                Planes = 1,
                BitCount = 32,
                Compression = 0
            };

            handle = CreateDIBSection(screen, ref header, 0, out var bits, IntPtr.Zero, 0);
            if (handle == IntPtr.Zero || bits == IntPtr.Zero)
                return IntPtr.Zero;

            memory = CreateCompatibleDC(screen);
            if (memory == IntPtr.Zero)
                return IntPtr.Zero;

            var old = SelectObject(memory, handle);
            if (old == IntPtr.Zero || old == new IntPtr(-1))
                return IntPtr.Zero;

            previous = old;
            if (!BitBlt(memory, 0, 0, width, height, screen, left, top, CaptureRop))
                return IntPtr.Zero;

            // The shell drag helper multiplies RGB by alpha when it builds the preview, so the DIB
            // keeps the captured straight colours and only its alpha channel carries the fade.
            var pixels = (byte*)bits;
            var length = width * height * 4;
            for (var offset = 3; offset < length; offset += 4)
                pixels[offset] = alpha;

            SelectObject(memory, previous);
            previous = IntPtr.Zero;
            var result = handle;
            handle = IntPtr.Zero;
            return result;
        }
        finally
        {
            if (memory != IntPtr.Zero)
            {
                if (previous != IntPtr.Zero)
                    SelectObject(memory, previous);
                DeleteDC(memory);
            }

            if (handle != IntPtr.Zero)
                DeleteObject(handle);
            ReleaseDC(IntPtr.Zero, screen);
        }
    }

    private static void CopyGlobal(IntPtr source, IntPtr destination)
    {
        var size = (nuint)GlobalSize(source);
        var targetSize = (nuint)GlobalSize(destination);
        var sourcePointer = GlobalLock(source);
        var targetPointer = GlobalLock(destination);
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
                GlobalUnlock(destination);
        }
    }

    private static STGMEDIUM CloneMedium(STGMEDIUM source)
    {
        if (source.tymed == TYMED.TYMED_HGLOBAL)
        {
            var size = (nuint)GlobalSize(source.unionmember);
            var handle = GlobalAlloc(GmemMoveable, Math.Max(size, 1));
            if (handle == IntPtr.Zero)
                throw new OutOfMemoryException("Could not copy the drag data.");

            var sourcePointer = GlobalLock(source.unionmember);
            var targetPointer = GlobalLock(handle);
            try
            {
                if (sourcePointer != IntPtr.Zero && targetPointer != IntPtr.Zero && size > 0)
                    Buffer.MemoryCopy((void*)sourcePointer, (void*)targetPointer, (long)size, (long)size);
            }
            finally
            {
                if (sourcePointer != IntPtr.Zero)
                    GlobalUnlock(source.unionmember);
                if (targetPointer != IntPtr.Zero)
                    GlobalUnlock(handle);
            }

            return new STGMEDIUM
            {
                tymed = TYMED.TYMED_HGLOBAL,
                unionmember = handle,
                pUnkForRelease = null
            };
        }

        if (source.tymed is TYMED.TYMED_ISTREAM or TYMED.TYMED_ISTORAGE
            && source.unionmember != IntPtr.Zero)
        {
            Marshal.AddRef(source.unionmember);
            return new STGMEDIUM
            {
                tymed = source.tymed,
                unionmember = source.unionmember,
                pUnkForRelease = null
            };
        }

        throw new COMException("The drag medium is not supported.", EventTyMed);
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
        private readonly object _gate = new();
        private readonly Dictionary<FormatKey, StoredFormat> _formats = [];

        public void GetData(ref FORMATETC format, out STGMEDIUM medium)
        {
            if (TryCloneStored(ref format, out medium))
                return;

            var status = QueryFormat(ref format);
            if (status != SOk)
            {
                medium = default;
                throw new COMException("The requested drag format is not available.", status);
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
            if (TryCloneStored(ref format, out var stored))
            {
                try
                {
                    if (stored.tymed != TYMED.TYMED_HGLOBAL
                        || medium.tymed != TYMED.TYMED_HGLOBAL
                        || medium.unionmember == IntPtr.Zero)
                        throw new COMException("The requested drag format is not available.", EventTyMed);

                    CopyGlobal(stored.unionmember, medium.unionmember);
                    return;
                }
                finally
                {
                    ReleaseStgMedium(ref stored);
                }
            }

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
                CopyGlobal(source, medium.unionmember);
            }
            finally
            {
                GlobalFree(source);
            }
        }

        public int QueryGetData(ref FORMATETC format)
        {
            lock (_gate)
            {
                if (_formats.TryGetValue(KeyOf(ref format), out var stored)
                    && (stored.Format.tymed & format.tymed) != 0)
                    return SOk;
            }

            return QueryFormat(ref format);
        }

        public int GetCanonicalFormatEtc(ref FORMATETC formatIn, out FORMATETC formatOut)
        {
            formatOut = formatIn;
            formatOut.ptd = IntPtr.Zero;
            return DataSameFormatEtc;
        }

        public void SetData(ref FORMATETC formatIn, ref STGMEDIUM medium, bool release)
        {
            var owned = release ? medium : CloneMedium(medium);
            var storedFormat = formatIn;
            storedFormat.ptd = IntPtr.Zero;
            storedFormat.tymed = medium.tymed;

            lock (_gate)
            {
                if (_formats.TryGetValue(KeyOf(ref storedFormat), out var previous))
                {
                    var old = previous.Medium;
                    ReleaseStgMedium(ref old);
                }

                _formats[KeyOf(ref storedFormat)] = new StoredFormat(storedFormat, owned);
            }
        }

        public IEnumFORMATETC EnumFormatEtc(DATADIR direction)
        {
            if (direction != DATADIR.DATADIR_GET)
                throw new COMException("Only drag data can be enumerated.", EventFormatEtc);

            var formats = new List<FORMATETC>
            {
                Format(CfHDrop),
                Format(CfUnicodeText),
                Format(PreferredDropEffect),
                Format(UriListFormat),
                Format(YafmPathsFormat)
            };

            lock (_gate)
            {
                foreach (var stored in _formats.Values)
                {
                    if (!formats.Any(format => format.cfFormat == stored.Format.cfFormat))
                        formats.Add(stored.Format);
                }
            }

            return new FormatEnumerator([.. formats]);
        }

        public void ReleaseFormats()
        {
            lock (_gate)
            {
                foreach (var stored in _formats.Values)
                {
                    var medium = stored.Medium;
                    ReleaseStgMedium(ref medium);
                }

                _formats.Clear();
            }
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

        private bool TryCloneStored(ref FORMATETC format, out STGMEDIUM medium)
        {
            lock (_gate)
            {
                if (_formats.TryGetValue(KeyOf(ref format), out var stored)
                    && (stored.Format.tymed & format.tymed) != 0)
                {
                    medium = CloneMedium(stored.Medium);
                    return true;
                }
            }

            medium = default;
            return false;
        }

        private static FormatKey KeyOf(ref FORMATETC format) =>
            new(format.cfFormat, format.dwAspect, format.lindex);

        private static FORMATETC Format(short format) => new()
        {
            cfFormat = format,
            ptd = IntPtr.Zero,
            dwAspect = DVASPECT.DVASPECT_CONTENT,
            lindex = -1,
            tymed = TYMED.TYMED_HGLOBAL
        };

        private readonly record struct FormatKey(short Format, DVASPECT Aspect, int Index);

        private sealed class StoredFormat(FORMATETC format, STGMEDIUM medium)
        {
            public FORMATETC Format { get; } = format;
            public STGMEDIUM Medium { get; } = medium;
        }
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

    [ComImport]
    [Guid("DE5BF786-477A-11D2-839D-00C04FD918D0")]
    [InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    private interface IDragSourceHelper
    {
        [PreserveSig]
        int InitializeFromBitmap(
            ref ShDragImage dragImage,
            [MarshalAs(UnmanagedType.Interface)] IDataObject dataObject);
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct NativePoint
    {
        public int X;
        public int Y;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct NativeSize
    {
        public int Width;
        public int Height;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct ShDragImage
    {
        public NativeSize Size;
        public NativePoint Offset;
        public IntPtr Bitmap;
        public uint ColorKey;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct BitmapInfoHeader
    {
        public uint Size;
        public int Width;
        public int Height;
        public ushort Planes;
        public ushort BitCount;
        public uint Compression;
        public uint SizeImage;
        public int XPelsPerMeter;
        public int YPelsPerMeter;
        public uint ClrUsed;
        public uint ClrImportant;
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

    [DllImport("ole32.dll")]
    private static extern int CoCreateInstance(
        ref Guid rclsid,
        IntPtr punkOuter,
        uint context,
        ref Guid riid,
        [MarshalAs(UnmanagedType.Interface)] out IDragSourceHelper helper);

    [DllImport("ole32.dll")]
    private static extern void ReleaseStgMedium(ref STGMEDIUM medium);

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    private static extern uint RegisterClipboardFormatW(string format);

    [DllImport("user32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool GetCursorPos(out NativePoint point);

    [DllImport("user32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool ClientToScreen(IntPtr window, ref NativePoint point);

    [DllImport("user32.dll")]
    private static extern int GetSystemMetrics(int index);

    [DllImport("user32.dll")]
    private static extern uint GetDpiForSystem();

    [DllImport("user32.dll")]
    private static extern uint GetDpiForWindow(IntPtr window);

    [DllImport("user32.dll")]
    private static extern IntPtr GetDC(IntPtr window);

    [DllImport("user32.dll")]
    private static extern int ReleaseDC(IntPtr window, IntPtr dc);

    [DllImport("gdi32.dll", SetLastError = true)]
    private static extern IntPtr CreateDIBSection(IntPtr dc, ref BitmapInfoHeader header, uint usage,
        out IntPtr bits, IntPtr section, uint offset);

    [DllImport("gdi32.dll")]
    private static extern IntPtr CreateCompatibleDC(IntPtr dc);

    [DllImport("gdi32.dll")]
    private static extern IntPtr SelectObject(IntPtr dc, IntPtr obj);

    [DllImport("gdi32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool BitBlt(IntPtr destination, int x, int y, int width, int height,
        IntPtr source, int sourceX, int sourceY, uint operation);

    [DllImport("gdi32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool DeleteDC(IntPtr dc);

    [DllImport("gdi32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool DeleteObject(IntPtr resource);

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
