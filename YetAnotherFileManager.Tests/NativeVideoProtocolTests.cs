using System.Buffers.Binary;
using System.Runtime.Versioning;
using Xunit;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Tests;

[SupportedOSPlatform("windows")]
public sealed class NativeVideoProtocolTests
{
    [Fact]
    public void FrameHeaderCarriesEpochPtsAndSize()
    {
        var packet = new byte[LiveMediaServer.FrameHeaderBytes];

        LiveMediaServer.WriteFrameHeader(packet, 42, 123456, 320, 180);

        Assert.Equal(1, packet[0]);
        Assert.Equal(42, BinaryPrimitives.ReadInt64LittleEndian(packet.AsSpan(1)));
        Assert.Equal(123456, BinaryPrimitives.ReadInt64LittleEndian(packet.AsSpan(9)));
        Assert.Equal(320, BinaryPrimitives.ReadInt32LittleEndian(packet.AsSpan(17)));
        Assert.Equal(180, BinaryPrimitives.ReadInt32LittleEndian(packet.AsSpan(21)));
    }

    [Fact]
    public void AudioHeaderCarriesEpochPtsAndByteCount()
    {
        var packet = new byte[LiveMediaServer.AudioHeaderBytes];

        LiveMediaServer.WriteAudioHeader(packet, 9, 250, 3840);

        Assert.Equal(2, packet[0]);
        Assert.Equal(9, BinaryPrimitives.ReadInt64LittleEndian(packet.AsSpan(1)));
        Assert.Equal(250, BinaryPrimitives.ReadInt64LittleEndian(packet.AsSpan(9)));
        Assert.Equal(3840, BinaryPrimitives.ReadInt32LittleEndian(packet.AsSpan(17)));
    }
}
