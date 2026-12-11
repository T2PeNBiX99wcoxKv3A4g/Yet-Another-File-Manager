using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Folder sizes are walked in the background. The folder the window shows has to be measured
///     before the backlog the folders left behind queued, and work for a folder that vanished while it
///     waited must not stall the queue.
/// </summary>
[Collection("watcher")]
public sealed class FolderMeasureTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-measure-tests", Guid.NewGuid().ToString("N"));

    public FolderMeasureTests() => Directory.CreateDirectory(_root);

    public void Dispose()
    {
        IndexFocus.Set(null);
        Try.Run(() => Directory.Delete(_root, true));
    }

    [Fact]
    public void The_folder_on_screen_is_served_before_the_backlog()
    {
        var lane = new FocusedLane<string>();

        lane.Enqueue("backlog 1", false);
        lane.Enqueue("backlog 2", false);
        lane.Enqueue("screen", true);

        Assert.True(lane.TryDequeue(out var first));
        Assert.Equal("screen", first);

        Assert.True(lane.TryDequeue(out var second));
        Assert.Equal("backlog 1", second);

        Assert.True(lane.TryDequeue(out var third));
        Assert.Equal("backlog 2", third);

        Assert.False(lane.TryDequeue(out _));
    }

    [Fact]
    public void The_panel_reads_both_queues_and_keeps_them_apart()
    {
        var lane = new FocusedLane<string>();

        lane.Enqueue("screen 1", true);
        lane.Enqueue("backlog 1", false);
        lane.Enqueue("screen 2", true);

        Assert.Equal(["screen 1", "screen 2"], lane.SnapshotFocused());
        Assert.Equal(["backlog 1"], lane.SnapshotBacklog());

        Assert.True(lane.TryDequeueFocused(out var first));
        Assert.Equal("screen 1", first);
        Assert.Equal(["screen 2"], lane.SnapshotFocused());
        Assert.Equal(["backlog 1"], lane.SnapshotBacklog());
    }

    [Fact]
    public void Work_queued_before_the_folder_came_on_screen_is_promoted_and_keeps_its_order()
    {
        var lane = new FocusedLane<string>();

        foreach (var item in new[] { "first", "promoted 1", "second", "promoted 2", "third" })
            lane.Enqueue(item, false);

        lane.Promote(item => item.StartsWith("promoted", StringComparison.Ordinal));

        List<string> order = [];

        while (lane.TryDequeue(out var item))
            order.Add(item);

        Assert.Equal(["promoted 1", "promoted 2", "first", "second", "third"], order);
    }

    [Fact]
    public void A_folder_that_vanished_while_it_waited_does_not_hold_the_queue()
    {
        var shown = Path.Combine(_root, "shown");
        Directory.CreateDirectory(Path.Combine(shown, "kept"));

        File.WriteAllBytes(Path.Combine(shown, "kept", "a.bin"), new byte[128]);

        IndexFocus.Set(shown);

        // A child that was there when the listing was walked and gone before the queue reached it.
        FolderMeasureService.Instance.Request(shown, ["gone"], false);
        FolderMeasureService.Instance.Request(shown, ["kept"], false);

        Assert.Equal(128, Measured(shown, "kept", 128));
        Assert.DoesNotContain("gone", FolderMeasureService.Instance.Latest(shown).Sizes.Keys);
    }

    [Fact]
    public void Work_queued_before_the_window_said_which_folder_it_shows_is_still_measured()
    {
        var shown = Path.Combine(_root, "shown");
        var other = Path.Combine(_root, "other");

        Directory.CreateDirectory(Path.Combine(shown, "child"));
        Directory.CreateDirectory(other);

        File.WriteAllBytes(Path.Combine(shown, "child", "a.bin"), new byte[64]);

        // The listing is asked for while another folder is still the one on screen.
        IndexFocus.Set(other);
        FolderMeasureService.Instance.Request(shown, ["child"], false);

        IndexFocus.Set(shown);
        FolderMeasureService.Instance.Promote(shown);

        Assert.Equal(64, Measured(shown, "child", 64));
    }

    [Fact]
    public void Work_for_a_folder_the_window_left_behind_is_no_longer_wanted()
    {
        var shown = Path.Combine(_root, "shown");
        var left = Path.Combine(_root, "left");

        Directory.CreateDirectory(shown);
        Directory.CreateDirectory(left);

        DirectoryWatcher.Instance.Watch([shown], "test");

        Assert.True(FolderMeasureService.StillWanted(shown, Environment.TickCount64));

        // A listing is asked for before the window has said which folders it shows, so fresh work
        // is wanted even for a folder nobody admits to showing yet.
        Assert.True(FolderMeasureService.StillWanted(left, Environment.TickCount64));
        Assert.False(FolderMeasureService.StillWanted(left, Environment.TickCount64 - 10_000));

        // With nothing on screen there is nothing to abandon work for.
        DirectoryWatcher.Instance.Watch([], "test");

        Assert.True(FolderMeasureService.StillWanted(left, Environment.TickCount64 - 10_000));
    }

    [Fact]
    public void The_two_lanes_can_be_taken_one_at_a_time()
    {
        var lane = new FocusedLane<string>();

        lane.Enqueue("slow 1", false);
        lane.Enqueue("slow 2", false);
        lane.Enqueue("fast", true);

        Assert.True(lane.TryDequeueFocused(out var fast));
        Assert.Equal("fast", fast);
        Assert.False(lane.TryDequeueFocused(out _));

        Assert.True(lane.TryDequeueBacklog(out var slow));
        Assert.Equal("slow 1", slow);
    }

    [Fact]
    public void Promotion_answers_how_many_rows_moved()
    {
        var lane = new FocusedLane<string>();

        foreach (var item in new[] { "a", "keep", "b" })
            lane.Enqueue(item, false);

        Assert.Equal(2, lane.Promote(item => item != "keep"));
        Assert.Equal(0, lane.Promote(item => item == "keep" && false));
    }

    [Fact]
    public void Work_for_a_folder_behind_another_one_is_still_measured()
    {
        var behind = Path.Combine(_root, "behind");

        Directory.CreateDirectory(Path.Combine(behind, "child"));
        File.WriteAllBytes(Path.Combine(behind, "child", "a.bin"), new byte[32]);

        // Something else is the folder on screen, so this work belongs to the slow lane.
        IndexFocus.Set(Path.Combine(_root, "front"));

        FolderMeasureService.Instance.Request(behind, ["child"], false);

        Assert.Equal(32, Measured(behind, "child", 32));
    }

    /// <summary>The size announced for one child, once it matches, or the last one seen.</summary>
    private static long Measured(string parent, string child, long expected)
    {
        var size = long.MinValue;

        for (var attempt = 0; attempt < 100; attempt++)
        {
            size = FolderMeasureService.Instance.Latest(parent).Sizes.GetValueOrDefault(child, long.MinValue);

            if (size == expected)
                return size;

            Thread.Sleep(50);
        }

        return size;
    }
}
