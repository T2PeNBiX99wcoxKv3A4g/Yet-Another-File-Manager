using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     A shared folder is polled, so the answer for a listing that has not changed has to be cheap and
///     certain: the caller sends the signature of what it holds, and the same signature coming back
///     means the rows on screen are still the ones on disk.
/// </summary>
public sealed class ShareSignatureTests
{
    [Fact]
    public void A_first_look_always_asks_for_the_rows()
    {
        Assert.False(ShareService.StillHolds(0, 123));
        Assert.False(ShareService.StillHolds(0, 0));
    }

    [Fact]
    public void The_same_signature_means_the_listing_did_not_move()
    {
        Assert.True(ShareService.StillHolds(123, 123));
    }

    [Fact]
    public void A_different_signature_means_the_rows_have_to_come_again()
    {
        Assert.False(ShareService.StillHolds(123, 124));
        Assert.False(ShareService.StillHolds(-1, 124));
    }
}
