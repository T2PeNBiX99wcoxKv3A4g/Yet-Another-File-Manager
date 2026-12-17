using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public sealed class PathNavigationStateTests
{
    [Fact]
    public void Path_before_ready_waits_and_requests_show_when_page_reports_ready()
    {
        var state = new PathNavigationState();

        Assert.True(state.Enqueue("/tmp/folder", false));
        Assert.False(state.EverReady);

        var ready = state.PageReportedReady();

        Assert.True(ready.ShouldShow);
        Assert.Equal([new PendingPath("/tmp/folder", false)], ready.Pending);
        Assert.True(state.PageReady);
    }

    [Fact]
    public void Path_after_ready_can_navigate_immediately()
    {
        var state = new PathNavigationState();
        _ = state.PageReportedReady();

        Assert.False(state.Enqueue("/tmp/folder", false));
        Assert.False(state.PageReportedReady().ShouldShow);
    }

    [Fact]
    public void Forwarded_path_while_page_suspended_waits_for_the_next_ready_and_shows()
    {
        var state = new PathNavigationState();
        _ = state.PageReportedReady();
        state.PageSuspended();
        Assert.False(state.PageReady);

        Assert.True(state.Enqueue("/tmp/archive.zip", false));
        Assert.True(state.EverReady);

        var ready = state.PageReportedReady();

        Assert.True(ready.ShouldShow);
        Assert.Equal([new PendingPath("/tmp/archive.zip", false)], ready.Pending);
        Assert.True(state.PageReady);
    }

    [Fact]
    public void Startup_path_is_repeated_until_acknowledged()
    {
        var state = new PathNavigationState();
        Assert.True(state.Enqueue("/tmp/folder", true));
        var first = state.PageReportedReady();
        Assert.Equal([new PendingPath("/tmp/folder", true)], first.Pending);
        Assert.Equal(["/tmp/folder"], first.Startup);

        var second = state.PageReportedReady();
        Assert.Empty(second.Pending);
        Assert.Equal(["/tmp/folder"], second.Startup);

        state.Acknowledge("/tmp/folder");
        var third = state.PageReportedReady();
        Assert.Empty(third.Startup);
        Assert.False(third.ShouldShow);
    }

    [Fact]
    public void Acknowledge_without_path_clears_all_startup_paths()
    {
        var state = new PathNavigationState();
        Assert.True(state.Enqueue("/tmp/a", true));
        Assert.True(state.Enqueue("/tmp/b", true));
        _ = state.PageReportedReady();

        state.Acknowledge(null);

        Assert.Empty(state.PageReportedReady().Startup);
    }

    [Fact]
    public void Duplicate_startup_path_is_remembered_once_for_retries()
    {
        var state = new PathNavigationState();
        Assert.True(state.Enqueue("/tmp/folder", true));
        Assert.True(state.Enqueue("/tmp/folder", true));

        var ready = state.PageReportedReady();

        Assert.Equal(["/tmp/folder"], ready.Startup);
    }

    [Fact]
    public void Show_request_before_window_exists_is_consumed_once()
    {
        var state = new PathNavigationState();
        state.RequestShow();

        var first = state.PageReportedReady();
        Assert.True(first.ShouldShow);
        Assert.Empty(first.Pending);

        var second = state.PageReportedReady();
        Assert.False(second.ShouldShow);
    }

    [Fact]
    public void Paths_queued_concurrently_before_ready_are_all_kept()
    {
        var state = new PathNavigationState();
        Parallel.For(0, 64, index => Assert.True(state.Enqueue($"/tmp/folder-{index}", false)));

        var ready = state.PageReportedReady();

        Assert.True(ready.ShouldShow);
        Assert.Equal(64, ready.Pending.Length);
        Assert.Equal(64, ready.Pending.Select(path => path.Path).Distinct().Count());
    }

    [Fact]
    public void Suspended_page_with_unacknowledged_startup_path_still_remembers_forwarded_paths()
    {
        var state = new PathNavigationState();
        Assert.True(state.Enqueue("/tmp/startup", true));
        _ = state.PageReportedReady();
        state.PageSuspended();

        Assert.True(state.Enqueue("/tmp/forwarded", false));
        var ready = state.PageReportedReady();

        Assert.True(ready.ShouldShow);
        Assert.Equal([new PendingPath("/tmp/forwarded", false)], ready.Pending);
        Assert.Equal(["/tmp/startup"], ready.Startup);
    }
}
