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
    [InlineData("robot.stl")]
    [InlineData("MODEL.GLB")]
    [InlineData(@"C:\archive.zip\models\scene.obj")]
    [InlineData("/tmp/part.ply")]
    [InlineData("house.gltf")]
    [InlineData("figure.fbx")]
    public void ModelPathsUsePng(string path)
    {
        Assert.True(Thumbnails.IsModel(path));
        Assert.False(Thumbnails.IsVideo(path));
        Assert.Equal("image/png", Thumbnails.ContentTypeOf(path));
    }

    [Theory]
    [InlineData("photo.png")]
    [InlineData("pointer.cur")]
    [InlineData("canvas.psd")]
    [InlineData("song.mp3")]
    [InlineData("document.pdf")]
    [InlineData("noextension")]
    public void NonVideoPathsUseWebp(string path)
    {
        Assert.False(Thumbnails.IsVideo(path));
        Assert.False(Thumbnails.IsModel(path));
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

    [Theory]
    [InlineData(".stl")]
    [InlineData(".obj")]
    [InlineData(".ply")]
    [InlineData(".gltf")]
    [InlineData(".glb")]
    [InlineData(".3mf")]
    [InlineData(".fbx")]
    [InlineData(".dae")]
    [InlineData(".3ds")]
    [InlineData(".off")]
    [InlineData(".amf")]
    [InlineData(".vrm")]
    [InlineData(".usdz")]
    [InlineData(".blend")]
    public void EveryModelExtensionIsRecognized(string extension)
    {
        Assert.True(Thumbnails.IsModel("model" + extension));
        Assert.True(Thumbnails.IsModel("model" + extension.ToUpperInvariant()));
        Assert.Equal("image/png", Thumbnails.ContentTypeOf("model" + extension));
    }
}
