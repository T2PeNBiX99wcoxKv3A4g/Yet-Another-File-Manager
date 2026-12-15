using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The folder on screen is walked in parallel to the bottom and combined back up: every child
///     folder gets its own total, nested indexes get their children's rows, and huge siblings cannot
///     hold the small ones behind them. Work outside the folder on screen still drains lazily.
/// </summary>
[Collection("watcher")]
public sealed class FolderMeasureParallelTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-parallel-tests", Guid.NewGuid().ToString("N"));

    public FolderMeasureParallelTests() => Directory.CreateDirectory(_root);

    public void Dispose()
    {
        FolderMeasureService.Instance.CompletedForTest = null;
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
    public async Task A_deep_tree_is_combined_bottom_up_and_writes_nested_and_parent_rows()
    {
        var child = Path.Combine(_root, "child");
        var a = Path.Combine(child, "a");
        var deep = Path.Combine(a, "deep");
        var b = Path.Combine(child, "b");

        Directory.CreateDirectory(deep);
        Directory.CreateDirectory(b);
        await File.WriteAllBytesAsync(Path.Combine(child, "direct.bin"), new byte[50]);
        await File.WriteAllBytesAsync(Path.Combine(a, "direct.bin"), new byte[40]);
        await File.WriteAllBytesAsync(Path.Combine(deep, "file.bin"), new byte[300]);
        await File.WriteAllBytesAsync(Path.Combine(b, "file.bin"), new byte[700]);

        // Existing indexes with stamps that no longer match the folders, so their rows are walked.
        await FolderIndex.SetSizesAsync(child, Sizes(("a", 1, 123), ("b", 1, 456)));
        await FolderIndex.SetSizesAsync(a, Sizes(("deep", 2, 789)));

        // Fixed stamps keep the assertions independent of filesystem timestamp granularity.
        var clock = new DateTime(2024, 1, 1, 12, 0, 0, DateTimeKind.Utc);
        Directory.SetLastWriteTimeUtc(deep, clock.AddMinutes(3));
        Directory.SetLastWriteTimeUtc(b, clock.AddMinutes(2));
        Directory.SetLastWriteTimeUtc(a, clock.AddMinutes(1));
        Directory.SetLastWriteTimeUtc(child, clock);

        var aStamp = Stamped(a);
        var bStamp = Stamped(b);
        var deepStamp = Stamped(deep);
        var childStamp = Stamped(child);

        IndexFocus.Set(_root);
        FolderMeasureService.Instance.Request(_root, ["child"], counts: true);

        Assert.Equal(1090, await MeasuredAsync(_root, "child", 1090));

        var childRows = await WaitForAsync(async () =>
        {
            var rows = await FolderIndex.CachedSizesAsync(child);
            return rows.TryGetValue("a", out var rowA) && rowA.Size == 340
                   && rows.TryGetValue("b", out var rowB) && rowB.Size == 700
                ? rows
                : null;
        });

        Assert.Equal(aStamp, childRows["a"].Stamp);
        Assert.Equal(bStamp, childRows["b"].Stamp);
        Assert.True(childRows["a"].ComputedAt > 0);

        var aRows = await WaitForAsync(async () =>
        {
            var rows = await FolderIndex.CachedSizesAsync(a);
            return rows.TryGetValue("deep", out var row) && row.Size == 300 ? rows : null;
        });

        Assert.Equal(deepStamp, aRows["deep"].Stamp);

        // The current folder's own index receives the top-level child size, stamp and count.
        var rootRows = await WaitForAsync(async () =>
        {
            var rows = await FolderIndex.CachedSizesAsync(_root);
            return rows.TryGetValue("child", out var row) && row.Size == 1090 ? rows : null;
        });

        Assert.Equal(childStamp, rootRows["child"].Stamp);

        var rootCounts = await WaitForAsync(async () =>
        {
            var counts = await FolderIndex.CountsAsync(_root);
            return counts.TryGetValue("child", out var count) && count == 3 ? counts : null;
        });

        Assert.Equal(3, rootCounts["child"]);

        // Nested folders without an index never got one seeded into them.
        Assert.False(File.Exists(FolderIndex.PathFor(b)));
        Assert.False(File.Exists(FolderIndex.PathFor(deep)));
    }

    [Fact]
    public async Task Small_siblings_measure_while_huge_siblings_are_still_walking()
    {
        var names = new List<string>();
        var largeCount = 4;
        var largeChildren = 150;
        var smallCount = 8;

        for (var index = 0; index < largeCount; index++)
        {
            var large = Path.Combine(_root, $"large-{index:D2}");
            names.Add(Path.GetFileName(large));

            for (var child = 0; child < largeChildren; child++)
            {
                var folder = Path.Combine(large, $"child-{child:D3}");
                Directory.CreateDirectory(folder);
                await File.WriteAllBytesAsync(Path.Combine(folder, "a.bin"), new byte[3]);
            }
        }

        var smallNames = new List<string>();

        for (var index = 0; index < smallCount; index++)
        {
            var small = Path.Combine(_root, $"small-{index:D2}");
            smallNames.Add(Path.GetFileName(small));
            Directory.CreateDirectory(small);
            await File.WriteAllBytesAsync(Path.Combine(small, "a.bin"), new byte[17]);
        }

        names.AddRange(smallNames);

        IndexFocus.Set(_root);
        FolderMeasureService.Instance.Request(_root, names, counts: false);

        // The huge folders were queued first; the small ones must not wait behind all of them.
        var smallSizes = await WaitForAsync(() =>
        {
            var sizes = FolderMeasureService.Instance.Latest(_root).Sizes;
            return smallNames.All(name => sizes.TryGetValue(name, out var size) && size == 17) ? sizes : null;
        }, TimeSpan.FromSeconds(15));

        Assert.All(smallNames, name => Assert.Equal(17, smallSizes[name]));

        var all = await WaitForAsync(() =>
        {
            var sizes = FolderMeasureService.Instance.Latest(_root).Sizes;
            return names.All(name => sizes.ContainsKey(name)) ? sizes : null;
        }, TimeSpan.FromSeconds(60));

        Assert.All(names, name =>
            Assert.Equal(name.StartsWith("large", StringComparison.Ordinal) ? largeChildren * 3 : 17, all[name]));
    }

    [Fact]
    public async Task Refocus_and_vanished_children_do_not_stall_or_drop_parallel_work()
    {
        var first = Path.Combine(_root, "first");
        var second = Path.Combine(_root, "second");
        Directory.CreateDirectory(first);
        Directory.CreateDirectory(Path.Combine(second, "child"));
        await File.WriteAllBytesAsync(Path.Combine(second, "child", "a.bin"), new byte[55]);

        var names = new List<string>();

        for (var index = 0; index < 24; index++)
        {
            var name = $"child-{index:D2}";
            names.Add(name);
            var folder = Path.Combine(first, name);
            Directory.CreateDirectory(folder);
            await File.WriteAllBytesAsync(Path.Combine(folder, "a.bin"), new byte[11]);
        }

        IndexFocus.Set(first);
        FolderMeasureService.Instance.Request(first, ["gone", .. names], counts: false);

        IndexFocus.Set(second);
        FolderMeasureService.Instance.Promote(second);
        FolderMeasureService.Instance.Request(second, ["child"], counts: false);

        // The folder now on screen is promoted ahead of the old one and still finishes.
        Assert.Equal(55, await MeasuredAsync(second, "child", 55));

        var all = await WaitForAsync(() =>
        {
            var sizes = FolderMeasureService.Instance.Latest(first).Sizes;
            return names.All(name => sizes.TryGetValue(name, out var size) && size == 11) ? sizes : null;
        }, TimeSpan.FromSeconds(30));

        Assert.All(names, name => Assert.Equal(11, all[name]));
        Assert.DoesNotContain("gone", all.Keys);
    }

    [Fact]
    public async Task A_focus_switch_demotes_and_repromotes_every_pending_walker_job()
    {
        var first = Path.Combine(_root, "first");
        var second = Path.Combine(_root, "second");
        Directory.CreateDirectory(second);

        var names = new List<string>();

        for (var index = 0; index < 180; index++)
        {
            var name = $"child-{index:D3}";
            names.Add(name);

            for (var nested = 0; nested < 3; nested++)
            {
                var folder = Path.Combine(first, name, $"deep-{nested}");
                Directory.CreateDirectory(folder);
                await File.WriteAllBytesAsync(Path.Combine(folder, "a.bin"), new byte[1]);
            }
        }

        var release = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
        var prefix = first + Path.DirectorySeparatorChar;

        // Hold the old folder's walker jobs so the queue order under test cannot race the workers
        // finishing them on a fast filesystem (Linux ran through the whole tree in a few ms).
        FolderMeasureService.Instance.HoldNodeForTest = path =>
            path.StartsWith(prefix, StringComparison.OrdinalIgnoreCase) ? release.Task : Task.CompletedTask;

        try
        {
            IndexFocus.Set(first);
            FolderMeasureService.Instance.Request(first, names, counts: false);

            // Let the walker receive a batch of the first folder's jobs before the user switches away.
            var before = await WaitForPendingAsync(first, 20);

            var beforePaths = before.All
                .Where(job => job.Folder == first)
                .Select(job => job.Path)
                .ToHashSet(StringComparer.OrdinalIgnoreCase);

            Assert.Equal(beforePaths.Count, before.All.Count(job => job.Folder == first));

            // The window now shows the second folder. Its jobs must be the only ones in the fast lanes,
            // while the first folder's jobs keep draining from the lazy lanes without being lost.
            IndexFocus.Set(second);
            FolderMeasureService.Instance.Promote(second);

            var demoted = FolderMeasureService.Instance.PendingJobs();
            var demotedFast = demoted.FocusedRoots.Concat(demoted.FocusedDescendants).ToList();
            var demotedLazy = demoted.LazyRoots.Concat(demoted.LazyDescendants).ToList();

            Assert.DoesNotContain(demotedFast, job => job.Folder == first);
            Assert.Contains(demotedLazy, job => job.Folder == first);
            Assert.All(demotedLazy, job => Assert.Equal(first, job.Folder));
            Assert.Equal(demoted.All.Count(), demoted.All.Select(job => job.Path).Distinct(StringComparer.OrdinalIgnoreCase).Count());

            // Returning to the first folder promotes the same pending jobs back ahead of the backlog.
            IndexFocus.Set(first);
            FolderMeasureService.Instance.Promote(first);

            var repromoted = FolderMeasureService.Instance.PendingJobs();
            var repromotedFast = repromoted.FocusedRoots.Concat(repromoted.FocusedDescendants).ToList();
            var repromotedLazy = repromoted.LazyRoots.Concat(repromoted.LazyDescendants).ToList();

            Assert.Contains(repromotedFast, job => job.Folder == first);
            Assert.DoesNotContain(repromotedLazy, job => job.Folder == first);

            release.TrySetResult(true);

            var all = await WaitForAsync(() =>
            {
                var sizes = FolderMeasureService.Instance.Latest(first).Sizes;
                return names.All(name => sizes.TryGetValue(name, out var size) && size == 3) ? sizes : null;
            }, TimeSpan.FromSeconds(60));

            Assert.All(names, name => Assert.Equal(3, all[name]));
        }
        finally
        {
            release.TrySetResult(true);
            FolderMeasureService.Instance.HoldNodeForTest = null;
        }
    }

    [Fact]
    public async Task The_new_folder_is_measured_while_the_old_folder_still_has_work()
    {
        var first = Path.Combine(_root, "first");
        var second = Path.Combine(_root, "second");
        var secondChild = Path.Combine(second, "child");
        Directory.CreateDirectory(secondChild);
        await File.WriteAllBytesAsync(Path.Combine(secondChild, "a.bin"), new byte[33]);

        var names = new List<string>();

        for (var index = 0; index < 180; index++)
        {
            var name = $"child-{index:D3}";
            names.Add(name);

            for (var nested = 0; nested < 3; nested++)
            {
                var folder = Path.Combine(first, name, $"deep-{nested}");
                Directory.CreateDirectory(folder);
                await File.WriteAllBytesAsync(Path.Combine(folder, "a.bin"), new byte[1]);
            }
        }

        var completed = new List<string>();
        var gate = new object();
        var release = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
        var prefix = first + Path.DirectorySeparatorChar;
        var blockers = Math.Clamp(Environment.ProcessorCount, 4, 8) - 1;
        var held = names.Take(blockers).Select(name => Path.Combine(first, name)).ToHashSet(StringComparer.OrdinalIgnoreCase);

        FolderMeasureService.Instance.CompletedForTest = path =>
        {
            lock (gate)
                completed.Add(path);
        };

        // Hold all but one walker on the old folder's roots: one worker stays free for the new folder
        // and the held children stay unfinished until the test releases them.
        FolderMeasureService.Instance.HoldNodeForTest = path =>
            held.Contains(path) ? release.Task : Task.CompletedTask;

        try
        {
            IndexFocus.Set(first);
            FolderMeasureService.Instance.Request(first, names, counts: false);

            await WaitForPendingAsync(first, 20);

            // A small folder comes on screen while the previous one still has queued walker jobs.
            IndexFocus.Set(second);
            FolderMeasureService.Instance.Promote(second);
            FolderMeasureService.Instance.Request(second, ["child"], counts: false);

            var order = await WaitForAsync(() =>
            {
                lock (gate)
                    return completed.Contains(secondChild) ? completed.ToList() : null;
            }, TimeSpan.FromSeconds(20));

            // The new folder's child completed before the old folder's walked children drained.
            Assert.True(order.Count(path => path.StartsWith(prefix,
                StringComparison.OrdinalIgnoreCase)) < names.Count);

            Assert.Equal(33, await MeasuredAsync(second, "child", 33));

            release.TrySetResult(true);

            var all = await WaitForAsync(() =>
            {
                var sizes = FolderMeasureService.Instance.Latest(first).Sizes;
                return names.All(name => sizes.TryGetValue(name, out var size) && size == 3) ? sizes : null;
            }, TimeSpan.FromSeconds(60));

            Assert.All(names, name => Assert.Equal(3, all[name]));
        }
        finally
        {
            release.TrySetResult(true);
            FolderMeasureService.Instance.CompletedForTest = null;
            FolderMeasureService.Instance.HoldNodeForTest = null;
        }
    }

    [Fact]
    public async Task Deep_work_for_another_folder_still_completes_on_the_lazy_lane()
    {
        var shown = Path.Combine(_root, "shown");
        var left = Path.Combine(_root, "left");
        var deep = Path.Combine(left, "child", "grand", "deeper");
        Directory.CreateDirectory(shown);
        Directory.CreateDirectory(deep);
        await File.WriteAllBytesAsync(Path.Combine(deep, "a.bin"), new byte[222]);

        IndexFocus.Set(shown);
        FolderMeasureService.Instance.Request(left, ["child"], counts: false);

        Assert.Equal(222, await MeasuredAsync(left, "child", 222));
    }

    private static async Task<long> MeasuredAsync(string parent, string child, long expected)
    {
        var size = long.MinValue;

        for (var attempt = 0; attempt < 600; attempt++)
        {
            size = FolderMeasureService.Instance.Latest(parent).Sizes.GetValueOrDefault(child, long.MinValue);

            if (size == expected)
                return size;

            await Task.Delay(50);
        }

        return size;
    }

    private static async Task<T> WaitForAsync<T>(Func<Task<T?>> probe) where T : class
    {
        for (var attempt = 0; attempt < 400; attempt++)
        {
            if (await probe() is { } value)
                return value;

            await Task.Delay(50);
        }

        return await probe() ?? throw new TimeoutException("The expected measurements never arrived.");
    }

    /// <summary>Catches the short moment a batch of walker jobs is pending before the workers drain it.</summary>
    private static async Task<JobQueueSnapshot> WaitForPendingAsync(string folder, int minimum)
    {
        var until = Environment.TickCount64 + 20_000;

        while (Environment.TickCount64 < until)
        {
            var snapshot = FolderMeasureService.Instance.PendingJobs();

            if (snapshot.All.Count(job => job.Folder == folder) >= minimum)
                return snapshot;

            await Task.Yield();
        }

        throw new TimeoutException("The pending walker jobs never reached the expected count.");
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

    private static long Stamped(string path) =>
        new DateTimeOffset(Directory.GetLastWriteTimeUtc(path)).ToUnixTimeMilliseconds();

    private static Dictionary<string, MeasuredValue> Sizes(params (string Name, long Bytes, long Stamp)[] values) =>
        values.ToDictionary(value => value.Name,
            value => new MeasuredValue(value.Bytes, value.Stamp), StringComparer.OrdinalIgnoreCase);
}
