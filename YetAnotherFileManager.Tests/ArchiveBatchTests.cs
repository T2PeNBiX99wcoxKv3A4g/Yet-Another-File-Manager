using System.Text;
using Xunit;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Batch archive creation writes members through one call per chunk while keeping their order,
///     folders and file metadata.
/// </summary>
public sealed class ArchiveBatchTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-archive-batch-tests", Guid.NewGuid().ToString("N"));

    public ArchiveBatchTests() => Directory.CreateDirectory(_root);

    public void Dispose()
    {
        if (Directory.Exists(_root))
            Directory.Delete(_root, true);
    }

    [Fact]
    public void Batch_create_keeps_order_folders_sizes_and_times()
    {
        const string content = "batch content";
        var source = Path.Combine(_root, "source.txt");
        File.WriteAllText(source, content);

        var modified = new DateTime(2024, 5, 6, 7, 8, 10, DateTimeKind.Utc);
        File.SetLastWriteTimeUtc(source, modified);
        var timestamp = new DateTimeOffset(modified).ToUnixTimeMilliseconds();

        var archive = Path.Combine(_root, "batch.zip");
        ArchiveEngine.Create(archive, ArchiveFormat.Zip, new CreateOptions("store", 5, "none", null),
        [
            ArchiveMember.Folder("empty"),
            ArchiveMember.File("first.txt", source),
            ArchiveMember.File("second.txt", source)
        ]);

        var entries = ArchiveEngine.List(archive).Entries;

        Assert.Equal(3, entries.Count);
        Assert.True(entries[0].IsDirectory);
        Assert.Equal("empty", entries[0].Name.TrimEnd('/'));
        Assert.Equal("first.txt", entries[1].Name);
        Assert.Equal(Encoding.UTF8.GetByteCount(content), entries[1].Size);
        Assert.Equal(timestamp, entries[1].Modified);
        Assert.Equal("second.txt", entries[2].Name);
        Assert.Equal(Encoding.UTF8.GetByteCount(content), entries[2].Size);
        Assert.Equal(timestamp, entries[2].Modified);
    }

    [Fact]
    public void Batch_create_reports_each_file_and_skips_folders()
    {
        var source = Path.Combine(_root, "source.txt");
        File.WriteAllText(source, "x");
        var updates = new List<(int Done, int Total)>();

        var archive = Path.Combine(_root, "progress.zip");
        ArchiveEngine.Create(archive, ArchiveFormat.Zip, new CreateOptions("store", 5, "none", null),
        [
            ArchiveMember.Folder("a"),
            ArchiveMember.File("one.txt", source),
            ArchiveMember.Folder("b"),
            ArchiveMember.File("two.txt", source),
            ArchiveMember.Folder("c"),
            ArchiveMember.File("three.txt", source)
        ], (done, total) => updates.Add((done, total)));

        Assert.Equal([(1, 3), (2, 3), (3, 3)], updates);
    }

    [Fact]
    public void Batch_create_spans_a_chunk_boundary_in_member_order_and_progress()
    {
        var source = Path.Combine(_root, "source.txt");
        File.WriteAllText(source, "x");

        const int files = 1024;
        var members = new List<ArchiveMember>(files + 2);
        var updates = new List<(int Done, int Total)>();

        for (var index = 0; index < files; index++)
            members.Add(ArchiveMember.File($"f{index:0000}.txt", source));

        members.Add(ArchiveMember.Folder("empty"));
        members.Add(ArchiveMember.File("last.txt", source));

        var archive = Path.Combine(_root, "chunked.zip");
        ArchiveEngine.Create(archive, ArchiveFormat.Zip, new CreateOptions("store", 5, "none", null), members,
            (done, total) => updates.Add((done, total)));

        var entries = ArchiveEngine.List(archive).Entries;
        var names = entries.Select(entry => entry.Name.TrimEnd('/')).ToArray();

        Assert.Equal(members.Select(member => member.Name), names);
        Assert.True(entries[files].IsDirectory);
        Assert.Equal(Enumerable.Range(1, files + 1).Select(done => (done, files + 1)), updates);
    }

    [Fact]
    public void Cancelling_after_the_first_file_stops_the_batch()
    {
        var source = Path.Combine(_root, "source.txt");
        File.WriteAllText(source, "x");
        var members = Enumerable.Range(0, 5)
            .Select(index => ArchiveMember.File($"file{index}.txt", source))
            .ToList();
        var updates = new List<int>();
        using var cancellation = new CancellationTokenSource();

        var archive = Path.Combine(_root, "cancelled.zip");
        var fault = Assert.Throws<OperationCanceledException>(() => ArchiveEngine.Create(archive,
            ArchiveFormat.Zip, new CreateOptions("store", 5, "none", null), members,
            (done, _) =>
            {
                updates.Add(done);
                cancellation.Cancel();
            }, cancellation.Token));

        Assert.Equal(cancellation.Token, fault.CancellationToken);
        Assert.Single(updates);

        // The writer was closed on the way out, so the partial file the caller abandons can go.
        File.Delete(archive);
        Assert.False(File.Exists(archive));
    }

    [Fact]
    public void The_arena_splits_at_256_kib_and_keeps_global_progress()
    {
        var source = Path.Combine(_root, "source.txt");
        File.WriteAllText(source, "x");

        const int count = 300;
        var members = Enumerable.Range(0, count)
            .Select(index => ArchiveMember.File($"{index:0000}{new string('n', 996)}", source))
            .ToList();
        var updates = new List<(int Done, int Total)>();

        var archive = Path.Combine(_root, "arena-split.zip");
        ArchiveEngine.Create(archive, ArchiveFormat.Zip, new CreateOptions("store", 5, "none", null), members,
            (done, total) => updates.Add((done, total)));

        var entries = ArchiveEngine.List(archive).Entries;

        Assert.Equal(count, entries.Count);
        Assert.Equal(members.Select(member => member.Name), entries.Select(entry => entry.Name));
        Assert.Equal(Enumerable.Range(1, count).Select(done => (done, count)), updates);
    }

    [Fact]
    public void A_single_entry_larger_than_the_arena_gets_its_own_chunk()
    {
        var source = Path.Combine(_root, "source.txt");
        File.WriteAllText(source, "x");
        var hugeName = "huge" + new string('d', 300_000);
        var updates = new List<(int Done, int Total)>();

        var archive = Path.Combine(_root, "oversized.7z");
        ArchiveEngine.Create(archive, ArchiveFormat.SevenZip, new CreateOptions("store", 5, "none", null),
        [
            ArchiveMember.Folder(hugeName),
            ArchiveMember.File("small.txt", source)
        ], (done, total) => updates.Add((done, total)));

        var entries = ArchiveEngine.List(archive).Entries;

        Assert.Equal(2, entries.Count);
        Assert.True(entries[0].IsDirectory);
        Assert.Equal(hugeName, entries[0].Name.TrimEnd('/'));
        Assert.Equal("small.txt", entries[1].Name);
        Assert.Equal([(1, 1)], updates);
    }

    [Fact]
    public void Multi_byte_member_names_survive_batch_creation()
    {
        var source = Path.Combine(_root, "source.txt");
        File.WriteAllText(source, "x");

        var names = new[] { "caf\u00e9.txt", "\u65e5\u672c\u8a9e.txt", "emoji-\U0001f4c4.txt" };
        var archive = Path.Combine(_root, "utf8.zip");
        ArchiveEngine.Create(archive, ArchiveFormat.Zip, new CreateOptions("store", 5, "none", null),
            names.Select(name => ArchiveMember.File(name, source)).ToList());

        var entries = ArchiveEngine.List(archive).Entries;

        Assert.Equal(names, entries.Select(entry => entry.Name));
    }

    [Fact]
    public void A_throwing_progress_callback_rethrows_the_original_exception()
    {
        var source = Path.Combine(_root, "source.txt");
        File.WriteAllText(source, "x");
        var members = new[]
        {
            ArchiveMember.File("one.txt", source),
            ArchiveMember.File("two.txt", source)
        };
        var expected = new InvalidOperationException("progress failed");
        var archive = Path.Combine(_root, "throwing.zip");

        var fault = Assert.Throws<InvalidOperationException>(() => ArchiveEngine.Create(archive,
            ArchiveFormat.Zip, new CreateOptions("store", 5, "none", null), members,
            (_, _) => throw expected));

        Assert.Same(expected, fault);
    }

    [Fact]
    public void A_throwing_extraction_progress_callback_rethrows_the_original_exception()
    {
        var source = Path.Combine(_root, "source.txt");
        File.WriteAllText(source, "extract me");
        var archive = Path.Combine(_root, "extract-throwing.zip");
        ArchiveEngine.Create(archive, ArchiveFormat.Zip, new CreateOptions("store", 5, "none", null),
            [ArchiveMember.File("source.txt", source)]);
        var expected = new InvalidOperationException("extract progress failed");

        var fault = Assert.Throws<InvalidOperationException>(() => ArchiveEngine.Extract(archive, null,
            Path.Combine(_root, "extract-out"), progress: _ => throw expected));

        Assert.Same(expected, fault);
    }

    [Fact]
    public void Empty_add_batch_with_a_cancelled_token_throws()
    {
        using var cancellation = new CancellationTokenSource();
        cancellation.Cancel();
        using var archive = new ArchiveHandle(0);

        var fault = Assert.Throws<OperationCanceledException>(() =>
            ArchiveNative.AddBatch(archive, [], token: cancellation.Token));

        Assert.Equal(cancellation.Token, fault.CancellationToken);
    }
}
