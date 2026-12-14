using System.Collections.Concurrent;
using System.ComponentModel;
using System.Diagnostics;
using System.Text;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The git side of a folder: the repository it belongs to and the status of its direct children.
///     A folder outside a repository has none, so the interface simply shows nothing there.
/// </summary>
/// <remarks>
///     The status is read with the <c>git</c> command rather than a library, so a repository is seen
///     exactly the way the shell and the user's tooling see it: filters, sparse checkouts, worktrees
///     and submodules all behave the same. One run covers the whole repository, so every folder in it
///     shares the answer for a few seconds; the watcher drops it when a folder changes.
/// </remarks>
[Singleton]
internal partial class GitStatus
{
    /// <summary>How long one repository's status is reused, since every folder in it asks.</summary>
    private static readonly TimeSpan Lifetime = TimeSpan.FromSeconds(3);

    /// <summary>How long a folder is remembered as belonging to a repository, or to none.</summary>
    private static readonly TimeSpan RootLifetime = TimeSpan.FromSeconds(30);

    /// <summary>A repository with a very large working tree must not stall the listing behind it.</summary>
    private const int TimeoutMilliseconds = 4000;

    /// <summary>Staging a big folder is real work, but the window waits for the answer.</summary>
    private const int ChangeTimeoutMilliseconds = 30_000;

    /// <summary>Reading history walks the object store, which can be slow on a cold disk.</summary>
    private const int LogTimeoutMilliseconds = 10_000;

    /// <summary>A remote is the slowest thing git does, so a fetch, pull or push gets its own budget.</summary>
    private const int RemoteTimeoutMilliseconds = 120_000;

    /// <summary>A commit writes objects and moves a branch: local work, but not instant on a big tree.</summary>
    private const int CommitTimeoutMilliseconds = 60_000;

    /// <summary>What <c>git status</c> is asked for; the executable and the paths are added outside.</summary>
    private static readonly string[] StatusArguments =
    [
        "-c", "status.submoduleSummary=false",
        "status", "--porcelain=v2", "--branch", "-z", "--untracked-files=normal"
    ];

    /// <summary>The answer for a repository path.</summary>
    private readonly ConcurrentDictionary<string, CachedRepository> _repositories =
        new(StringComparer.OrdinalIgnoreCase);

    private readonly ConcurrentDictionary<string, CachedRoot> _roots =
        new(StringComparer.OrdinalIgnoreCase);

    /// <summary>One run per repository at a time, so a folder wall shares it instead of starting more.</summary>
    private readonly ConcurrentDictionary<string, Task<Repository?>> _running =
        new(StringComparer.OrdinalIgnoreCase);

    /// <summary>
    ///     Repositories whose status could not be read (a timeout, a broken repository). They are left
    ///     alone for a minute instead of making every folder in them wait for the timeout again.
    /// </summary>
    private readonly ConcurrentDictionary<string, long> _unavailable =
        new(StringComparer.OrdinalIgnoreCase);

    /// <summary>Set once git turned out not to be installed, so no listing keeps asking for it.</summary>
    private volatile bool _missing;

    /// <summary>How long a child's <c>.git</c> answer is reused while its folder is being listed.</summary>
    private static readonly TimeSpan ChildRepositoryLifetime = TimeSpan.FromSeconds(5);

    /// <summary>A folder with tens of thousands of children must not cost one stat per child.</summary>
    private const int MaxRepositoryChecks = 512;

    private static readonly ConcurrentDictionary<string, (bool Repository, long At)> ChildRepositories =
        new(StringComparer.OrdinalIgnoreCase);

    /// <summary>
    ///     The repository badges of each folder that was scanned, so a folder painted again shows them
    ///     without probing a single child. The timestamp is when a scan started or answered, which is
    ///     what keeps a folder from being probed twice in a row.
    /// </summary>
    private static readonly ConcurrentDictionary<string, RepositoryScan> RepositoryScans =
        new(StringComparer.OrdinalIgnoreCase);

    /// <summary>What one scan of a folder's children found, and when it answered.</summary>
    private sealed record RepositoryScan(List<string> Names, long At);

    /// <summary>Drops a repository's status after something changed in it.</summary>
    public static void Invalidate(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return;

        Instance.Drop(path);
    }

    /// <summary>
    ///     Moves paths into or out of the index. The paths may be files, folders or entries that
    ///     were deleted; git is told exactly which, so nothing else in the folder is touched.
    /// </summary>
    public async Task<GitChangePayload> ChangeAsync(IReadOnlyList<string>? paths, bool unstage)
    {
        var list = (paths ?? []).Where(path => !string.IsNullOrWhiteSpace(path)).ToList();

        if (list.Count == 0)
            return new(false, "Nothing was selected.");

        var first = list[0];
        var root = await RootForAsync(first);

        if (root is null)
            return new(false, "This folder is not inside a git repository.");

        var relative = RelativePaths(root, list);

        if (relative.Count == 0)
            return new(false, "The selection is outside the repository.");

        List<string> arguments = unstage ? ["restore", "--staged", "--"] : ["add", "-A", "--"];
        arguments.AddRange(relative);
        // The window keeps a hidden index beside the files; staging a folder must not stage it.
        arguments.Add(":(exclude)*yafm-index.db*");

        var result = await RunCommandAsync(root, arguments, ChangeTimeoutMilliseconds);

        if (result is null)
            return new(false, "git could not be started.");

        if (result.Code != 0 && unstage)
        {
            // An unborn branch has no HEAD for restore to compare against; dropping the entries from
            // the index is the same thing the first commit expects.
            List<string> fallback = ["rm", "--cached", "--ignore-unmatch", "-r", "--"];
            fallback.AddRange(relative);
            fallback.Add(":(exclude)*yafm-index.db*");

            var removed = await RunCommandAsync(root, fallback, ChangeTimeoutMilliseconds);
            if (removed is { Code: 0 })
            {
                _repositories.TryRemove(root, out _);
                return new(true);
            }
        }

        if (result.Code != 0)
        {
            var message = result.Error.Trim();

            return new(false, message.Length > 0 ? message : "git refused the change.");
        }

        _repositories.TryRemove(root, out _);
        return new(true);
    }

    /// <summary>
    ///     Fetches every remote, so the branches that moved are the ones the next listing counts
    ///     ahead and behind from. Nothing in the working tree is touched.
    /// </summary>
    public Task<GitOperationPayload> FetchAsync(string? directory) =>
        OperateAsync(directory, ["fetch", "--all"], RemoteTimeoutMilliseconds);

    /// <summary>
    ///     Pulls the branch that is checked out. Only a fast-forward is taken: the menu has nowhere to
    ///     resolve a conflicted merge, and git leaves a half-finished one sitting in the working tree.
    /// </summary>
    public Task<GitOperationPayload> PullAsync(string? directory) =>
        OperateAsync(directory, ["pull", "--ff-only"], RemoteTimeoutMilliseconds);

    /// <summary>Pushes the checked-out branch to the branch it tracks.</summary>
    public Task<GitOperationPayload> PushAsync(string? directory) =>
        OperateAsync(directory, ["push"], RemoteTimeoutMilliseconds);

    /// <summary>
    ///     Commits what the user pointed at. The staged changes go in first, because that is what the
    ///     index is for; when the working tree holds changes that are not staged yet, the paths
    ///     themselves are committed, which is what a right click on a modified file means.
    /// </summary>
    /// <param name="directory">The folder the menu was opened in, so a commit without a selection knows its repository.</param>
    /// <param name="message">The one line the user typed.</param>
    /// <param name="paths">The selection the commit was started from, or none.</param>
    public async Task<GitOperationPayload> CommitAsync(string? directory, string? message,
        IReadOnlyList<string>? paths)
    {
        var text = message?.Trim() ?? "";

        if (text.Length == 0)
            return new(false, "The commit message is empty.");

        var list = (paths ?? []).Where(path => !string.IsNullOrWhiteSpace(path)).ToList();
        var root = await RootForAsync(list.Count > 0 ? list[0] : directory);

        if (root is null)
            return new(false, "This folder is not inside a git repository.");

        var result = await RunCommandAsync(root, ["commit", "-m", text], CommitTimeoutMilliseconds);

        if (result is null)
            return new(false, "git could not be started, or it did not answer in time.");

        var relative = RelativePaths(root, list);

        if (result.Code != 0 && relative.Count > 0 && UnstagedChanges(result.Error))
        {
            // `-a` and a path list are refused together, and a pathspec commit already records the
            // working tree of the paths it names. An untracked one has no entry to record yet, so it
            // is left for the stage action; git refuses the whole list when one path is unknown.
            var repository = await StatusAsync(root);
            var commit = relative
                .Where(path => repository?.Statuses.GetValueOrDefault(path) != "??")
                .ToList();

            if (commit.Count > 0)
            {
                List<string> retry = ["commit", "-m", text, "--"];
                retry.AddRange(commit);

                result = await RunCommandAsync(root, retry, CommitTimeoutMilliseconds);

                if (result is null)
                    return new(false, "git could not be started, or it did not answer in time.");
            }
        }

        // A commit prints the branch and the change list first and its reason last, so a refusal is
        // read from the end; the successful summary is the first line, as it is for a remote action.
        return await ReportAsync(root, directory ?? root, result.Code == 0,
            Message(result, result.Code != 0));
    }

    /// <summary>Runs one repository action in the folder's repository and reports what came of it.</summary>
    private async Task<GitOperationPayload> OperateAsync(string? directory, IReadOnlyList<string> arguments,
        int timeoutMilliseconds)
    {
        var root = await RootForAsync(directory);

        if (root is null)
            return new(false, "This folder is not inside a git repository.");

        var result = await RunCommandAsync(root, arguments, timeoutMilliseconds);

        if (result is null)
            return new(false, "git could not be started, or it did not answer in time.");

        return await ReportAsync(root, directory ?? root, result.Code == 0, Message(result));
    }

    /// <summary>
    ///     The answer for a finished action: whether git accepted it, its own words, and the listing as
    ///     it is now, so the caller can draw the new statuses instead of asking for them again.
    /// </summary>
    private async Task<GitOperationPayload> ReportAsync(string root, string directory, bool ok, string? message)
    {
        // The status read before the action describes a repository that no longer exists.
        _repositories.TryRemove(root, out _);
        _unavailable.TryRemove(root, out _);

        return new(ok, message, await ListingAsync(directory, TimeSpan.FromMilliseconds(TimeoutMilliseconds)));
    }

    /// <summary>
    ///     The repository the folder or the first selected path belongs to. Resolving it walks up the
    ///     tree, so it happens off the caller's thread like the rest of the git work.
    /// </summary>
    private async Task<string?> RootForAsync(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return null;

        return await Task.Run(() =>
        {
            var anchor = Directory.Exists(path) ? path : Path.GetDirectoryName(path);
            return anchor is null ? null : RootOf(anchor);
        });
    }

    /// <summary>
    ///     The selected paths as git spells them: relative to the repository, with forward slashes, and
    ///     never something outside it.
    /// </summary>
    private static List<string> RelativePaths(string root, IReadOnlyList<string> paths) => paths
        .Select(path => Path.GetRelativePath(root, path).Replace('\\', '/'))
        .Where(path => path.Length > 0 && path != "." && !path.StartsWith("..", StringComparison.Ordinal))
        .ToList();

    /// <summary>
    ///     Whether git refused a commit only because the tracked changes in the working tree are not
    ///     staged. Git says "no changes added to commit" for that; when nothing but untracked files is
    ///     left it says something else, and no commit can record those without staging them first.
    /// </summary>
    private static bool UnstagedChanges(string error) =>
        error.Contains("no changes added to commit", StringComparison.OrdinalIgnoreCase);

    /// <summary>
    ///     Git's own words about what it did: the first line it wrote to its error stream, or to its
    ///     output when the error stream is empty. <paramref name="last" /> takes the final line instead,
    ///     for the commands that put their reason after their context.
    /// </summary>
    private static string? Message(CommandResult result, bool last = false)
    {
        var lines = Lines(result.Error);

        if (lines.Count == 0)
            lines = Lines(result.Output);

        return lines.Count == 0 ? null : last ? lines[^1] : lines[0];
    }

    /// <summary>The lines git actually wrote, without the blank ones or the carriage returns.</summary>
    private static List<string> Lines(string text) => text
        .Split('\n')
        .Select(line => line.Trim())
        .Where(line => line.Length > 0)
        .ToList();

    /// <summary>
    ///     The repository around <paramref name="directory" /> and the status of each of its direct
    ///     children, or null when the folder is not inside a working tree.
    /// </summary>
    /// <param name="grace">
    ///     How long the caller is willing to wait for a status that is not answered yet. When it runs
    ///     out, null is returned and the folder is asked to be read again once the run lands, so a
    ///     listing never waits for git to walk a large working tree.
    /// </param>
    public async Task<GitListingPayload?> ListingAsync(string directory, TimeSpan? grace = null)
    {
        if (string.IsNullOrEmpty(directory) || _missing || Archives.TrySplit(directory, out _, out _))
            return null;

        var root = await Task.Run(() => RootOf(directory));
        if (root is null)
            return null;

        var status = StatusAsync(root);

        // A repository whose status is already known answers at once; one that still has to be read
        // gets the caller's grace and is then left to land on its own.
        if (grace is { } wait && !status.IsCompleted)
        {
            try
            {
                return (await status.WaitAsync(wait))?.Listing(directory);
            }
            catch (TimeoutException)
            {
                _ = status.ContinueWith(_ => AskToReadAgain(directory), TaskScheduler.Default);

                return null;
            }
        }

        return (await status)?.Listing(directory);
    }

    /// <summary>
    ///     Asks the interface to read a folder again once a status or a scan that was too slow to wait
    ///     for arrived, so the badges follow the rows instead of holding them back. Both answers are
    ///     deliberately left in the cache: dropping them here would start the run all over again.
    /// </summary>
    private static void AskToReadAgain(string directory)
    {
        ListingSource.Invalidate(directory);

        Try.Run(() => WindowManager.Instance.RunOnMainWindow(() =>
                WindowManager.Instance.Notify("fs.changed", new FsChangedPayload(directory))))
            .OnFailure(ex => Serilog.Log.Debug(ex, "Could not report the git status of {Directory}", directory));
    }

    /// <summary>
    ///     The repository badges a folder was last found to have, or null while no scan has answered
    ///     for it. An answer that is older than a moment is still served: probing every child for a
    ///     marker is what a listing must not wait for, and the scan started behind it corrects them.
    /// </summary>
    public static List<string>? KnownRepositories(string directory) =>
        RepositoryScans.TryGetValue(directory, out var scan) ? scan.Names : null;

    /// <summary>
    ///     Probes the folder's children for repository markers behind a listing instead of inside it.
    ///     The folder is asked to be read again only when the answer differs from the badges it
    ///     already carries, so a scan that confirms what is on screen never starts another round.
    /// </summary>
    public Task ScanRepositoriesAsync(string directory, IReadOnlyList<string> children)
    {
        RepositoryScans.TryGetValue(directory, out var scan);

        // A scan that started or answered a moment ago is still the answer this folder carries.
        var stale = scan is null
                    || Environment.TickCount64 - scan.At > (long)ChildRepositoryLifetime.TotalMilliseconds;

        if (children.Count == 0 || !stale)
            return Task.CompletedTask;

        // The start is recorded with the badges still on screen, so two reads of one folder share one
        // round of probes instead of doubling it, and the folder keeps what it shows meanwhile.
        RepositoryScans[directory] = new(scan?.Names ?? [], Environment.TickCount64);

        return ProbeRepositoriesAsync(directory, children);
    }

    private async Task ProbeRepositoriesAsync(string directory, IReadOnlyList<string> children)
    {
        try
        {
            var found = await RepositoriesAsync(directory, children);
            var known = KnownRepositories(directory) ?? [];

            // A long session that walks a whole tree must not keep one entry per folder forever.
            if (RepositoryScans.Count > 2048)
                RepositoryScans.Clear();

            RepositoryScans[directory] = new(found, Environment.TickCount64);

            // Equal means the folder already shows these badges, so a second read would only repeat it.
            if (!found.SequenceEqual(known, StringComparer.OrdinalIgnoreCase))
                AskToReadAgain(directory);
        }
        catch (Exception ex)
        {
            Serilog.Log.Debug(ex, "Could not scan {Directory} for repositories", directory);
        }
    }

    /// <summary>
    ///     The direct child folders that are repository roots, by name. A parent does not have to be
    ///     inside a repository: the marker is the child's own <c>.git</c> directory or file, which is
    ///     also what a worktree and a submodule carry. A folder that merely stores repositories and
    ///     has a directory named <c>.git</c> is not one.
    /// </summary>
    public Task<List<string>> RepositoriesAsync(string directory, IReadOnlyList<string> children)
    {
        if (children.Count == 0 || Archives.TrySplit(directory, out _, out _))
            return Task.FromResult(new List<string>());

        var candidates = children.Count > MaxRepositoryChecks
            ? children.Take(MaxRepositoryChecks).ToList()
            : children;

        return Task.Run(() =>
        {
            var found = new ConcurrentBag<string>();

            Parallel.ForEach(candidates, new ParallelOptions { MaxDegreeOfParallelism = 8 }, name =>
            {
                if (IsRepository(Path.Combine(directory, name)))
                    found.Add(name);
            });

            return found.Order(StringComparer.OrdinalIgnoreCase).ToList();
        });
    }

    /// <summary>
    ///     Whether a folder holds a real <c>.git</c> marker; a folder used to store repositories can
    ///     have a directory named <c>.git</c> without being a working tree. The answer is cached for
    ///     a moment.
    /// </summary>
    private static bool IsRepository(string directory)
    {
        var now = Environment.TickCount64;

        if (ChildRepositories.TryGetValue(directory, out var cached)
            && now - cached.At <= (long)ChildRepositoryLifetime.TotalMilliseconds)
            return cached.Repository;

        var repository = HasGitMarker(directory);

        // A long session that walks a whole tree must not keep one entry per child folder forever.
        if (ChildRepositories.Count > 2048)
            ChildRepositories.Clear();

        ChildRepositories[directory] = (repository, now);
        return repository;
    }

    /// <summary>Whether the folder itself is a working tree, not just a folder named <c>.git</c>.</summary>
    private static bool HasGitMarker(string directory)
    {
        var marker = Path.Combine(directory, ".git");

        if (Directory.Exists(marker))
            return LooksLikeGitDirectory(marker);

        if (!File.Exists(marker))
            return false;

        // A worktree or a submodule keeps the real directory in a .git file.
        return Try.Run(() => GitDirectoryOf(marker)).GetOrNull() is { } gitDirectory
               && LooksLikeGitDirectory(gitDirectory);
    }

    /// <summary>The directory a <c>.git</c> file points at, resolved against the folder that holds it.</summary>
    private static string? GitDirectoryOf(string marker)
    {
        var line = File.ReadLines(marker).FirstOrDefault();

        if (line is null || !line.StartsWith("gitdir:", StringComparison.OrdinalIgnoreCase))
            return null;

        var path = line["gitdir:".Length..].Trim();

        if (path.Length == 0)
            return null;

        var parent = Path.GetDirectoryName(marker) ?? "";
        return Path.GetFullPath(Path.IsPathRooted(path) ? path : Path.Combine(parent, path));
    }

    /// <summary>
    ///     The files every real repository has: <c>HEAD</c>, and an object store either here or in
    ///     the main repository a linked worktree names in <c>commondir</c>.
    /// </summary>
    private static bool LooksLikeGitDirectory(string directory)
    {
        if (!Directory.Exists(directory))
            return false;

        var headPath = Path.Combine(directory, "HEAD");

        if (!File.Exists(headPath)
            || !Directory.Exists(Path.Combine(directory, "objects"))
            && !File.Exists(Path.Combine(directory, "commondir")))
            return false;

        var head = Try.Run(() => File.ReadLines(headPath).FirstOrDefault()?.Trim()).GetOrNull();

        return head is { Length: > 0 }
               && (head.StartsWith("ref: ", StringComparison.Ordinal)
                   || head.Length is 40 or 64 && head.All(Uri.IsHexDigit));
    }

    /// <summary>
    ///     One page of the repository's history, newest first, with the facts the panel shows above
    ///     it. Paging keeps the panel usable in a repository with a very long history.
    /// </summary>
    public async Task<GitLogPayload?> LogAsync(string? directory, int skip = 0, int limit = 50)
    {
        if (string.IsNullOrEmpty(directory) || _missing || Archives.TrySplit(directory, out _, out _))
            return null;

        var root = await Task.Run(() => RootOf(directory));
        if (root is null)
            return null;

        skip = Math.Max(0, skip);
        limit = Math.Clamp(limit, 1, 200);

        // The status may be cached already, since the listing that opened the panel asked for it.
        var repository = await StatusAsync(root);
        var page = await ReadLogAsync(root, skip, limit);
        if (page is not { } commits)
            return null;

        return new GitLogPayload(
            root,
            repository?.Branch ?? "",
            repository?.Detached ?? false,
            repository?.Upstream,
            repository?.Ahead ?? 0,
            repository?.Behind ?? 0,
            repository?.Statuses.Count ?? 0,
            commits.Commits,
            commits.HasMore);
    }

    private async Task<(List<GitCommitPayload> Commits, bool HasMore)?> ReadLogAsync(string root, int skip,
        int limit)
    {
        string[] arguments =
        [
            "-c", "log.showSignature=false",
            "log",
            $"--max-count={limit + 1}",
            $"--skip={skip}",
            "--date=iso-strict",
            "--pretty=format:%H%x1f%h%x1f%s%x1f%an%x1f%aI%x1f%D"
        ];

        var result = await RunCommandAsync(root, arguments, LogTimeoutMilliseconds);

        if (result is null)
            return null;

        if (result.Code != 0)
        {
            // An unborn branch has nothing to walk yet; every other failure is a real error.
            return result.Error.Contains("does not have any commits", StringComparison.OrdinalIgnoreCase)
                ? (new List<GitCommitPayload>(), false)
                : null;
        }

        var commits = new List<GitCommitPayload>();

        foreach (var line in result.Output.Split('\n'))
        {
            var record = line.TrimEnd('\r');

            if (record.Length == 0)
                continue;

            // Fields are separated by the unit separator, which a commit message cannot contain.
            var fields = record.Split('\x1f');

            if (fields.Length < 6)
                continue;

            commits.Add(new GitCommitPayload(fields[0], fields[1], fields[2], fields[3], fields[4],
                fields[5].Length == 0 ? null : fields[5]));
        }

        var hasMore = commits.Count > limit;

        if (hasMore)
            commits.RemoveAt(commits.Count - 1);

        return (commits, hasMore);
    }

    /// <summary>
    ///     The folder's repository root, or null when no parent holds a real <c>.git</c>. A worktree
    ///     and a submodule both use a <c>.git</c> file, so both a file and a directory count once its
    ///     content is a repository.
    /// </summary>
    private string? RootOf(string directory)
    {
        var full = Try.Run(() => Path.GetFullPath(directory)).GetOrElse(_ => directory);

        if (_roots.TryGetValue(full, out var cached)
            && Environment.TickCount64 - cached.At <= (long)RootLifetime.TotalMilliseconds)
            return cached.Root;

        var root = FindRoot(full);
        _roots[full] = new CachedRoot(root, Environment.TickCount64);
        return root;
    }

    private static string? FindRoot(string directory)
    {
        var current = Try.Run(() => new DirectoryInfo(directory)).GetOrNull();

        while (current is not null)
        {
            if (HasGitMarker(current.FullName))
                return current.FullName;

            current = current.Parent;
        }

        return null;
    }

    private async Task<Repository?> StatusAsync(string root)
    {
        if (_repositories.TryGetValue(root, out var cached)
            && Environment.TickCount64 - cached.At <= (long)Lifetime.TotalMilliseconds)
            return cached.Repository;

        if (_unavailable.TryGetValue(root, out var failedAt)
            && Environment.TickCount64 - failedAt <= 60_000)
            return null;

        if (_running.TryGetValue(root, out var running))
            return await running;

        var task = ReadAsync(root);
        _running[root] = task;

        try
        {
            var repository = await task;

            if (repository is not null)
            {
                _repositories[root] = new CachedRepository(repository, Environment.TickCount64);
                _unavailable.TryRemove(root, out _);
            }
            else
            {
                _unavailable[root] = Environment.TickCount64;
            }

            return repository;
        }
        finally
        {
            _running.TryRemove(new KeyValuePair<string, Task<Repository?>>(root, task));
        }
    }

    private async Task<Repository?> ReadAsync(string root)
    {
        var result = await RunCommandAsync(root, StatusArguments, TimeoutMilliseconds);

        return result is null || result.Code != 0 ? null : Parse(root, result.Output);
    }

    private sealed record CommandResult(int Code, string Output, string Error);

    /// <summary>Runs git in a repository and returns its exit code and both streams.</summary>
    private async Task<CommandResult?> RunCommandAsync(string root, IReadOnlyList<string> arguments,
        int timeoutMilliseconds)
    {
        var start = new ProcessStartInfo("git")
        {
            WorkingDirectory = root,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            StandardOutputEncoding = new UTF8Encoding(false),
            StandardErrorEncoding = new UTF8Encoding(false)
        };

        // The optional locks rewrite the index (`git status` would refresh it). A file manager
        // looking at a folder must never leave its own mark on the repository.
        start.ArgumentList.Add("--no-optional-locks");
        start.ArgumentList.Add("-c");
        start.ArgumentList.Add("core.quotepath=false");

        foreach (var argument in arguments)
            start.ArgumentList.Add(argument);

        start.Environment["GIT_OPTIONAL_LOCKS"] = "0";
        start.Environment["GIT_TERMINAL_PROMPT"] = "0";

        Process? process;

        try
        {
            process = Process.Start(start);
        }
        catch (Win32Exception)
        {
            // Git is not installed or not on PATH; nothing in this session will change that.
            _missing = true;
            return null;
        }
        catch (Exception ex)
        {
            Serilog.Log.Debug(ex, "Could not start git for {Root}", root);
            return null;
        }

        if (process is null)
            return null;

        using (process)
        using (var timeout = new CancellationTokenSource(timeoutMilliseconds))
        {
            try
            {
                var output = process.StandardOutput.ReadToEndAsync(timeout.Token);
                var error = process.StandardError.ReadToEndAsync(timeout.Token);

                await process.WaitForExitAsync(timeout.Token);

                return new CommandResult(process.ExitCode, await output, await error);
            }
            catch (OperationCanceledException)
            {
                Try.Run(() => process.Kill(true));
                return null;
            }
        }
    }

    private static Repository? Parse(string root, string output)
    {
        if (output.Length == 0)
            return null;

        var branch = "";
        var detached = false;
        var upstream = (string?)null;
        var ahead = 0;
        var behind = 0;
        var statuses = new Dictionary<string, string>(StringComparer.Ordinal);
        var records = output.Split('\0');

        for (var index = 0; index < records.Length; index++)
        {
            var record = records[index];

            if (record.Length == 0)
                continue;

            if (record[0] == '#')
            {
                if (record.StartsWith("# branch.head ", StringComparison.Ordinal))
                {
                    branch = record[14..];

                    if (branch == "(detached)")
                    {
                        detached = true;
                        branch = "";
                    }
                }
                else if (record.StartsWith("# branch.oid ", StringComparison.Ordinal) && branch.Length == 0)
                {
                    var oid = record[13..];
                    branch = oid == "(initial)" ? "" : oid[..Math.Min(7, oid.Length)];
                }
                else if (record.StartsWith("# branch.ab ", StringComparison.Ordinal))
                {
                    foreach (var part in record[12..].Split(' '))
                    {
                        if (part.Length < 2)
                            continue;

                        if (part[0] == '+' && int.TryParse(part[1..], out var parsedAhead))
                            ahead = parsedAhead;
                        else if (part[0] == '-' && int.TryParse(part[1..], out var parsedBehind))
                            behind = parsedBehind;
                    }
                }
                else if (record.StartsWith("# branch.upstream ", StringComparison.Ordinal))
                {
                    upstream = record[18..];
                }

                continue;
            }

            switch (record[0])
            {
                // 1 <XY> <sub> <mH> <mI> <mW> <hH> <hI> <path>
                case '1':
                {
                    var fields = record.Split(' ', 9);

                    if (fields.Length == 9)
                        Remember(statuses, fields[8], fields[1]);

                    break;
                }

                // 2 <XY> <sub> <mH> <mI> <mW> <hH> <hI> <X><score> <path>\0<original path>
                case '2':
                {
                    var fields = record.Split(' ', 10);

                    if (fields.Length == 10)
                        Remember(statuses, fields[9], fields[1]);

                    index++;
                    break;
                }

                // u <XY> <sub> <m1> <m2> <m3> <mW> <h1> <h2> <h3> <path>
                case 'u':
                {
                    var fields = record.Split(' ', 11);

                    if (fields.Length == 11)
                        Remember(statuses, fields[10], "UU");

                    break;
                }

                case '?':
                {
                    var path = record[2..].TrimEnd('/');

                    if (path.Length > 0)
                        Remember(statuses, path, "??");

                    break;
                }

                case '!':
                {
                    var path = record[2..].TrimEnd('/');

                    if (path.Length > 0)
                        Remember(statuses, path, "!!");

                    break;
                }
            }
        }

        return new Repository(root, branch, detached, upstream, ahead, behind, statuses);
    }

    /// <summary>
    ///     Records one changed path, unless it is the app's own per-folder index: that file is this
    ///     window's bookkeeping, not a change the user made.
    /// </summary>
    private static void Remember(Dictionary<string, string> statuses, string path, string code)
    {
        var slash = path.LastIndexOf('/');
        var name = slash < 0 ? path : path[(slash + 1)..];

        if (FolderIndex.IsIndexFile(name))
            return;

        statuses[path] = code;
    }

    /// <summary>Forgets the repository a changed folder belongs to, and the folders it was cached for.</summary>
    private void Drop(string path)
    {
        var root = FindRoot(path);

        if (root is null)
            return;

        _repositories.TryRemove(root, out _);
        _unavailable.TryRemove(root, out _);

        foreach (var key in _roots.Keys)
            if (key.StartsWith(root, StringComparison.OrdinalIgnoreCase))
                _roots.TryRemove(key, out _);
    }

    private sealed record CachedRepository(Repository Repository, long At);

    private sealed record CachedRoot(string? Root, long At);

    /// <summary>One repository: its branch and the status of each path git reported as changed.</summary>
    private sealed record Repository(
        string Root,
        string Branch,
        bool Detached,
        string? Upstream,
        int Ahead,
        int Behind,
        Dictionary<string, string> Statuses)
    {
        /// <summary>
        ///     The repository-wide facts plus the direct children of one folder. A changed path below
        ///     a subfolder marks that subfolder, so a folder that holds changes is obvious before it
        ///     is opened; the most serious status wins.
        /// </summary>
        public GitListingPayload Listing(string directory)
        {
            var relative = Path.GetRelativePath(Root, directory);
            if (relative == ".")
                relative = "";

            relative = relative.Replace('\\', '/').Trim('/');
            var prefix = relative.Length == 0 ? "" : relative + "/";
            var comparison = OperatingSystem.IsWindows()
                ? StringComparison.OrdinalIgnoreCase
                : StringComparison.Ordinal;
            var entries = new Dictionary<string, string>(OperatingSystem.IsWindows()
                ? StringComparer.OrdinalIgnoreCase
                : StringComparer.Ordinal);

            foreach (var (path, code) in Statuses)
            {
                if (!path.StartsWith(prefix, comparison))
                    continue;

                var rest = path[prefix.Length..];
                if (rest.Length == 0)
                    continue;

                var slash = rest.IndexOf('/');
                var child = slash < 0 ? rest : rest[..slash];

                if (child.Length > 0)
                    entries[child] = Worse(entries.GetValueOrDefault(child), code);
            }

            return new GitListingPayload(Root, Branch, Detached, Ahead, Behind, Statuses.Count, entries, Upstream);
        }

        /// <summary>The status a folder shows when its own children have several.</summary>
        private static string Worse(string? current, string candidate)
        {
            if (current is null)
                return candidate;

            return Rank(candidate) < Rank(current) ? candidate : current;
        }

        private static int Rank(string code) => code switch
        {
            "UU" or "AA" or "DD" => 0,
            _ when code.Contains('D') => 1,
            _ when code.Contains('M') => 2,
            _ when code.Contains('R') || code.Contains('C') => 3,
            _ when code.Contains('A') => 4,
            "??" => 5,
            _ => 6
        };
    }
}
