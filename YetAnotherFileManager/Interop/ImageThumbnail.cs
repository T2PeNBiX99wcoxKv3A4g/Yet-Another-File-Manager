using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.Versioning;
using Serilog;
#if WINDOWS
using Windows.Graphics.Imaging;
using Windows.Storage;
using Windows.Storage.Streams;
#endif

namespace YetAnotherFileManager.Interop;

/// <summary>
///     A thumbnail drawn by the app itself. The shell's image factory flattens some pictures onto
///     black, losing the alpha a PNG sticker carries, so alpha-capable formats are decoded here and
///     rescaled onto a transparent bitmap instead.
/// </summary>
[SupportedOSPlatform("windows")]
internal static class ImageThumbnail
{
    /// <summary>
    ///     Decodes an image at most <paramref name="size" /> pixels large and returns a PNG. WIC is
    ///     asked for the scaled frame first, so a 6000×4000 PNG becomes a small bitmap during the
    ///     decode instead of being materialized at full resolution by GDI+ first; GDI+ stays as the
    ///     fallback for a picture the Windows codecs refuse.
    /// </summary>
    public static Task<byte[]?> PngAsync(string path, int size)
    {
#if WINDOWS
        // WIC is only available from Windows 10 1709; older systems still have the GDI+ path.
        if (!OperatingSystem.IsWindowsVersionAtLeast(10, 0, 16299))
            return Task.FromResult(Png(path, size));

        return WindowsAsync(path, size);
#else
        return Task.FromResult(Png(path, size));
#endif
    }

#if WINDOWS
    [SupportedOSPlatform("windows10.0.16299")]
    private static async Task<byte[]?> WindowsAsync(string path, int size)
    {
        try
        {
            var scaled = await WicAsync(path, size);
            if (scaled is not null)
                return scaled;
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not scale a thumbnail for {Path}; drawing it with GDI+", path);
        }

        return Png(path, size);
    }

    [SupportedOSPlatform("windows10.0.16299")]
    private static async Task<byte[]?> WicAsync(string path, int size)
    {
        using var input = await FileRandomAccessStream.OpenAsync(path, FileAccessMode.Read);
        var decoder = await BitmapDecoder.CreateAsync(input);

        if (decoder.PixelWidth == 0 || decoder.PixelHeight == 0)
            return null;

        var scale = Math.Min((double)size / decoder.PixelWidth, (double)size / decoder.PixelHeight);
        var width = (uint)Math.Max(1, (int)Math.Round(decoder.PixelWidth * Math.Min(scale, 1d)));
        var height = (uint)Math.Max(1, (int)Math.Round(decoder.PixelHeight * Math.Min(scale, 1d)));

        var transform = new BitmapTransform
        {
            ScaledWidth = width,
            ScaledHeight = height,
            InterpolationMode = BitmapInterpolationMode.Fant
        };

        using var bitmap = await decoder.GetSoftwareBitmapAsync(
            BitmapPixelFormat.Bgra8,
            BitmapAlphaMode.Straight,
            transform,
            ExifOrientationMode.IgnoreExifOrientation,
            ColorManagementMode.DoNotColorManage);

        using var output = new InMemoryRandomAccessStream();
        var encoder = await BitmapEncoder.CreateAsync(BitmapEncoder.PngEncoderId, output);
        encoder.SetSoftwareBitmap(bitmap);
        await encoder.FlushAsync();

        var length = checked((int)output.Size);
        var bytes = new byte[length];
        using var reader = new DataReader(output.GetInputStreamAt(0));
        await reader.LoadAsync((uint)length);
        reader.ReadBytes(bytes);
        return bytes;
    }
#endif

    /// <summary>Decodes an image with GDI+ and returns a PNG of it at most <paramref name="size" /> pixels large.</summary>
    private static byte[]? Png(string path, int size)
    {
        try
        {
            using var image = Image.FromFile(path);

            if (image.Width <= 0 || image.Height <= 0)
                return null;

            var scale = Math.Min((double)size / image.Width, (double)size / image.Height);
            var width = Math.Max(1, (int)Math.Round(image.Width * Math.Min(scale, 1d)));
            var height = Math.Max(1, (int)Math.Round(image.Height * Math.Min(scale, 1d)));

            using var bitmap = new Bitmap(width, height, PixelFormat.Format32bppArgb);

            using (var graphics = Graphics.FromImage(bitmap))
            {
                graphics.Clear(Color.Transparent);
                graphics.CompositingMode = CompositingMode.SourceOver;
                graphics.CompositingQuality = CompositingQuality.HighQuality;
                graphics.InterpolationMode = InterpolationMode.HighQualityBicubic;
                graphics.PixelOffsetMode = PixelOffsetMode.HighQuality;
                graphics.SmoothingMode = SmoothingMode.HighQuality;
                graphics.DrawImage(image, new Rectangle(0, 0, width, height));
            }

            using var stream = new MemoryStream(64 * 1024);
            bitmap.Save(stream, ImageFormat.Png);
            return stream.ToArray();
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not draw a thumbnail for {Path}", path);
            return null;
        }
    }
}
