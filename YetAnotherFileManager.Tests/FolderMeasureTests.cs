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
        DirectoryWatcher.Instance.Watch([], "test");
        IndexFocus.Set(null);

        foreach (var path in Directory.EnumerateFiles(_root, "*", SearchOption.AllDirectories))
        {
            Try.Run(() => File.SetAttributes(path, FileAttributes.Normal));
            Try.Run(() => File.Delete(path));
        }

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
    public async Task Work_for_a_folder_the_window_left_behind_still_completes()
    {
        var shown = Path.Combine(_root, "shown");
        var left = Path.Combine(_root, "left");

        Directory.CreateDirectory(shown);
        Directory.CreateDirectory(Path.Combine(left, "child"));
        await File.WriteAllBytesAsync(Path.Combine(left, "child", "a.bin"), new byte[128]);

        // The user is somewhere else and the folder is not watched. Its work is still drained by
        // the lazy lane instead of being thrown away when a short grace runs out.
        IndexFocus.Set(shown);
        DirectoryWatcher.Instance.Watch([shown], "test");
        FolderMeasureService.Instance.Request(left, ["child"], false);

        Assert.Equal(128, await MeasuredAsync(left, "child", 128));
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

    [Fact]
    public async Task Every_child_folder_is_queued_even_when_the_listing_is_large()
    {
        // More than the old 2,000-child threshold, where only the first 128 children were queued.
        var names = Enumerable.Range(0, 2_001).Select(index => $"folder-{index:D4}").ToList();

        foreach (var name in names)
            Directory.CreateDirectory(Path.Combine(_root, name));

        IndexFocus.Set(_root);
        FolderMeasureService.Instance.Request(_root, names, false);

        var sizes = await WaitForAsync(() =>
        {
            var latest = FolderMeasureService.Instance.Latest(_root).Sizes;
            return latest.Count == names.Count ? latest : null;
        }, TimeSpan.FromSeconds(60));

        Assert.Equal(names.Count, sizes.Count);
        Assert.All(names, name => Assert.Equal(0, sizes[name]));
    }

    [Fact]
    public async Task Promotion_from_the_backlog_does_not_deadlock_or_drop_work()
    {
        var shown = Path.Combine(_root, "shown");
        var other = Path.Combine(_root, "other");
        Directory.CreateDirectory(shown);
        Directory.CreateDirectory(other);

        var names = Enumerable.Range(0, 40).Select(index => $"child-{index:D2}").ToList();

        foreach (var name in names)
        {
            var folder = Path.Combine(shown, name);
            Directory.CreateDirectory(folder);
            await File.WriteAllBytesAsync(Path.Combine(folder, "a.bin"), new byte[11]);
        }

        IndexFocus.Set(other);
        FolderMeasureService.Instance.Request(shown, names, false);

        IndexFocus.Set(shown);
        FolderMeasureService.Instance.Promote(shown);

        await Task.WhenAll(Enumerable.Range(0, 8)
            .Select(_ => Task.Run(() => FolderMeasureService.Instance.Promote(shown))));

        var sizes = await WaitForAsync(() =>
        {
            var latest = FolderMeasureService.Instance.Latest(shown).Sizes;
            return latest.Count == names.Count ? latest : null;
        }, TimeSpan.FromSeconds(30));

        Assert.Equal(names.Count, sizes.Count);
        Assert.All(names, name => Assert.Equal(11, sizes[name]));
    }

    [Fact]
    public async Task A_vanished_child_is_cleaned_up_so_it_can_be_measured_when_it_appears()
    {
        var shown = Path.Combine(_root, "shown");
        Directory.CreateDirectory(shown);
        IndexFocus.Set(shown);

        FolderMeasureService.Instance.Request(shown, ["late"], false);

        // Let the worker reach the missing folder and clean up its queue entry.
        await Task.Delay(200);

        var late = Path.Combine(shown, "late");
        Directory.CreateDirectory(late);
        await File.WriteAllBytesAsync(Path.Combine(late, "a.bin"), new byte[77]);

        FolderMeasureService.Instance.Request(shown, ["late"], false);

        Assert.Equal(77, await MeasuredAsync(shown, "late", 77));
    }

    [Fact]
    public async Task A_deleted_folder_does_not_hold_the_queue()
    {
        var shown = Path.Combine(_root, "shown");
        var deleted = Path.Combine(shown, "deleted");
        var kept = Path.Combine(shown, "kept");
        var other = Path.Combine(_root, "other");

        Directory.CreateDirectory(deleted);
        Directory.CreateDirectory(kept);
        Directory.CreateDirectory(other);
        await File.WriteAllBytesAsync(Path.Combine(deleted, "a.bin"), new byte[999]);
        await File.WriteAllBytesAsync(Path.Combine(kept, "a.bin"), new byte[55]);

        IndexFocus.Set(other);
        FolderMeasureService.Instance.Request(shown, ["deleted", "kept"], false);

        Try.Run(() =>
        {
            foreach (var file in Directory.EnumerateFiles(deleted, "*", SearchOption.AllDirectories))
            {
                File.SetAttributes(file, FileAttributes.Normal);
                File.Delete(file);
            }

            Directory.Delete(deleted, true);
        });

        Assert.Equal(55, await MeasuredAsync(shown, "kept", 55));
    }

    [Fact]
    public async Task A_promoted_item_wakes_a_waiting_fast_worker()
    {
        var lane = new FocusedLane<string>();
        lane.Enqueue("waiting", false);

        var taken = lane.DequeueFocusedAsync().AsTask();

        Assert.Equal(1, lane.Promote(item => item == "waiting"));
        Assert.Equal("waiting", await taken.WaitAsync(TimeSpan.FromSeconds(2)));
    }

    /// <summary>The size announced for one child, once it matches, or the last one seen.</summary>
    private static long Measured(string parent, string child, long expected) =>
        MeasuredAsync(parent, child, expected).GetAwaiter().GetResult();

    private static async Task<long> MeasuredAsync(string parent, string child, long expected)
    {
        var size = long.MinValue;

        for (var attempt = 0; attempt < 200; attempt++)
        {
            size = FolderMeasureService.Instance.Latest(parent).Sizes.GetValueOrDefault(child, long.MinValue);

            if (size == expected)
                return size;

            await Task.Delay(50);
        }

        return size;
    }

    private static async Task<T> WaitForAsync<T>(Func<T?> probe, TimeSpan timeout) where T : class
    {
        var until = Environment.TickCount64 + (long)timeout.TotalMilliseconds;

        while (Environment.TickCount64 < until)
        {
            if (probe() is { } value)
                return value;

            await Task.Delay(50);
        }

        return probe() ?? throw new TimeoutException("The expected measurements never arrived.");
    }
}
