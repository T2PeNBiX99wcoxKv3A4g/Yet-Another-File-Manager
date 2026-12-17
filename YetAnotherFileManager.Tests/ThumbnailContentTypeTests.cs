using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public class ThumbnailContentTypeTests
{
    [Theory]
    [InlineData("clip.mp4")]
    [InlineData("clip.MKV")]
    [InlineData(@"C:\archive.zip\videos\movie.webm")]
    [InlineData("/tmp/show.mov")]
    [InlineData("trailer.f4v")]
    public void VideoPathsUsePng(string path)
    {
        Assert.True(Thumbnails.IsVideo(path));
        Assert.Equal("image/png", Thumbnails.ContentTypeOf(path));
    }

    [Theory]
    [InlineData("photo.png")]
    [InlineData("canvas.psd")]
    [InlineData("song.mp3")]
    [InlineData("document.pdf")]
    [InlineData("noextension")]
    public void NonVideoPathsUseWebp(string path)
    {
        Assert.False(Thumbnails.IsVideo(path));
        Assert.Equal("image/webp", Thumbnails.ContentTypeOf(path));
    }

    [Theory]
    [InlineData(".mp4")]
    [InlineData(".m4v")]
    [InlineData(".mov")]
    [InlineData(".wmv")]
    [InlineData(".avi")]
    [InlineData(".mkv")]
    [InlineData(".webm")]
    [InlineData(".mpg")]
    [InlineData(".mpeg")]
    [InlineData(".3gp")]
    [InlineData(".3g2")]
    [InlineData(".ts")]
    [InlineData(".m2ts")]
    [InlineData(".mts")]
    [InlineData(".flv")]
    [InlineData(".ogv")]
    [InlineData(".asf")]
    [InlineData(".vob")]
    [InlineData(".rm")]
    [InlineData(".rmvb")]
    [InlineData(".f4v")]
    [InlineData(".mxf")]
    [InlineData(".nut")]
    [InlineData(".dv")]
    [InlineData(".m1v")]
    [InlineData(".m2v")]
    [InlineData(".mpv")]
    [InlineData(".divx")]
    [InlineData(".xvid")]
    public void EveryVideoExtensionIsRecognized(string extension)
    {
        Assert.True(Thumbnails.IsVideo("video" + extension));
        Assert.True(Thumbnails.IsVideo("video" + extension.ToUpperInvariant()));
    }
}
