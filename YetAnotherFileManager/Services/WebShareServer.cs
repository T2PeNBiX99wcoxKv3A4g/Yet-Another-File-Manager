using System.IO.Compression;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization.Metadata;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.StaticFiles;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Logging;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Security;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Serves the folders shared in web mode over plain HTTP, so any device with a browser can
///     browse, download, upload and create text files without installing the app. It runs only
///     while at least one web share exists and stops when the last one is removed or switched to
///     app-only.
/// </summary>
[Singleton]
internal partial class WebShareServer
{
    private static readonly FileExtensionContentTypeProvider ContentTypes = new();
    private static readonly UTF8Encoding Utf8NoBom = new(false);

    private static readonly Lazy<IFileProvider> IconFiles = new(() =>
        new ManifestEmbeddedFileProvider(typeof(WebShareServer).Assembly, "Resources"));

    private WebApplication? _app;
    private int? _requestedPort;
    private static IFileProvider? Files { get; set; }

    public bool Running => _app is not null;

    public int Port { get; private set; }

    /// <summary>Whether the addresses are HTTPS; the server is restarted when the setting changes.</summary>
    public bool Secure { get; private set; }

    /// <summary>The certificate that is being served, so a new one replaces the running listener.</summary>
    private string? _serving;

    /// <summary>The addresses a phone or another computer on the same network can open.</summary>
    public IReadOnlyList<string> Urls()
    {
        if (!Running)
            return [];

        var scheme = Secure ? "https" : "http";

        return
        [
            $"{scheme}://localhost:{Port}/",
            .. LanAddresses().Select(address => $"{scheme}://{address}:{Port}/")
        ];
    }

    /// <summary>
    ///     Reconciles the server with the current share list and the port mode. Random mode asks the
    ///     OS for one free port the first time a web share appears; every later web share keeps the
    ///     same server until the last one is removed. Custom mode tries the stored port and falls
    ///     back to a random one when it is occupied.
    /// </summary>
    public async Task ApplyAsync()
    {
        if (!ProfileMode.AllowsNetworkListeners(ProfileMode.IsIsolated))
        {
            await StopAsync();
            return;
        }

        var hasWebShare = ShareStore.Instance.All.Any(share => share.Mode == "web");
        if (!hasWebShare)
        {
            await StopAsync();
            return;
        }

        var settings = SettingsService.Instance.Current;
        var requested = settings.UsesCustomSharePort ? settings.CustomSharePort : null;

        if (requested is not null && !IsFree(requested.Value))
        {
            Log.Warning("Custom share port {Port} is already in use; asking the OS for a free one", requested);
            requested = null;
        }

        // A change of scheme or of certificate cannot be applied to a running listener, so either
        // one restarts it.
        var wanted = settings.ShareHttps ?? false ? ShareCertificate.Instance.Status().Subject : null;

        if (_app is not null && _requestedPort == requested && Secure == (settings.ShareHttps ?? false) &&
            _serving == wanted)
            return;

        await StopAsync();

        try
        {
            await StartAsync(requested ?? 0);
            _requestedPort = requested;
        }
        catch (Exception ex) when (requested is not null)
        {
            Log.Warning(ex, "Custom share port {Port} is unavailable; asking the OS for a free one", requested);
            await StartAsync(0);
            _requestedPort = requested;
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "The share web server could not start");
        }
    }

    private static bool IsFree(int port) =>
        Try.Run(() =>
        {
            var listener = new TcpListener(IPAddress.Any, port);
            listener.Start();
            listener.Stop();
            return true;
        }).GetOrElse(_ => false);

    private async Task StartAsync(int port)
    {
        if (Files is null)
        {
            var embedded = new ManifestEmbeddedFileProvider(typeof(WebShareServer).Assembly, "Resources/wwwroot");
            var physical = Path.Combine(AppContext.BaseDirectory, "wwwroot");
            Files = Directory.Exists(physical)
                ? new CompositeFileProvider(new PhysicalFileProvider(physical), embedded)
                : embedded;
        }

        var builder = WebApplication.CreateBuilder(new WebApplicationOptions
        {
            ContentRootPath = Constants.DataDirectory,
            WebRootPath = Path.Combine(Constants.DataDirectory, "shareweb")
        });

        builder.Logging.ClearProviders();
        var settings = SettingsService.Instance.Current;
        var certificate = (settings.ShareHttps ?? false) ? ShareCertificate.Instance.Current : null;

        builder.WebHost.ConfigureKestrel(options =>
        {
            options.AddServerHeader = false;

            if (certificate is null)
                options.ListenAnyIP(port);
            else
                options.ListenAnyIP(port, listen => listen.UseHttps(certificate));
        });

        var app = builder.Build();
        app.Run(HandleAsync);

        try
        {
            await app.StartAsync();
        }
        catch
        {
            await app.DisposeAsync();
            throw;
        }

        _app = app;
        Port = BoundPort(app, port);
        Secure = certificate is not null;
        _serving = certificate?.Subject;
        Log.Information("Share web server listening on {Scheme} port {Port}", Secure ? "HTTPS" : "HTTP", Port);
    }

    private static int BoundPort(WebApplication app, int fallback)
    {
        var address = app.Services.GetRequiredService<IServer>()
            .Features.Get<IServerAddressesFeature>()?
            .Addresses.FirstOrDefault();

        return address is not null && Uri.TryCreate(address, UriKind.Absolute, out var uri) && uri.Port > 0
            ? uri.Port
            : fallback;
    }

    public async Task StopAsync()
    {
        _requestedPort = null;

        if (_app is null)
            return;

        var app = _app;
        _app = null;

        try
        {
            using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(2));
            await app.StopAsync(cts.Token);
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "The share web server did not stop cleanly");
        }

        try
        {
            await app.DisposeAsync();
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "The share web server could not be disposed");
        }
    }

    private async Task HandleAsync(HttpContext context)
    {
        try
        {
            var path = (context.Request.Path.Value ?? "/").TrimEnd('/');
            if (path.Length == 0)
                path = "/";

            if (path is "/" or "/share.html")
            {
                await ServeStaticAsync(context, "share.html");
                return;
            }

            if (path.Equals("/app-icon", StringComparison.OrdinalIgnoreCase))
            {
                await ServeAppIconAsync(context);
                return;
            }

            if (path.Equals("/health", StringComparison.OrdinalIgnoreCase))
            {
                await context.Response.WriteAsync("ok");
                return;
            }

            if (path.Equals("/api/config", StringComparison.OrdinalIgnoreCase))
            {
                var settings = SettingsService.Instance.Current;
                await WriteJsonAsync(context, new(Constants.DisplayName,
                        ShareIdentity.Instance.DeviceName, settings.AccentColor, settings.SecondaryColor,
                        AppInfoService.Version, Localization.CurrentLanguage),
                    AppJsonContext.Default.ShareWebConfigPayload);
                return;
            }

            if (path.Equals("/api/access/state", StringComparison.OrdinalIgnoreCase))
            {
                var state = await ShareAccess.Instance.EvaluateAsync(context);
                await WriteJsonAsync(context, state, AppJsonContext.Default.ShareWebAccessPayload);
                return;
            }

            if (path.Equals("/api/access/password", StringComparison.OrdinalIgnoreCase) &&
                HttpMethods.IsPost(context.Request.Method))
            {
                var form = await context.Request.ReadFormAsync();
                var state = await ShareAccess.Instance.SubmitPasswordAsync(context, form["nonce"], form["proof"]);
                await WriteJsonAsync(context, state, AppJsonContext.Default.ShareWebAccessPayload);
                return;
            }

            // The gate page needs its own styles and scripts before it is allowed through.
            if (path.StartsWith("/assets/", StringComparison.OrdinalIgnoreCase))
            {
                await ServeStaticAsync(context, path.TrimStart('/'));
                return;
            }

            // Everything below reads or writes a share, so the device must be allowed first. A
            // browser that calls an endpoint directly sees the same gate payload as the page.
            var access = await ShareAccess.Instance.EvaluateAsync(context);
            if (access.State != "allowed")
            {
                context.Response.StatusCode = StatusCodes.Status403Forbidden;
                await WriteJsonAsync(context, access, AppJsonContext.Default.ShareWebAccessPayload);
                return;
            }

            if (path.Equals("/api/shares", StringComparison.OrdinalIgnoreCase))
            {
                var shares = ShareStore.Instance.All
                    .Where(share => share.Mode == "web")
                    .Select(share => new ShareWebShare(share.Id, share.Name))
                    .ToList();

                await WriteJsonAsync(context, new(shares),
                    AppJsonContext.Default.ShareWebSharesPayload);
                return;
            }

            // The backdrop is described and sent only to an approved device: what the desktop shows
            // says something about its owner, so a waiting browser is never told any of it.
            if (path.Equals("/api/appearance", StringComparison.OrdinalIgnoreCase))
            {
                await WriteJsonAsync(context, Appearance(), AppJsonContext.Default.ShareWebAppearancePayload);
                return;
            }

            if (path.Equals("/api/wallpaper", StringComparison.OrdinalIgnoreCase))
            {
                await WallpaperAsync(context);
                return;
            }

            if (path.StartsWith("/api/browse/", StringComparison.OrdinalIgnoreCase))
            {
                await BrowseAsync(context, path["/api/browse/".Length..]);
                return;
            }

            if (path.StartsWith("/api/upload/", StringComparison.OrdinalIgnoreCase) &&
                HttpMethods.IsPost(context.Request.Method))
            {
                await UploadAsync(context, path["/api/upload/".Length..]);
                return;
            }

            if (path.StartsWith("/api/text/", StringComparison.OrdinalIgnoreCase) &&
                HttpMethods.IsPost(context.Request.Method))
            {
                await CreateTextAsync(context, path["/api/text/".Length..]);
                return;
            }

            if (path.StartsWith("/api/download/", StringComparison.OrdinalIgnoreCase))
            {
                await DownloadSelectionAsync(context, path["/api/download/".Length..]);
                return;
            }

            if (path.StartsWith("/file/", StringComparison.OrdinalIgnoreCase))
            {
                await DownloadAsync(context, path["/file/".Length..]);
                return;
            }

            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "Not found.");
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "A share web request failed");
            if (!context.Response.HasStarted)
                await WriteErrorAsync(context, StatusCodes.Status500InternalServerError, ex.Message);
        }
    }

    private static ShareEntry? FindWebShare(string id) =>
        ShareStore.Instance.All.FirstOrDefault(share =>
            string.Equals(share.Id, id, StringComparison.Ordinal) && share.Mode == "web");

    private static async Task BrowseAsync(HttpContext context, string rest)
    {
        var cut = rest.IndexOf('/');
        var id = Uri.UnescapeDataString(cut < 0 ? rest : rest[..cut]);
        var relative = SharePaths.Clean(context.Request.Query["path"]);

        var share = FindWebShare(id);
        if (share is null)
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "This folder is not shared.");
            return;
        }

        var target = SharePaths.Resolve(share.Path, relative);
        if (target is null || !Directory.Exists(target))
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "That folder no longer exists.");
            return;
        }

        List<ShareWebEntry> entries;
        try
        {
            var showHidden = context.Request.Query["hidden"] == "1";
            var showSystem = context.Request.Query["system"] == "1";

            entries = new DirectoryInfo(target).EnumerateFileSystemInfos()
                // The app's index is not part of the folder the browser was given.
                .Where(entry => !DirectoryIndex.IsIndexFile(entry.Name))
                .Where(entry => ShouldShow(entry, showHidden, showSystem))
                .OrderByDescending(entry => entry is DirectoryInfo)
                .ThenBy(entry => entry.Name, StringComparer.OrdinalIgnoreCase)
                .Select(entry =>
                {
                    var child = relative.Length == 0 ? entry.Name : $"{relative}/{entry.Name}";
                    var directory = entry is DirectoryInfo;

                    // A filesystem that keeps no creation time answers 0, which the page draws as "—".
                    return new ShareWebEntry(entry.Name, directory,
                        directory ? 0 : ((FileInfo)entry).Length,
                        new DateTimeOffset(entry.LastWriteTimeUtc).ToUnixTimeMilliseconds(),
                        new DateTimeOffset(entry.CreationTimeUtc).ToUnixTimeMilliseconds(), child);
                })
                .ToList();
        }
        catch (Exception ex)
        {
            await WriteErrorAsync(context, StatusCodes.Status403Forbidden, ex.Message);
            return;
        }

        // The window measures folders in the background; this page only reads the numbers it already
        // wrote, so browsing a share never starts a walk of its own. A folder nothing cached keeps
        // 0, which the page draws as "—", and a file always keeps its own length.
        var cachedSizes = await DirectoryIndex.CachedSizesAsync(target);
        if (cachedSizes.Count > 0)
            entries = entries.ConvertAll(entry =>
                entry is { IsDirectory: true } && cachedSizes.TryGetValue(entry.Name, out var known)
                    ? entry with { Size = known.Size }
                    : entry);

        await WriteJsonAsync(context,
            new(share.Id, share.Name, relative, SharePaths.ParentOf(relative), entries),
            AppJsonContext.Default.ShareWebListingPayload);
    }

    private static bool ShouldShow(FileSystemInfo entry, bool showHidden, bool showSystem)
    {
        var attributes = entry.Attributes;

        if (!showHidden && (attributes.HasFlag(FileAttributes.Hidden)
                            || OperatingSystem.IsLinux() && entry.Name.StartsWith('.')
                            || DotfileRules.IsHidden(entry.Name, DotfileRules.TreatedAsHidden)))
            return false;

        return showSystem || !attributes.HasFlag(FileAttributes.System);
    }

    private static async Task UploadAsync(HttpContext context, string rest)
    {
        var cut = rest.IndexOf('/');
        var id = Uri.UnescapeDataString(cut < 0 ? rest : rest[..cut]);
        var relative = SharePaths.Clean(context.Request.Query["path"]);

        var share = FindWebShare(id);
        if (share is null)
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "This folder is not shared.");
            return;
        }

        var target = SharePaths.Resolve(share.Path, relative);
        if (target is null || !Directory.Exists(target))
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "That folder no longer exists.");
            return;
        }

        var form = await context.Request.ReadFormAsync();
        var saved = 0;

        foreach (var file in form.Files)
        {
            var name = Path.GetFileName(file.FileName);
            if (name.Length == 0)
                continue;

            var destination = SharePaths.Resolve(share.Path,
                relative.Length == 0 ? name : $"{relative}/{name}");
            if (destination is null)
                continue;

            await using var stream = File.Create(destination);
            await file.CopyToAsync(stream);
            saved++;
        }

        await WriteJsonAsync(context, new(saved), AppJsonContext.Default.ShareWebUploadPayload);
    }

    private static async Task CreateTextAsync(HttpContext context, string rest)
    {
        var cut = rest.IndexOf('/');
        var id = Uri.UnescapeDataString(cut < 0 ? rest : rest[..cut]);
        var relative = SharePaths.Clean(context.Request.Query["path"]);

        var share = FindWebShare(id);
        if (share is null)
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "This folder is not shared.");
            return;
        }

        var folder = SharePaths.Resolve(share.Path, relative);
        if (folder is null || !Directory.Exists(folder))
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "That folder no longer exists.");
            return;
        }

        ShareWebTextRequest? request = null;
        try
        {
            request = await JsonSerializer.DeserializeAsync(context.Request.Body,
                AppJsonContext.Default.ShareWebTextRequest, context.RequestAborted);
        }
        catch (JsonException)
        {
            // A malformed body is refused with the same message as a missing one below.
        }

        var name = TextFileName(request?.Name);
        if (name is null)
        {
            await WriteErrorAsync(context, StatusCodes.Status400BadRequest, "A valid file name is required.");
            return;
        }

        var destination = SharePaths.Resolve(share.Path, relative.Length == 0 ? name : $"{relative}/{name}");
        if (destination is null)
        {
            await WriteErrorAsync(context, StatusCodes.Status400BadRequest, "That file name is not allowed.");
            return;
        }

        if (File.Exists(destination) || Directory.Exists(destination))
        {
            await WriteErrorAsync(context, StatusCodes.Status409Conflict, "A file with that name already exists.");
            return;
        }

        try
        {
            await File.WriteAllTextAsync(destination, request?.Content ?? "", Utf8NoBom, context.RequestAborted);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            await WriteErrorAsync(context, StatusCodes.Status403Forbidden, ex.Message);
            return;
        }

        await WriteJsonAsync(context, new ShareWebTextPayload(name), AppJsonContext.Default.ShareWebTextPayload);
    }

    internal static string? TextFileName(string? raw)
    {
        var name = (raw ?? "").Trim();

        if (name.Length == 0 || name is "." or "..")
            return null;

        if (name.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0
            || name.IndexOfAny(['/', '\\']) >= 0
            || name.EndsWith(' ') || name.EndsWith('.'))
            return null;

        if (name.Any(character => character < ' ' || character == '\u007f'))
            return null;

        return Path.GetExtension(name).Length == 0 ? name + ".txt" : name;
    }

    private static async Task DownloadAsync(HttpContext context, string rest)
    {
        var cut = rest.IndexOf('/');
        var id = Uri.UnescapeDataString(cut < 0 ? rest : rest[..cut]);
        var relative = cut < 0 ? "" : Uri.UnescapeDataString(rest[(cut + 1)..]).Replace('\\', '/').Trim('/');

        var share = FindWebShare(id);
        if (share is null)
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "This folder is not shared.");
            return;
        }

        var target = SharePaths.Resolve(share.Path, relative);
        if (target is null || !File.Exists(target))
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "That file no longer exists.");
            return;
        }

        // A picture in the preview strip is shown by an <img>, and Firefox refuses to draw an SVG
        // that arrives as octet-stream with an attachment disposition. `inline=1` names the real
        // type and asks the browser to show it; the plain link still downloads.
        var inline = context.Request.Query["inline"] == "1";

        context.Response.ContentType = inline && ContentTypes.TryGetContentType(target, out var type)
            ? type
            : "application/octet-stream";
        context.Response.Headers.ContentDisposition =
            $"{(inline ? "inline" : "attachment")}; filename*=UTF-8''{Uri.EscapeDataString(Path.GetFileName(target))}";
        await context.Response.SendFileAsync(target);
    }

    /// <summary>
    ///     Streams the entries the page has selected in one folder as a single ZIP, so a phone
    ///     downloading a handful of files sends one request instead of one per file. The archive is
    ///     written straight into the response body while it is built: no temporary file, and no
    ///     copy of a multi-gigabyte folder in memory.
    /// </summary>
    private static async Task DownloadSelectionAsync(HttpContext context, string rest)
    {
        var cut = rest.IndexOf('/');
        var id = Uri.UnescapeDataString(cut < 0 ? rest : rest[..cut]);
        var relative = SharePaths.Clean(context.Request.Query["path"]);

        var share = FindWebShare(id);
        if (share is null)
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "This folder is not shared.");
            return;
        }

        var folder = SharePaths.Resolve(share.Path, relative);
        if (folder is null || !Directory.Exists(folder))
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "That folder no longer exists.");
            return;
        }

        List<FileSystemInfo> selected;
        try
        {
            // No name at all means "select all": the page then gets the folder's direct children.
            var names = context.Request.Query["name"]
                .Where(name => !string.IsNullOrWhiteSpace(name))
                .ToList();

            selected = names.Count == 0
                ? [.. new DirectoryInfo(folder).EnumerateFileSystemInfos()]
                : [.. names.Select(name => SelectedEntry(share.Path, relative, name!)).OfType<FileSystemInfo>()];
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            await WriteErrorAsync(context, StatusCodes.Status403Forbidden, ex.Message);
            return;
        }

        // An archive with nothing in it would look like a success; the page shows this instead.
        if (selected.Count == 0)
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "Those files no longer exist.");
            return;
        }

        var own = Path.GetFileName(folder);
        var archive = own.Length == 0 ? share.Name : own;

        context.Response.ContentType = "application/zip";
        context.Response.Headers.ContentDisposition =
            $"attachment; filename*=UTF-8''{Uri.EscapeDataString(archive + ".zip")}";

        using var zip = new ZipArchive(context.Response.Body, ZipArchiveMode.Create, true);

        var token = context.RequestAborted;
        foreach (var entry in selected)
        {
            if (entry is DirectoryInfo directory)
                await AddFolderAsync(zip, directory, directory.Name, token);
            else if (entry is FileInfo file)
                await AddFileAsync(zip, file, file.Name, token);
        }
    }

    /// <summary>
    ///     The entry a selected name points at inside the viewed folder, or null when it is gone or
    ///     would leave the share. Resolving every selection first is what lets a download that has
    ///     nothing left answer 404 instead of starting the response with an empty archive.
    /// </summary>
    private static FileSystemInfo? SelectedEntry(string root, string relative, string name)
    {
        var full = SharePaths.Resolve(root, relative.Length == 0 ? name : $"{relative}/{name}");
        if (full is null)
            return null;

        if (Directory.Exists(full))
            return new DirectoryInfo(full);

        return File.Exists(full) ? new FileInfo(full) : null;
    }

    /// <summary>
    ///     Copies one file into the archive, or leaves it out. The selection comes from a page that
    ///     can be minutes old, so a file that was deleted, locked or still being written costs the
    ///     download one entry rather than the whole archive. Compression is fast rather than small:
    ///     the browser waits for these bytes as they are produced.
    /// </summary>
    private static async Task AddFileAsync(ZipArchive zip, FileInfo file, string name, CancellationToken token)
    {
        try
        {
            await using var source = file.OpenRead();

            var entry = zip.CreateEntry(name.Replace('\\', '/'), CompressionLevel.Fastest);
            // ZipArchive only accepts 1980-2107, which a restored or copied file can fall outside of.
            entry.LastWriteTime = file.LastWriteTime is { Year: >= 1980 and <= 2107 } time ? time : DateTimeOffset.Now;

            await using var destination = entry.Open();
            await source.CopyToAsync(destination, token);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            // The class's own Log belongs to the server instance, and this helper is static.
            Serilog.Log.Debug(ex, "Skipping {Path} in a web share download", file.FullName);
        }
    }

    /// <summary>
    ///     Walks one selected folder and stores everything below it under <paramref name="prefix" />,
    ///     so the archive has the same layout the page showed. A reparse point is not entered: a
    ///     junction pointing at one of its own parents would otherwise never let the walk finish. A
    ///     folder that cannot be listed is skipped for the same reason a single file is.
    /// </summary>
    private static async Task AddFolderAsync(ZipArchive zip, DirectoryInfo folder, string prefix,
        CancellationToken token)
    {
        try
        {
            token.ThrowIfCancellationRequested();

            foreach (var child in folder.EnumerateFileSystemInfos())
            {
                if (child.Attributes.HasFlag(FileAttributes.ReparsePoint))
                    continue;

                var name = $"{prefix}/{child.Name}";

                if (child is DirectoryInfo sub)
                    await AddFolderAsync(zip, sub, name, token);
                else if (child is FileInfo file)
                    await AddFileAsync(zip, file, name, token);
            }
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            Serilog.Log.Debug(ex, "Skipping {Path} in a web share download", folder.FullName);
        }
    }

    /// <summary>
    ///     The backdrop the approved page may draw. A built-in is named by its id, because the page
    ///     draws that artwork itself; a remote picture is named by its address; a file on this machine
    ///     is only named as one, and the page asks for the picture instead of for its path.
    /// </summary>
    private static ShareWebAppearancePayload Appearance()
    {
        var settings = SettingsService.Instance.Current;
        var source = settings.BackgroundSource;

        var look = new ShareWebAppearancePayload("none", null, null,
            settings.BackgroundBlur ?? AppSettings.Default.BackgroundBlur ?? 12,
            settings.BackgroundSaturation ?? AppSettings.Default.BackgroundSaturation ?? 120,
            settings.BackgroundBrightness ?? AppSettings.Default.BackgroundBrightness ?? 100);

        if (string.IsNullOrWhiteSpace(source))
            return look;

        if (source.StartsWith("builtin:", StringComparison.Ordinal))
            return look with { Kind = "builtin", Source = source };

        return source.StartsWith("url:", StringComparison.Ordinal)
            ? look with { Kind = "url", Url = source["url:".Length..] }
            : source.StartsWith("file:", StringComparison.Ordinal) ? look with { Kind = "file" } : look;
    }

    /// <summary>
    ///     Sends the picture or loop the desktop is showing. The file comes from the settings and
    ///     never from the request, so the route cannot be aimed at anything else on this machine. The
    ///     answer must not be cached: the address stays the same when the user picks another picture,
    ///     and a stored copy would keep the old one for the rest of the approval.
    /// </summary>
    private static async Task WallpaperAsync(HttpContext context)
    {
        var source = SettingsService.Instance.Current.BackgroundSource;
        var target = source is not null && source.StartsWith("file:", StringComparison.Ordinal)
            ? source["file:".Length..]
            : null;

        // File.Exists is false for a directory, so a folder is not streamed by mistake.
        if (target is null || !File.Exists(target))
        {
            context.Response.StatusCode = StatusCodes.Status404NotFound;
            return;
        }

        context.Response.ContentType = ContentTypes.TryGetContentType(target, out var type)
            ? type
            : "application/octet-stream";
        context.Response.Headers.ContentDisposition = "inline";
        context.Response.Headers.CacheControl = "no-store";

        // The page asks first whether the backdrop is a film, which it cannot tell from an address
        // that carries no extension; that question wants the headers alone.
        if (HttpMethods.IsHead(context.Request.Method))
        {
            context.Response.ContentLength = new FileInfo(target).Length;
            return;
        }

        await context.Response.SendFileAsync(target);
    }

    private static async Task ServeAppIconAsync(HttpContext context)
    {
        var info = IconFiles.Value.GetFileInfo("icon.png");
        if (!info.Exists || info.IsDirectory)
        {
            context.Response.StatusCode = StatusCodes.Status404NotFound;
            return;
        }

        context.Response.ContentType = "image/png";
        context.Response.Headers.CacheControl = "public, max-age=86400";
        await using var stream = info.CreateReadStream();
        await stream.CopyToAsync(context.Response.Body);
    }

    private async Task ServeStaticAsync(HttpContext context, string relative)
    {
        if (relative.Contains("..", StringComparison.Ordinal) || Files is null)
        {
            context.Response.StatusCode = StatusCodes.Status404NotFound;
            return;
        }

        var info = Files.GetFileInfo(relative);
        if (!info.Exists || info.IsDirectory)
        {
            context.Response.StatusCode = StatusCodes.Status404NotFound;
            return;
        }

        context.Response.ContentType = ContentTypes.TryGetContentType(info.Name, out var type)
            ? type
            : "application/octet-stream";
        context.Response.Headers.CacheControl = relative == "share.html"
            ? "no-cache"
            : "public, max-age=31536000, immutable";

        await using var stream = info.CreateReadStream();
        await stream.CopyToAsync(context.Response.Body);
    }

    private static async Task WriteJsonAsync<T>(HttpContext context, T payload, JsonTypeInfo<T> typeInfo)
    {
        context.Response.ContentType = "application/json; charset=utf-8";
        await JsonSerializer.SerializeAsync(context.Response.Body, payload, typeInfo);
    }

    private static async Task WriteErrorAsync(HttpContext context, int status, string message)
    {
        context.Response.StatusCode = status;
        await WriteJsonAsync(context, new(message),
            AppJsonContext.Default.ShareWebErrorPayload);
    }

    /// <summary>
    ///     The addresses a device on the same network can reach, the one a phone is most likely to
    ///     use first. An adapter without a default gateway, or with a name that says it is a virtual
    ///     switch, is still listed but comes last: a Hyper-V, WSL or VPN address is usually reachable
    ///     only from this machine. Link-local addresses (169.254.x) are left out - they mean no DHCP
    ///     server answered, so no other device can count on them.
    /// </summary>
    private static IEnumerable<string> LanAddresses() =>
        Candidates()
            .OrderByDescending(candidate => candidate.Rank)
            .ThenBy(candidate => candidate.Address, StringComparer.Ordinal)
            .Select(candidate => candidate.Address)
            .Distinct();

    /// <summary>
    ///     The address to put in the QR code: the best one an adapter that is not a virtual switch
    ///     offered, or null when this machine has no network another device could join.
    /// </summary>
    public string? ReachableUrl()
    {
        if (!Running)
            return null;

        var address = Candidates()
            .Where(candidate => !candidate.Virtual)
            .OrderByDescending(candidate => candidate.Rank)
            .Select(candidate => candidate.Address)
            .FirstOrDefault();

        return address is null ? null : $"{(Secure ? "https" : "http")}://{address}:{Port}/";
    }

    private readonly record struct Candidate(string Address, int Rank, bool Virtual);

    private static IEnumerable<Candidate> Candidates()
    {
        foreach (var nic in NetworkInterface.GetAllNetworkInterfaces())
        {
            if (nic.OperationalStatus != OperationalStatus.Up ||
                nic.NetworkInterfaceType is NetworkInterfaceType.Loopback or NetworkInterfaceType.Tunnel)
                continue;

            var properties = nic.GetIPProperties();
            var gateway = properties.GatewayAddresses.Any(entry =>
                entry.Address.AddressFamily == AddressFamily.InterNetwork &&
                !entry.Address.Equals(IPAddress.Any));
            var virtualAdapter = IsVirtual(nic);

            foreach (var unicast in properties.UnicastAddresses)
            {
                var address = unicast.Address;
                if (address.AddressFamily != AddressFamily.InterNetwork || IPAddress.IsLoopback(address))
                    continue;

                // 169.254/16: the adapter asked for an address and nothing answered.
                if (address.GetAddressBytes() is [169, 254, _, _])
                    continue;

                var rank = 0;
                if (gateway)
                    rank += 30;
                rank += nic.NetworkInterfaceType switch
                {
                    NetworkInterfaceType.Wireless80211 => 20,
                    NetworkInterfaceType.Ethernet or NetworkInterfaceType.GigabitEthernet => 15,
                    _ => 0
                };
                if (virtualAdapter)
                    rank -= 40;

                yield return new Candidate(address.ToString(), rank, virtualAdapter);
            }
        }
    }

    /// <summary>
    ///     Whether an adapter is a virtual switch rather than hardware a phone could also join:
    ///     Hyper-V, WSL, Docker, the VM players, VPN tunnels and the like say so in their name.
    /// </summary>
    private static bool IsVirtual(NetworkInterface nic)
    {
        var text = $"{nic.Name} {nic.Description}";
        string[] markers =
        [
            "virtual", "hyper-v", "vethernet", "wsl", "docker", "vmware", "virtualbox", "vbox",
            "tap-", "tap adapter", "tailscale", "zerotier", "wireguard", "openvpn", "vpn",
            "hamachi", "radmin", "bluetooth"
        ];

        return markers.Any(marker => text.Contains(marker, StringComparison.OrdinalIgnoreCase));
    }
}