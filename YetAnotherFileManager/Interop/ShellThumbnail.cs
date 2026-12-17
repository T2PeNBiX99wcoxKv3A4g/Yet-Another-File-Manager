using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using Serilog;

namespace YetAnotherFileManager.Interop;

/// <summary>
///     Real thumbnails from the shell: for videos, whose frames the image decoders cannot draw,
///     this is the same picture Explorer's gallery shows at the size we ask for. Images stay on
///     the backend decoders and never use this fallback.
/// </summary>
/// <remarks>
///     The application is trimmed, which turns built-in COM interop off, so the interface is walked
///     by hand instead of through <c>[ComImport]</c>: one QueryInterface-less cast, one vtable slot.
/// </remarks>
[SupportedOSPlatform("windows")]
internal static unsafe partial class ShellThumbnail
{
    private const int SiigbfResizeToFit = 0x00;
    private const int SiigbfBiggerSizeOk = 0x01;

    /// <summary>Size shell thumbnail providers are known to answer reliably; used when a larger request fails.</summary>
    private const int ShellFallbackSize = 512;

    /// <summary><c>IUnknown::Release</c> lives at slot 2 of every COM vtable.</summary>
    private const int ReleaseSlot = 2;

    /// <summary><c>IShellItemImageFactory::GetImage</c> follows the three IUnknown slots.</summary>
    private const int GetImageSlot = 3;

    private static readonly Guid ImageFactoryId = new("bcc18b79-ba16-442f-80c4-8a59c30c463b");

    public static byte[]? Bytes(string path, int size)
    {
        if (string.IsNullOrWhiteSpace(path) || !File.Exists(path))
            return null;

        try
        {
            if (SHCreateItemFromParsingName(path, IntPtr.Zero, in ImageFactoryId, out var item) != 0
                || item == IntPtr.Zero)
                return null;

            try
            {
                // Some shell providers fail above about 640 px, and some hand back a bitmap larger
                // than BitmapImage accepts (1024 px), instead of scaling to the requested size; the
                // old 512 px cap on thumbnails hid both. Retry at 512 so a large preview still loads.
                var bytes = Read(item, size);

                if (bytes is null && size > ShellFallbackSize)
                    bytes = Read(item, ShellFallbackSize);

                return bytes;
            }
            finally
            {
                ((delegate* unmanaged[Stdcall]<IntPtr, uint>)(*(IntPtr**)item)[ReleaseSlot])(item);
            }
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not read a thumbnail for {Path}", path);
            return null;
        }
    }

    private static byte[]? Read(IntPtr item, int size)
    {
        var getImage = (delegate* unmanaged[Stdcall]<IntPtr, NativeSize, int, IntPtr*, int>)
            (*(IntPtr**)item)[GetImageSlot];

        var request = new NativeSize
        {
            Width = size,
            Height = size
        };
        var bitmap = IntPtr.Zero;

        if (getImage(item, request, SiigbfResizeToFit | SiigbfBiggerSizeOk, &bitmap) != 0
            || bitmap == IntPtr.Zero)
            return null;

        try
        {
            return BitmapImage.ToPng(bitmap);
        }
        finally
        {
            DeleteObject(bitmap);
        }
    }

    [LibraryImport("shell32.dll", StringMarshalling = StringMarshalling.Utf16)]
    private static partial int SHCreateItemFromParsingName(string path, IntPtr bindContext, in Guid iid,
        out IntPtr item);

    [LibraryImport("gdi32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool DeleteObject(IntPtr handle);

    [StructLayout(LayoutKind.Sequential)]
    private struct NativeSize
    {
        public int Width;
        public int Height;
    }
}
