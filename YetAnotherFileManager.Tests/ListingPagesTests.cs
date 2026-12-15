using PhotinoNetUtils.Hosting.Listing;
using Xunit;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Tests;

public class ListingPagesTests
{
    [Fact]
    public void Extension_matches_Path_GetExtension_on_this_platform()
    {
        string[] names =
            ["a.txt", "a.tar.gz", "a.", ".bashrc", "noext", "a.txt\\b", "a.txt/b", "foo..bar", ""];

        foreach (var name in names)
            Assert.Equal(Path.GetExtension(name), ListingPages.ExtensionOf(name.AsSpan()).ToString());

        if (OperatingSystem.IsWindows())
            Assert.Equal("", ListingPages.ExtensionOf("a.txt\\b").ToString());
        else
            Assert.Equal(".txt\\b", ListingPages.ExtensionOf("a.txt\\b").ToString());
    }

    [Fact]
    public void Dotted_folder_names_compare_as_extensionless()
    {
        var dotted = Entry("a.txt", directory: true);
        var plain = Entry("b", directory: true);

        Assert.True(ListingPages.CompareByType(dotted, plain, descending: false) < 0);
        Assert.True(ListingPages.CompareByType(plain, dotted, descending: false) > 0);
        Assert.True(ListingPages.CompareByType(dotted, plain, descending: true) > 0);
    }

    [Theory]
    [InlineData("name")]
    [InlineData("size")]
    [InlineData("modified")]
    [InlineData("created")]
    [InlineData("type")]
    public void Specialized_comparators_match_the_generic_semantics(string sort)
    {
        ListingEntry[] entries =
        [
            Entry("a.txt", directory: true, modified: 2, created: 1),
            Entry("b", directory: true, modified: 2, created: 1),
            Entry("A.TXT", directory: true, modified: 3, created: 1),
            Entry("z.dir", directory: true, size: 5, modified: 1, created: 2),
            Entry("a.txt", size: 10, modified: 2, created: 1),
            Entry("A.TXT", size: 10, modified: 1, created: 2),
            Entry("b.log", size: 5, modified: 2, created: 1),
            Entry("c", size: 5, modified: 1, created: 2),
            Entry("x.tar.gz", size: 0, modified: 4, created: 4),
            Entry("a.txt\\b", size: 0, modified: 4, created: 4),
            Entry("a.txt/b", size: 0, modified: 4, created: 4),
            Entry("file.", size: 0, modified: 4, created: 4),
            Entry(".gitignore", size: 0, modified: 4, created: 4)
        ];

        foreach (var descending in new[] { false, true })
        foreach (var left in entries)
        foreach (var right in entries)
        {
            var actual = Compare(sort, left, right, descending);
            var expected = OldCompare(sort, left, right, descending);
            Assert.True(Math.Sign(actual) == Math.Sign(expected),
                $"{sort} desc={descending}: {left.Name} vs {right.Name} gave {actual}, expected {expected}");
        }
    }

    private static ListingEntry Entry(string name, bool directory = false, long size = 0, long modified = 0,
        long created = 0) => new(name, size, modified, created, directory, false, false);

    private static int Compare(string sort, ListingEntry left, ListingEntry right, bool descending) => sort switch
    {
        "size" => ListingPages.CompareBySize(left, right, descending),
        "modified" => ListingPages.CompareByModified(left, right, descending),
        "created" => ListingPages.CompareByCreated(left, right, descending),
        "type" => ListingPages.CompareByType(left, right, descending),
        _ => ListingPages.CompareByName(left, right, descending)
    };

    /// <summary>The comparator as it was written before the per-column specialisation.</summary>
    private static int OldCompare(string sort, ListingEntry left, ListingEntry right, bool descending)
    {
        if (left.IsDirectory != right.IsDirectory)
            return left.IsDirectory ? -1 : 1;

        var result = sort switch
        {
            "size" => left.Size.CompareTo(right.Size),
            "modified" => left.Modified.CompareTo(right.Modified),
            "created" => left.Created.CompareTo(right.Created),
            "type" => string.Compare(OldExtensionOf(left), OldExtensionOf(right), StringComparison.OrdinalIgnoreCase),
            _ => string.Compare(left.Name, right.Name, StringComparison.OrdinalIgnoreCase)
        };

        if (result == 0 && sort != "name")
            result = string.Compare(left.Name, right.Name, StringComparison.OrdinalIgnoreCase);

        return descending ? -result : result;
    }

    private static string OldExtensionOf(ListingEntry entry) =>
        entry.IsDirectory ? "" : Path.GetExtension(entry.Name);
}
