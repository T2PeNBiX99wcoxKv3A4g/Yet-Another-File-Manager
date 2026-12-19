using System.Text.Json;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Emptying the bin now unlinks each tree with the native walk, which spreads the work over
///     every core. The handling Explorer adds around a plain delete has to survive that: a read-only
///     file still goes, and a link is removed without walking into what it points at.
/// </summary>
public sealed class RecycleBinTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-recycle-tests", Guid.NewGuid().ToString("N"));

    public RecycleBinTests() => Directory.CreateDirectory(_root);

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    /// <summary>Puts the folder in the bin and answers its entry, so a check can delete it.</summary>
    private static RecycleEntry? Recycle(string path)
    {
        Assert.True(RecycleBin.Send(path), "the tree has to reach the bin");

        return RecycleBin.List().FirstOrDefault(entry =>
            string.Equals(entry.OriginalPath, path, StringComparison.OrdinalIgnoreCase));
    }

    [Fact]
    public void Restore_reports_the_folder_it_landed_in()
    {
        var path = CreateFile("restored-report.txt");
        var entry = Recycle(path);

        Assert.NotNull(entry);
        Assert.True(RecycleBin.RestoreTo(entry.Id, out var target));
        Assert.NotNull(target);
        Assert.Equal(Path.GetFullPath(path), Path.GetFullPath(target));
        Assert.True(File.Exists(target));
    }

    [Fact]
    public void A_read_only_file_does_not_stop_the_delete()
    {
        var path = Path.Combine(_root, "read-only");
        Directory.CreateDirectory(path);

        var locked = Path.Combine(path, "read-only.txt");
        File.WriteAllText(locked, "content");
        File.SetAttributes(locked, FileAttributes.ReadOnly);

        for (var index = 0; index < 50; index++)
            File.WriteAllText(Path.Combine(path, $"file{index}.txt"), "content");

        var entry = Recycle(path);

        Assert.NotNull(entry);
        Assert.True(RecycleBin.Delete(entry.Id));

        Assert.False(Directory.Exists(entry.ContentPath));
        Assert.False(File.Exists(entry.Id));
    }

    [Fact]
    public void A_link_inside_the_tree_does_not_take_its_target()
    {
        var target = Path.Combine(_root, "target");
        Directory.CreateDirectory(target);
        File.WriteAllText(Path.Combine(target, "keep.txt"), "keep");

        var path = Path.Combine(_root, "with-link");
        Directory.CreateDirectory(path);
        File.WriteAllText(Path.Combine(path, "file.txt"), "content");

        try
        {
            Directory.CreateSymbolicLink(Path.Combine(path, "link"), target);
        }
        catch (Exception)
        {
            // Creating a link needs a privilege or developer mode; without one there is nothing to check.
            return;
        }

        var entry = Recycle(path);

        Assert.NotNull(entry);
        Assert.True(RecycleBin.Delete(entry.Id));

        Assert.False(Directory.Exists(entry.ContentPath));
        Assert.True(File.Exists(Path.Combine(target, "keep.txt")));
    }

    private string CreateFile(string name)
    {
        var path = Path.Combine(_root, name);
        File.WriteAllText(path, "content");
        return path;
    }

    private static string? IdOf(RecycleEntry? entry) => entry?.Id;

    private static void Cleanup(params string?[] ids)
    {
        foreach (var id in ids)
            if (!string.IsNullOrEmpty(id))
                Try.Run(() => RecycleBin.Delete(id));
    }

    [Fact]
    public void Metadata_only_orphans_are_deleted_even_without_content()
    {
        var fileEntry = Recycle(CreateFile("meta-only.txt"));
        var folderPath = Path.Combine(_root, "meta-only-folder");
        Directory.CreateDirectory(folderPath);
        File.WriteAllText(Path.Combine(folderPath, "inside.txt"), "content");
        var folderEntry = Recycle(folderPath);

        Assert.NotNull(fileEntry);
        Assert.NotNull(folderEntry);

        try
        {
            File.Delete(fileEntry.ContentPath);
            Directory.Delete(folderEntry.ContentPath, true);

            var orphans = RecycleBin.List(true);
            var fileOrphan = orphans.FirstOrDefault(entry => entry.Id == fileEntry.Id);
            var folderOrphan = orphans.FirstOrDefault(entry => entry.Id == folderEntry.Id);

            Assert.NotNull(fileOrphan);
            Assert.NotNull(folderOrphan);
            Assert.True(fileOrphan.IsOrphan);
            Assert.False(fileOrphan.HasContent);
            Assert.True(folderOrphan.IsOrphan);
            Assert.False(folderOrphan.HasContent);

            Assert.True(RecycleBin.Delete(fileOrphan.Id));
            Assert.True(RecycleBin.Delete(folderOrphan.Id));
            Assert.False(File.Exists(fileOrphan.Id));
            Assert.False(File.Exists(folderOrphan.Id));

            var after = RecycleBin.List(true);
            Assert.DoesNotContain(after, entry => entry.Id == fileOrphan.Id);
            Assert.DoesNotContain(after, entry => entry.Id == folderOrphan.Id);
        }
        finally
        {
            Cleanup(IdOf(fileEntry), IdOf(folderEntry));
        }
    }

    [Fact]
    public void Content_only_orphans_are_deleted()
    {
        var fileEntry = Recycle(CreateFile("content-only.txt"));
        var folderPath = Path.Combine(_root, "content-only-folder");
        Directory.CreateDirectory(folderPath);
        File.WriteAllText(Path.Combine(folderPath, "inside.txt"), "content");
        var folderEntry = Recycle(folderPath);

        Assert.NotNull(fileEntry);
        Assert.NotNull(folderEntry);

        try
        {
            // Removing the record leaves the stored $R / files entry as a content-only leftover.
            File.Delete(fileEntry.Id);
            File.Delete(folderEntry.Id);

            var orphans = RecycleBin.List(true);
            var fileOrphan = orphans.FirstOrDefault(entry => entry.ContentPath == fileEntry.ContentPath);
            var folderOrphan = orphans.FirstOrDefault(entry => entry.ContentPath == folderEntry.ContentPath);

            Assert.NotNull(fileOrphan);
            Assert.NotNull(folderOrphan);
            Assert.True(fileOrphan.IsOrphan);
            Assert.True(fileOrphan.HasContent);
            Assert.True(folderOrphan.IsOrphan);
            Assert.True(folderOrphan.HasContent);
            Assert.Equal(fileEntry.ContentPath, fileOrphan.Id);
            Assert.Equal(folderEntry.ContentPath, folderOrphan.Id);

            Assert.True(RecycleBin.Delete(fileOrphan.Id));
            Assert.True(RecycleBin.Delete(folderOrphan.Id));
            Assert.False(File.Exists(fileEntry.ContentPath));
            Assert.False(Directory.Exists(folderEntry.ContentPath));
            Assert.DoesNotContain(RecycleBin.List(true), entry => entry.Id == fileOrphan.Id);
            Assert.DoesNotContain(RecycleBin.List(true), entry => entry.Id == folderOrphan.Id);
        }
        finally
        {
            Cleanup(fileEntry.ContentPath, folderEntry.ContentPath);
        }
    }

    [Fact]
    public void A_corrupt_record_is_listed_and_purged_as_an_orphan()
    {
        var entry = Recycle(CreateFile("corrupt-record.txt"));
        Assert.NotNull(entry);

        try
        {
            File.WriteAllText(entry.Id, "not a recycle bin record");

            var orphan = RecycleBin.List(true).FirstOrDefault(item => item.Id == entry.Id);
            Assert.NotNull(orphan);
            Assert.True(orphan.IsOrphan);
            Assert.True(orphan.HasContent);

            Assert.Equal(1, RecycleBin.PurgeOrphanMetadata([orphan]));
            Assert.False(File.Exists(entry.ContentPath));
            Assert.False(File.Exists(entry.Id));
            Assert.DoesNotContain(RecycleBin.List(true), item => item.Id == entry.Id);
        }
        finally
        {
            Cleanup(IdOf(entry));
        }
    }

    [Fact]
    public async Task Normal_empty_skips_orphans_when_off_and_removes_them_when_on()
    {
        var normal = Recycle(CreateFile("empty-normal.txt"));
        var metadata = Recycle(CreateFile("empty-metadata.txt"));
        var content = Recycle(CreateFile("empty-content.txt"));

        Assert.NotNull(normal);
        Assert.NotNull(metadata);
        Assert.NotNull(content);

        try
        {
            File.Delete(metadata.ContentPath);
            File.Delete(content.Id);

            var contentId = content.ContentPath;

            var visibleNormal = RecycleBin.EmptyTargets(false).Select(entry => entry.Id)
                .ToHashSet(StringComparer.Ordinal);
            Assert.Contains(normal.Id, visibleNormal);
            Assert.DoesNotContain(metadata.Id, visibleNormal);
            Assert.DoesNotContain(contentId, visibleNormal);

            var visibleOrphans = RecycleBin.EmptyTargets(true).Select(entry => entry.Id)
                .ToHashSet(StringComparer.Ordinal);
            Assert.Contains(normal.Id, visibleOrphans);
            Assert.Contains(metadata.Id, visibleOrphans);
            Assert.Contains(contentId, visibleOrphans);

            // The normal empty without orphans removes only what List(false) exposes.
            var tracked = new[] { normal.Id, metadata.Id, contentId };
            await RecycleBin.EmptyAsync(RecycleBin.List(false)
                .Where(entry => tracked.Contains(entry.Id)).ToList(), null);

            Assert.False(File.Exists(normal.Id));
            Assert.False(File.Exists(normal.ContentPath));
            Assert.True(File.Exists(metadata.Id));
            Assert.True(File.Exists(contentId));

            // Showing orphans exposes both leftovers, and emptying then removes them too.
            await RecycleBin.EmptyAsync(RecycleBin.List(true)
                .Where(entry => tracked.Contains(entry.Id)).ToList(), null);

            Assert.False(File.Exists(metadata.Id));
            Assert.False(File.Exists(contentId));
            var remaining = RecycleBin.List(true).Select(entry => entry.Id).ToHashSet(StringComparer.Ordinal);
            Assert.DoesNotContain(metadata.Id, remaining);
            Assert.DoesNotContain(contentId, remaining);
        }
        finally
        {
            Cleanup(IdOf(normal), IdOf(metadata), content.ContentPath);
        }
    }

    [Fact]
    public void Admin_purge_removes_every_orphan_and_keeps_normal_entries()
    {
        var normal = Recycle(CreateFile("purge-normal.txt"));
        var metadata = Recycle(CreateFile("purge-metadata.txt"));
        var content = Recycle(CreateFile("purge-content.txt"));
        var corrupt = Recycle(CreateFile("purge-corrupt.txt"));

        Assert.NotNull(normal);
        Assert.NotNull(metadata);
        Assert.NotNull(content);
        Assert.NotNull(corrupt);

        try
        {
            File.Delete(metadata.ContentPath);
            File.Delete(content.Id);
            File.WriteAllText(corrupt.Id, "corrupt");

            var contentId = content.ContentPath;
            var tracked = new HashSet<string>(StringComparer.Ordinal)
            {
                normal.Id, metadata.Id, contentId, corrupt.Id
            };

            var listed = RecycleBin.List(true).Where(entry => tracked.Contains(entry.Id)).ToList();

            var normalView = RecycleBin.List(RecycleListing.AllAccounts)
                .Where(entry => tracked.Contains(entry.Id)).ToList();
            Assert.Contains(normalView, entry => entry.Id == normal.Id);
            Assert.DoesNotContain(normalView, entry => entry.IsOrphan);
            Assert.All(normalView, entry => Assert.False(string.IsNullOrWhiteSpace(entry.OwnerName)));

            var orphanView = RecycleBin.List(RecycleListing.Orphans)
                .Where(entry => tracked.Contains(entry.Id)).ToList();
            Assert.DoesNotContain(orphanView, entry => entry.Id == normal.Id);
            Assert.Equal(3, orphanView.Count);
            Assert.All(orphanView, entry => Assert.True(entry.IsOrphan));

            var removed = RecycleBin.PurgeOrphanMetadata(listed);

            Assert.Equal(3, removed);
            Assert.True(File.Exists(normal.Id));
            Assert.True(File.Exists(normal.ContentPath));
            Assert.False(File.Exists(metadata.Id));
            Assert.False(File.Exists(contentId));
            Assert.False(File.Exists(corrupt.ContentPath));
            Assert.False(File.Exists(corrupt.Id));

            var remaining = RecycleBin.List(true).Select(entry => entry.Id).ToHashSet(StringComparer.Ordinal);
            Assert.DoesNotContain(metadata.Id, remaining);
            Assert.DoesNotContain(contentId, remaining);
            Assert.DoesNotContain(corrupt.Id, remaining);
            Assert.Contains(normal.Id, remaining);
        }
        finally
        {
            Cleanup(IdOf(normal), IdOf(metadata), content.ContentPath, IdOf(corrupt));
        }
    }

    [Fact]
    public void A_read_only_hidden_system_record_is_still_removed()
    {
        var entry = Recycle(CreateFile("read-only-record.txt"));
        Assert.NotNull(entry);

        try
        {
            File.Delete(entry.ContentPath);

            if (OperatingSystem.IsWindows())
                File.SetAttributes(entry.Id,
                    FileAttributes.ReadOnly | FileAttributes.Hidden | FileAttributes.System);

            var orphan = RecycleBin.List(true).FirstOrDefault(item => item.Id == entry.Id);
            Assert.NotNull(orphan);
            Assert.True(orphan.IsOrphan);

            Assert.True(RecycleBin.Delete(orphan.Id));
            Assert.False(File.Exists(orphan.Id));
            Assert.DoesNotContain(RecycleBin.List(true), item => item.Id == orphan.Id);
        }
        finally
        {
            Cleanup(IdOf(entry));
        }
    }

    [Fact]
    public void Other_profiles_restore_into_the_current_user_profile()
    {
        if (!OperatingSystem.IsWindows())
            return;

        var home = @"C:\Users\Current";
        Assert.Equal(@"C:\Users\Current\Desktop\report.txt",
            RecycleBin.OtherProfileRestoreTarget(@"C:\Users\Old\Desktop\report.txt", home));
        Assert.Equal(@"C:\Users\Current\Documents\notes",
            RecycleBin.OtherProfileRestoreTarget(@"D:\Users\Old\Documents\notes", home));
        Assert.Equal(@"D:\steam\steamapps\plugins",
            RecycleBin.OtherProfileRestoreTarget(@"D:\steam\steamapps\plugins", home));
        Assert.Equal(@"F:\vpk tools\materials\vgui\common",
            RecycleBin.OtherProfileRestoreTarget(@"F:\vpk tools\materials\vgui\common", home));
        Assert.Equal(@"E:\XBGHOST",
            RecycleBin.OtherProfileRestoreTarget(@"E:\XBGHOST", home));
        Assert.Equal(@"C:\Users\Public\Documents\shared.txt",
            RecycleBin.OtherProfileRestoreTarget(@"C:\Users\Public\Documents\shared.txt", home));
        Assert.Equal(@"C:\Users\Current\Downloads\cmd.exe",
            RecycleBin.OtherProfileRestoreTarget(@"C:\Users\Old\..\..\Windows\System32\cmd.exe", home));
    }

    [Fact]
    public void Other_profiles_normal_entries_are_hidden_from_the_orphan_view()
    {
        var own = new RecycleEntry("own", "own.txt", "C:\\own.txt", 1, 4, false, false, null, true, "own-r", true);
        var ownOrphan = new RecycleEntry("own-orphan", "own-left.txt", "C:\\own-left.txt", 1, 3, false, true,
            null, true, "own-r2", false);
        var otherOrphan = new RecycleEntry("other-orphan", "left.txt", "C:\\left.txt", 1, 2, false, true,
            "S-1-5-21-other", false, "other-r", false);
        var otherNormal = new RecycleEntry("other-normal", "keep.txt", "C:\\keep.txt", 1, 1, false, false,
            "S-1-5-21-other", false, "other-normal-r", true);

        var visible = RecycleBin.VisibleEntries([own, ownOrphan, otherOrphan, otherNormal]);

        Assert.Equal(["own", "own-orphan", "other-orphan"], visible.Select(entry => entry.Id));
        Assert.Equal(["own-orphan", "other-orphan"],
            RecycleBin.OrphanEntries([ownOrphan, otherOrphan,
                new RecycleEntry("own-normal", "n.txt", "C:\\n.txt", 1, 0, false, false, null, true, "n-r", true)])
                .Select(entry => entry.Id));
    }

    [Fact]
    public async Task Delete_many_removes_only_the_listed_entries()
    {
        var keep = Recycle(CreateFile("delete-many-keep.txt"));
        var remove = Recycle(CreateFile("delete-many-remove.txt"));

        Assert.NotNull(keep);
        Assert.NotNull(remove);

        try
        {
            var removed = await RecycleBin.DeleteManyAsync([remove.Id]);

            Assert.Equal(1, removed);
            var remaining = RecycleBin.List().Select(entry => entry.Id).ToHashSet(StringComparer.Ordinal);
            Assert.DoesNotContain(remove.Id, remaining);
            Assert.Contains(keep.Id, remaining);
        }
        finally
        {
            Cleanup(IdOf(keep), IdOf(remove));
        }
    }

    [Fact]
    public void Combined_empty_only_adds_other_profiles_orphans_when_requested()
    {
        var own = new RecycleEntry("own", "own.txt", "C:\\own.txt", 1, 0, false, true, null, true, "own-r", false);
        var otherOrphan = new RecycleEntry("other-orphan", "left.txt", "C:\\left.txt", 1, 0, false, true,
            "S-1-5-21-other", false, "other-r", false);
        var otherNormal = new RecycleEntry("other-normal", "keep.txt", "C:\\keep.txt", 1, 0, false, false,
            "S-1-5-21-other", false, "other-normal-r", true);
        var admin = new[] { own, otherOrphan, otherNormal };

        Assert.Empty(RecycleBin.AdminOrphanTargets(admin, false));
        Assert.Empty(RecycleBin.AdminOrphanTargets([own], true));

        var included = RecycleBin.AdminOrphanTargets(admin, true);
        Assert.Single(included);
        Assert.Equal(otherOrphan.Id, included[0].Id);

        var combined = RecycleBin.CombinedEmptyTargets([own], included);
        Assert.Equal(2, combined.Count);
        Assert.Contains(combined, entry => entry.Id == own.Id);
        Assert.Contains(combined, entry => entry.Id == otherOrphan.Id);
        Assert.DoesNotContain(combined, entry => entry.Id == otherNormal.Id);
    }

    [Fact]
    public void Elevated_report_serializes_the_read_only_listing()
    {
        var entries = RecycleBin.List(RecycleListing.Orphans);
        var json = Program.RecycleReportJson(entries);
        var restored = JsonSerializer.Deserialize(json, AppJsonContext.Default.ListRecycleEntry);

        Assert.NotNull(restored);
        Assert.Equal(entries.Count, restored.Count);
    }

    [Fact]
    public async Task Empty_reports_entry_and_file_progress()
    {
        var path = Path.Combine(_root, "progress-tree");
        Directory.CreateDirectory(path);

        for (var index = 0; index < 20; index++)
            File.WriteAllText(Path.Combine(path, $"file{index}.txt"), "content");

        var entry = Recycle(path);
        Assert.NotNull(entry);

        try
        {
            var progress = new List<(int Done, int Total)>();
            var details = new List<RecycleProgress>();
            var failed = await RecycleBin.EmptyAsync([entry],
                (done, total) => progress.Add((done, total)),
                detail: details.Add);

            Assert.Equal(0, failed);
            Assert.Contains((1, 1), progress);
            Assert.NotEmpty(details);
            Assert.Equal(entry.Id, details[0].Id);
            Assert.Equal(0, details[0].Done);
            Assert.Equal(1, details[0].Total);
            Assert.Equal(1, details[^1].Done);
            Assert.Contains(details, item => item.FilesTotal == 20 && item.FilesDone == 20);
            Assert.False(Directory.Exists(entry.ContentPath));
        }
        finally
        {
            Cleanup(IdOf(entry));
        }
    }
}
