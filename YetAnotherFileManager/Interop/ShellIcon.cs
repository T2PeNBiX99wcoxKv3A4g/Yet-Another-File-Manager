using System.Buffers.Text;
using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using Serilog;

namespace YetAnotherFileManager.Interop;

/// <summary>
///     The icon Explorer would show for a path, as a PNG data URL the interface can put in an
///     <c>&lt;img&gt;</c>. Files are asked for by extension (no disk access, no per-file handler run);
///     folders are asked for by path so a custom <c>desktop.ini</c> icon is picked up.
/// </summary>
[SupportedOSPlatform("windows")]
internal static unsafe partial class ShellIcon
{
    private const uint ShgfiIcon = 0x000000100;
    private const uint ShgfiLargeIcon = 0x000000000;
    private const uint ShgfiSysIconIndex = 0x000004000;
    private const uint ShgfiUseFileAttributes = 0x000000010;

    private const uint FileAttributeDirectory = 0x00000010;
    private const uint FileAttributeNormal = 0x00000080;

    /// <summary><c>SHIL_JUMBO</c>: the 256×256 image list, for grid tiles that need sharp icons.</summary>
    private const int ShilJumbo = 0x4;

    private const uint SiigbfIconOnly = 0x4;

    /// <summary><c>ILD_TRANSPARENT</c>.</summary>
    private const uint IldTransparent = 0x1;

    private const int ReleaseSlot = 2;

    /// <summary>
    ///     <c>IImageList::GetIcon</c>. The vtable is Add, ReplaceIcon, SetOverlayImage, Replace,
    ///     AddMasked, Draw, <b>Remove</b>, GetIcon — the Remove slot is easy to miss.
    /// </summary>
    private const int GetIconSlot = 10;

    /// <summary><c>IShellItemImageFactory::GetImage</c>, after the three IUnknown slots.</summary>
    private const int GetImageSlot = 3;

    private const int DibRgbColors = 0;
    private const int BiRgb = 0;

    private static readonly Guid ImageListId = new("46EB5926-582E-4017-9FDF-E8998DAA0950");
    private static readonly Guid ImageFactoryId = new("bcc18b79-ba16-442f-80c4-8a59c30c463b");

    private const int CacheLimit = 4096;

    private static readonly TimeSpan CacheFor = TimeSpan.FromMinutes(10);
    private static readonly Dictionary<string, (string? Value, long Expires)> Cache =
        new(StringComparer.OrdinalIgnoreCase);
    private static readonly Queue<string> Order = new();
    private static readonly Lock Gate = new();

    /// <summary>
    ///     The shell answers the same path with the same icon; asking it again costs a COM call, an
    ///     icon extraction and a PNG encode. The cache expires so a changed association is picked up
    ///     without restarting the app.
    /// </summary>
    private static string? Cached(string key, Func<string?> read)
    {
        var now = Environment.TickCount64;

        lock (Gate)
            if (Cache.TryGetValue(key, out var known) && known.Expires > now)
                return known.Value;

        var value = Try.Run(read).GetOrNull();

        // A missing icon is usually a race: the shell may still be warming up when the first rows
        // ask. Caching that null would hide the icon for the cache's whole lifetime, so only real
        // answers are kept and the next ask tries again.
        if (value is null)
            return null;

        lock (Gate)
        {
            // Only a newly added key goes into the order queue; re-adding one would let the queue
            // evict entries that are still wanted.
            if (Cache.TryAdd(key, (value, now + (long)CacheFor.TotalMilliseconds)))
                Order.Enqueue(key);

            while (Order.Count > CacheLimit && Order.TryDequeue(out var oldest))
                Cache.Remove(oldest);
        }

        return value;
    }

    /// <summary>
    ///     Attribute lookups depend only on the directory flag and the extension, so every file of one
    ///     type shares one shell answer instead of caching the same icon under thousands of paths.
    ///     Volume roots are the exception: the shell gives them a drive/share icon rather than the
    ///     generic folder icon. Actual file and custom-icon lookups stay keyed by their full path.
    /// </summary>
    private static string CacheKey(char size, string path, bool directory, bool useFileAttributes) =>
        ShellIconKey.CacheKey(size, path, directory, useFileAttributes);

    public static string? DataUrl(string path, bool directory, bool useFileAttributes)
    {
        if (string.IsNullOrWhiteSpace(path))
            return null;

        return Cached(CacheKey('l', path, directory, useFileAttributes),
            () => ReadDataUrl(path, directory, useFileAttributes));
    }

    private static string? ReadDataUrl(string path, bool directory, bool useFileAttributes)
    {
        var attributes = directory ? FileAttributeDirectory : FileAttributeNormal;
        var flags = ShgfiIcon | ShgfiLargeIcon | (useFileAttributes ? ShgfiUseFileAttributes : 0);

        var info = new ShellFileInfo();
        if (ShellGetFileInfo(path, attributes, ref info, (uint)Marshal.SizeOf<ShellFileInfo>(), flags) == IntPtr.Zero
            || info.Icon == IntPtr.Zero)
            return null;

        try
        {
            return ToDataUrl(info.Icon);
        }
        finally
        {
            DestroyIcon(info.Icon);
        }
    }

    /// <summary>
    ///     The 256×256 version of the same icon, for grid tiles and the details preview. Falls back to
    ///     the normal large icon when the jumbo image list or the icon itself is missing.
    /// </summary>
    public static string? JumboDataUrl(string path, bool directory, bool useFileAttributes)
    {
        if (string.IsNullOrWhiteSpace(path))
            return null;

        return Cached(CacheKey('j', path, directory, useFileAttributes),
            () => ReadJumboDataUrl(path, directory, useFileAttributes));
    }

    private static string? ReadJumboDataUrl(string path, bool directory, bool useFileAttributes)
    {
        try
        {
            var attributes = directory ? FileAttributeDirectory : FileAttributeNormal;
            var flags = ShgfiSysIconIndex | (useFileAttributes ? ShgfiUseFileAttributes : 0);
            var info = new ShellFileInfo();

            if (ShellGetFileInfo(path, attributes, ref info, (uint)Marshal.SizeOf<ShellFileInfo>(), flags) == IntPtr.Zero)
                return ReadDataUrl(path, directory, useFileAttributes);

            if (SHGetImageList(ShilJumbo, in ImageListId, out var list) != 0 || list == IntPtr.Zero)
                return ReadDataUrl(path, directory, useFileAttributes);

            try
            {
                var getIcon = (delegate* unmanaged[Stdcall]<IntPtr, int, uint, IntPtr*, int>)
                    (*(IntPtr**)list)[GetIconSlot];

                var icon = IntPtr.Zero;

                if (getIcon(list, info.IconIndex, IldTransparent, &icon) != 0 || icon == IntPtr.Zero)
                    return ReadDataUrl(path, directory, useFileAttributes);

                try
                {
                    return ToDataUrl(icon);
                }
                finally
                {
                    DestroyIcon(icon);
                }
            }
            finally
            {
                ((delegate* unmanaged[Stdcall]<IntPtr, uint>)(*(IntPtr**)list)[ReleaseSlot])(list);
            }
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not read a jumbo icon for {Path}", path);
            return ReadDataUrl(path, directory, useFileAttributes);
        }
    }

    /// <summary>
    ///     The 256×256 icon through the shell item factory. Unlike the shared image list this keeps a
    ///     folder's own desktop.ini icon, which the index-based jumbo list can replace with the
    ///     generic folder. Returns null when the shell has no image so the caller can fall back.
    /// </summary>
    public static string? ShellItemDataUrl(string path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return null;

        return Cached(CacheKey('s', path, true, false), () => ReadShellItemDataUrl(path));
    }

    private static string? ReadShellItemDataUrl(string path)
    {
        try
        {
            if (SHCreateItemFromParsingName(path, IntPtr.Zero, in ImageFactoryId, out var item) != 0
                || item == IntPtr.Zero)
                return null;

            try
            {
                var getImage = (delegate* unmanaged[Stdcall]<IntPtr, NativeSize, uint, IntPtr*, int>)
                    (*(IntPtr**)item)[GetImageSlot];
                var size = new NativeSize {Width = 256, Height = 256};
                var bitmap = IntPtr.Zero;

                if (getImage(item, size, SiigbfIconOnly, &bitmap) != 0 || bitmap == IntPtr.Zero)
                    return null;

                try
                {
                    return BitmapToDataUrl(bitmap);
                }
                finally
                {
                    DeleteObject(bitmap);
                }
            }
            finally
            {
                ((delegate* unmanaged[Stdcall]<IntPtr, uint>)(*(IntPtr**)item)[ReleaseSlot])(item);
            }
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not read a shell item icon for {Path}", path);
            return null;
        }
    }

    private static string? ToDataUrl(IntPtr icon)
    {
        if (!GetIconInfo(icon, out var info))
            return null;

        try
        {
            return info.ColorBitmap == IntPtr.Zero ? null : BitmapToDataUrl(info.ColorBitmap);
        }
        finally
        {
            if (info.MaskBitmap != IntPtr.Zero)
                DeleteObject(info.MaskBitmap);

            if (info.ColorBitmap != IntPtr.Zero)
                DeleteObject(info.ColorBitmap);
        }
    }

    private static string? BitmapToDataUrl(IntPtr source)
    {
        if (GetObject(source, Marshal.SizeOf<Bitmap>(), out var bitmap) == 0)
            return null;

        var width = bitmap.Width;
        var height = Math.Abs(bitmap.Height);
        if (width <= 0 || height <= 0 || width > 256 || height > 256)
            return null;

        var header = new BitmapInfoHeader
        {
            Size = (uint)Marshal.SizeOf<BitmapInfoHeader>(),
            Width = width,
            Height = -height, // top-down rows
            Planes = 1,
            BitCount = 32,
            Compression = BiRgb
        };

        var pixels = new byte[width * height * 4];
        var dc = GetDC(IntPtr.Zero);

        if (dc == IntPtr.Zero)
            return null;

        try
        {
            fixed (byte* buffer = pixels)
                if (GetDIBits(dc, source, 0, (uint)height, buffer, ref header, DibRgbColors) == 0)
                    return null;
        }
        finally
        {
            ReleaseDC(IntPtr.Zero, dc);
        }

        // The shell stores BGRA; icons drawn without alpha come back fully transparent.
        var hasAlpha = false;
        for (var index = 3; index < pixels.Length; index += 4)
            if (pixels[index] != 0)
            {
                hasAlpha = true;
                break;
            }

        for (var index = 0; index < pixels.Length; index += 4)
        {
            (pixels[index], pixels[index + 2]) = (pixels[index + 2], pixels[index]);
            if (!hasAlpha)
                pixels[index + 3] = 0xFF;
        }

        return $"data:image/png;base64,{Base64.EncodeToString(Png.Encode(width, height, pixels))}";
    }

    [LibraryImport("shell32.dll", EntryPoint = "SHGetFileInfoW", StringMarshalling = StringMarshalling.Utf16)]
    private static partial IntPtr ShellGetFileInfo(string path, uint attributes, ref ShellFileInfo info, uint size,
        uint flags);

    [LibraryImport("shell32.dll")]
    private static partial int SHGetImageList(int imageList, in Guid riid, out IntPtr list);

    [LibraryImport("shell32.dll", StringMarshalling = StringMarshalling.Utf16)]
    private static partial int SHCreateItemFromParsingName(string path, IntPtr bindContext, in Guid riid, out IntPtr item);

    [StructLayout(LayoutKind.Sequential)]
    private struct NativeSize
    {
        public int Width;
        public int Height;
    }

    [LibraryImport("user32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool DestroyIcon(IntPtr icon);

    [LibraryImport("user32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool GetIconInfo(IntPtr icon, out IconInfo info);

    [LibraryImport("user32.dll")]
    private static partial IntPtr GetDC(IntPtr window);

    [LibraryImport("user32.dll")]
    private static partial int ReleaseDC(IntPtr window, IntPtr dc);

    [LibraryImport("gdi32.dll", EntryPoint = "GetObjectW")]
    private static partial int GetObject(IntPtr handle, int size, out Bitmap bitmap);

    // The pixels are passed as a fixed buffer, whose length the generator cannot infer from a byte[].
    [LibraryImport("gdi32.dll")]
    private static partial int GetDIBits(IntPtr dc, IntPtr bitmap, uint start, uint lines, byte* bits,
        ref BitmapInfoHeader header, uint usage);

    [LibraryImport("gdi32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool DeleteObject(IntPtr handle);

    // Matches SHFILEINFOW exactly: three fields, then the display and type names as wide chars.
    [StructLayout(LayoutKind.Sequential)]
    private struct ShellFileInfo
    {
        public IntPtr Icon;
        public int IconIndex;
        public uint Attributes;
        public fixed char DisplayName[260];
        public fixed char TypeName[80];
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct IconInfo
    {
        // BOOL, so the struct stays blittable for LibraryImport; only the two bitmaps are used.
        public int IsIcon;

        public uint HotspotX;
        public uint HotspotY;
        public IntPtr MaskBitmap;
        public IntPtr ColorBitmap;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct Bitmap
    {
        public int Type;
        public int Width;
        public int Height;
        public int WidthBytes;
        public ushort Planes;
        public ushort BitsPixel;
        public IntPtr Bits;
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
        public uint ColorsUsed;
        public uint ColorsImportant;
    }
}
/// <summary>
///     Cache key rules for shell icons. Kept outside the Windows-only class so the path rules can
///     be checked on every host without reaching a shell.
/// </summary>
internal static class ShellIconKey
{
    /// <summary>
    ///     Whether the path names a volume root such as <c>C:\</c>, <c>C:</c> or a UNC share root.
    ///     The shell gives these their own drive/share icon, so they cannot share the generic folder
    ///     icon that ordinary directory attribute lookups return.
    /// </summary>
    internal static bool IsVolumeRoot(string path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return false;

        var trimmed = path.TrimEnd('\\', '/');
        if (trimmed.Length == 2 && char.IsAsciiLetter(trimmed[0]) && trimmed[1] == ':')
            return true;

        var root = Path.GetPathRoot(trimmed);
        return root is { Length: > 0 }
               && string.Equals(trimmed, root.TrimEnd('\\', '/'), StringComparison.OrdinalIgnoreCase);
    }

    internal static string CacheKey(char size, string path, bool directory, bool useFileAttributes) =>
        useFileAttributes && !(directory && IsVolumeRoot(path))
            ? $"{size}|a|{(directory ? 'd' : 'f')}|{(directory ? "" : Path.GetExtension(path))}"
            : $"{size}|p|{(directory ? 'd' : 'f')}|{path}";
}
