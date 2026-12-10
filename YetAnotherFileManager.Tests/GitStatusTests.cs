using System.Diagnostics;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     A folder inside a repository used to wait for <c>git status</c> before its rows were painted,
///     and a large working tree can take seconds to answer. The status a listing carries is the one
///     already known; a run that is still going asks for the folder again when it lands.
/// </summary>
public sealed class GitStatusTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-git-tests", Guid.NewGuid().ToString("N"));

    private bool _repository;

    public GitStatusTests()
    {
        Directory.CreateDirectory(_root);

        File.WriteAllText(Path.Combine(_root, "readme.txt"), "x");

        var started = Try.Run(() => Process.Start(new ProcessStartInfo("git")
        {
            ArgumentList = { "init", "--quiet", _root },
            WorkingDirectory = _root,
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true
        })?.WaitForExit(15_000));

        _repository = started.GetOrNull() == true && Directory.Exists(Path.Combine(_root, ".git"));
    }

    public void Dispose()
    {
        foreach (var path in Directory.EnumerateFiles(_root, "*", SearchOption.AllDirectories))
            Try.Run(() => File.SetAttributes(path, FileAttributes.Normal));

        Try.Run(() => Directory.Delete(_root, true));
    }

    [Fact]
    public async Task A_listing_does_not_wait_for_a_status_that_has_to_be_read()
    {
        // A machine without git has nothing to answer this question with.
        if (!_repository)
            return;

        // The first read is the one that waits; it also leaves the answer cached.
        Assert.NotNull(await GitStatus.Instance.ListingAsync(_root));

        // Something changed in the repository, so the next listing has to read it again.
        GitStatus.Invalidate(_root);

        var withoutWaiting = await GitStatus.Instance.ListingAsync(_root, TimeSpan.Zero);

        Assert.Null(withoutWaiting);

        // The run the call started still lands, which is what the badge follows.
        GitListingPayload? later = null;

        for (var attempt = 0; attempt < 100 && later is null; attempt++)
        {
            later = await GitStatus.Instance.ListingAsync(_root, TimeSpan.FromMilliseconds(20));

            if (later is null)
                await Task.Delay(100);
        }

        Assert.NotNull(later);
        Assert.True(string.Equals(Path.GetFullPath(_root), later!.Root, StringComparison.OrdinalIgnoreCase),
            $"The status was read for {later.Root}, not for {_root}.");
    }
}
