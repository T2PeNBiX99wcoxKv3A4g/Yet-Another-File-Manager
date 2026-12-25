using System.Formats.Cbor;
using System.Globalization;
using System.Security;
using System.Security.Cryptography;
using System.Text;
using Photino.NET;
using PhotinoNetUtils.Hosting;
using PhotinoNetUtils.Hosting.Listing;
using Serilog;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The data the page asks for over <c>yafm://app/data/…</c>: folder pages, the gallery, the
///     history and recycle lists, thumbnails, PDF pages, media and 3D models with their metadata.
///     Each route answers with the bytes it was asked for, so the page reads most content without a
///     second server or port; the native video stream is the exception and runs on its own
///     tokenized loopback server.
/// </summary>
internal static class DataPlane
{
    /// <summary>Where the interface reaches the data plane: the scheme in a release, a prefix in debug.</summary>
    public static string DataUrl { get; set; } = $"{WindowManager.AppScheme}://app/data";

    private const ushort HistoryKind = 1;
    private const ushort RecycleKind = 2;

    /// <summary>
    ///     The largest slice one range request is answered with. A video player asks for the piece it
    ///     is about to play, and a clamped answer is still a valid 206, so a seek never reads a whole
    ///     film into the managed heap.
    /// </summary>
    private const long MaxRangeBytes = 8 * 1024 * 1024;
    private const int MaxGlbCacheEntries = 8;
    private const long MaxGlbCacheBytes = 64L * 1024 * 1024;

    private static readonly object GlbCacheLock = new();
    private static readonly Dictionary<string, GlbCacheEntry> GlbCache = new(StringComparer.OrdinalIgnoreCase);
    private static long _glbSequence;
    private static long _listRequests;

    /// <summary>Answers one route; the path is <c>/data/…</c> as the page asked for it.</summary>
    public static async Task<PhotinoResourceResponse> HandleAsync(string path, string query, string? requestHeaders)
    {
        var route = path.StartsWith("/data/", StringComparison.Ordinal) ? path[6..] : "";
        var values = QueryValues.Parse(query);
        var request = QueryValues.ParseHeaders(requestHeaders);

        try
        {
            return route switch
            {
                "list" => await ListAsync(values, request),
                "gallery" => await GalleryAsync(values),
                "measure" => Measure(values),
                "encrypted" => Encrypted(values),
                "history" => History(),
                "visits" => await VisitsAsync(),
                "recycle" => await RecycleAsync(values, request),
                "thumb" => await ThumbnailAsync(values),
                "pdf" => await PdfAsync(values),
                "media" => await MediaAsync(values, request),
                "model" => await ModelAsync(values, request),
                "modelinfo" => await ModelInfoAsync(values),
                "live" => await LiveAsync(),
                _ => SchemeServer.Error(404, "Not Found")
            };
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Data request /{Route} failed", route);
            return SchemeServer.Error(500, "Internal Server Error");
        }
    }

    /// <summary>One page of a folder, as the columnar block the window decodes in place.</summary>
    private static async Task<PhotinoResourceResponse> ListAsync(QueryValues query, QueryValues request)
    {
        var path = query["path"];

        if (path.Length == 0)
            return SchemeServer.Error(400, "Bad Request");

        var from = Math.Max(0, query.Number("from", 0));
        var count = Math.Clamp(query.Number("count", 400), 0, 100_000);
        var sort = query["sort"] is { Length: > 0 } value ? value : "name";
        var descending = string.Equals(query["dir"], "desc", StringComparison.OrdinalIgnoreCase);

        try
        {
            var requestId = Perf.Enabled ? Interlocked.Increment(ref _listRequests) : 0;
            var page = await ListingPages.Instance.ReadEncodedAsync(path, sort, descending, from, count,
                CancellationToken.None, requestId);

            var headers = $"Cache-Control: no-cache\r\nETag: {page.ETag}\r\n{ListingFormat.TotalHeader}: {page.Total}" +
                          $"\r\nX-Listing-Signature: {page.Signature:x8}";

            // Every page and sort carries a tag over the content signature, order and range, so a
            // conditional request can be answered without a body at all.
            if (request["If-None-Match"].Contains(page.ETag, StringComparison.Ordinal))
                return new PhotinoResourceResponse { StatusCode = 304, Headers = headers };

            var block = page.Bytes;
            var text = string.Equals(query["format"], "text", StringComparison.OrdinalIgnoreCase)
                ? ListingFormat.Dump(block, page.Total)
                : "";

            return Text(query, text, ListingFormat.ContentType, block, headers);
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not list {Path} for the data plane", path);
            return SchemeServer.Error(404, "Not Found");
        }
    }

    /// <summary>The visited places, newest first, as compact CBOR instead of JSON.</summary>
    private static async Task<PhotinoResourceResponse> VisitsAsync()
    {
        var entries = await HistoryService.Instance.VisitsAsync();

        var writer = new CborWriter();
        writer.WriteStartArray(entries.Count);

        foreach (var entry in entries)
        {
            writer.WriteStartArray(4);
            writer.WriteTextString(entry.Path);
            writer.WriteTextString(entry.Name);
            writer.WriteBoolean(entry.IsDirectory);
            writer.WriteInt64(entry.At);
            writer.WriteEndArray();
        }

        writer.WriteEndArray();
        return Cbor(writer.Encode());
    }

    /// <summary>The sizes and counts a <c>fs.measure</c> ping announced, fetched by the page.</summary>
    private static PhotinoResourceResponse Measure(QueryValues query)
    {
        var path = query["path"];

        if (path.Length == 0)
            return SchemeServer.Error(400, "Bad Request");

        var (sizes, counts) = FolderMeasureService.Instance.Latest(path);

        var writer = new CborWriter();
        writer.WriteStartMap(2);
        writer.WriteTextString("sizes");
        WriteNumberMap(writer, sizes);
        writer.WriteTextString("counts");
        WriteNumberMap(writer, counts);
        writer.WriteEndMap();

        return Cbor(writer.Encode());
    }

    /// <summary>The lock answers a <c>fs.archive.encrypted</c> ping announced, fetched by the page.</summary>
    private static PhotinoResourceResponse Encrypted(QueryValues query)
    {
        var path = query["path"];

        if (path.Length == 0)
            return SchemeServer.Error(400, "Bad Request");

        var encrypted = ArchiveEncryptionService.Encrypted(path);

        var writer = new CborWriter();
        writer.WriteStartMap(1);
        writer.WriteTextString("encrypted");
        writer.WriteStartMap(encrypted.Count);

        foreach (var (name, value) in encrypted)
        {
            writer.WriteTextString(name);
            writer.WriteBoolean(value);
        }

        writer.WriteEndMap();
        writer.WriteEndMap();
        return Cbor(writer.Encode());
    }

    private static void WriteNumberMap(CborWriter writer, Dictionary<string, long> values)
    {
        writer.WriteStartMap(values.Count);

        foreach (var (name, value) in values)
        {
            writer.WriteTextString(name);
            writer.WriteInt64(value);
        }

        writer.WriteEndMap();
    }

    /// <summary>The picture wall's pages; a scan spans folders, so its names are complete paths.</summary>
    private static async Task<PhotinoResourceResponse> GalleryAsync(QueryValues query)
    {
        var offset = Math.Max(0, query.Number("offset", 0));
        var count = Math.Clamp(query.Number("count", 150), 1, 2_000);
        var refresh = query["refresh"] == "1";

        var (entries, total) = await Gallery.Instance.PageAsync(offset, count, refresh);

        var page = entries
            .Select(entry => new ListingEntry(entry.Path, entry.Size, entry.Modified, entry.Modified,
                false, false, false))
            .ToArray();

        var block = ListingFormat.Encode(page, "", absoluteNames: true);
        var headers = $"Cache-Control: no-cache\r\n{ListingFormat.TotalHeader}: {total}";
        var text = string.Equals(query["format"], "text", StringComparison.OrdinalIgnoreCase)
            ? ListingFormat.Dump(block, total)
            : "";

        return Text(query, text, ListingFormat.ContentType, block, headers);
    }

    /// <summary>The undo history, as a block so a once-a-second refresh parses no objects.</summary>
    private static PhotinoResourceResponse History()
    {
        var block = new DataBlock(HistoryKind)
            .Text("label")
            .Text("paths")
            .Number("id")
            .Number("at")
            .Number("applied")
            .Number("restorable");

        foreach (var entry in FileHistory.Instance.List().Entries)
            block.Row(
                [entry.Label, string.Join('\u001f', entry.Paths)],
                entry.Id,
                entry.At,
                entry.Applied ? 1 : 0,
                entry.Restorable ? 1 : 0);

        return Block(block);
    }

    /// <summary>The recycle bin, including the leftovers only an elevated run can see.</summary>
    private static async Task<PhotinoResourceResponse> RecycleAsync(QueryValues query, QueryValues request)
    {
        var mode = query["mode"].Trim().ToLowerInvariant() switch
        {
            "all" => RecycleListing.AllAccounts,
            "orphans" => RecycleListing.Orphans,
            "current" => RecycleListing.Current,
            _ => query["orphans"] == "1" ? RecycleListing.Orphans : RecycleListing.Current
        };
        var etag = RecycleBin.IsWatching ? $"\"r{RecycleBin.Version}-{mode}\"" : null;

        if (etag is not null && request["If-None-Match"].Contains(etag, StringComparison.Ordinal))
            return new PhotinoResourceResponse
            {
                StatusCode = 304,
                Headers = $"ETag: {etag}\r\nCache-Control: no-cache"
            };

        var entries = await RecycleBin.ListAsync(mode, CancellationToken.None);

        var block = new DataBlock(RecycleKind)
            .Text("id")
            .Text("name")
            .Text("originalPath")
            .Text("owner")
            .Text("contentPath")
            .Text("ownerName")
            .Number("size")
            .Number("deleted")
            .Number("isDirectory")
            .Number("isOrphan")
            .Number("hasContent")
            .Number("removable")
            .Number("isHidden");

        foreach (var entry in entries)
            block.Row(
                [
                    entry.Id,
                    entry.Name,
                    entry.OriginalPath,
                    entry.Owner ?? "",
                    entry.ContentPath,
                    entry.OwnerName ?? ""
                ],
                entry.Size,
                entry.Deleted,
                entry.IsDirectory ? 1 : 0,
                entry.IsOrphan ? 1 : 0,
                entry.HasContent ? 1 : 0,
                entry.Removable ? 1 : 0,
                entry.IsHidden ? 1 : 0);

        return Block(block, etag is null ? null : $"ETag: {etag}");
    }

    /// <summary>A backend image thumbnail as WebP or a video frame as PNG; cached by its ETag.</summary>
    private static async Task<PhotinoResourceResponse> ThumbnailAsync(QueryValues query)
    {
        var path = query["path"];

        if (path.Length == 0)
            return SchemeServer.Error(404, "Not Found");

        // The details pane asks for a 1024px preview; the native decoders cap at the same size.
        var size = Math.Clamp(query.Number("size", 128), 32, 1024);
        var content = await Thumbnails.GetContentAsync(path, size, query["v"], CancellationToken.None);

        return content is null
            ? SchemeServer.Error(404, "Not Found")
            : Bytes(content.Bytes, Thumbnails.ContentTypeOf(path), TimeSpan.FromDays(30), content.ETag);
    }

    /// <summary>A PDF's first page, rendered by the isolated helper that owns PDFium.</summary>
    private static async Task<PhotinoResourceResponse> PdfAsync(QueryValues query)
    {
        var content = await Thumbnails.PdfContentAsync(query["path"], query["v"], CancellationToken.None);

        return content is null
            ? SchemeServer.Error(404, "Not Found")
            : Bytes(content.Bytes, "image/png", TimeSpan.FromDays(1), content.ETag);
    }

    /// <summary>The loopback HTTP base of the native video server, started on first use.</summary>
    private static async Task<PhotinoResourceResponse> LiveAsync()
    {
        var url = await LiveMediaServer.EnsureStartedAsync();
        return SchemeServer.Text($"{{\"url\":\"{url}\"}}", "application/json; charset=utf-8");
    }

    /// <summary>A video or audio file, answered in byte ranges so seeking works.</summary>
    private static async Task<PhotinoResourceResponse> MediaAsync(QueryValues query, QueryValues request)
    {
        var path = query["path"];

        if (path.Length == 0 || !File.Exists(path))
            return SchemeServer.Error(404, "Not Found");

        return await FileRangeAsync(path, MediaType(path, query["ext"]), request["Range"]);
    }

    /// <summary>
    ///     A model file or a sidecar resource beside it, answered in byte ranges so loaders can read
    ///     large GLB/GLTF files and the textures and buffers they reference.
    /// </summary>
    private static async Task<PhotinoResourceResponse> ModelAsync(QueryValues query, QueryValues request)
    {
        var modelPath = query["path"];
        if (modelPath.Length == 0)
            return SchemeServer.Error(400, "Bad Request");

        var resource = query["resource"];
        string target;

        if (resource.Length == 0)
        {
            target = modelPath;
        }
        else
        {
            if (Path.IsPathRooted(resource))
                return SchemeServer.Error(400, "Bad Request");

            try
            {
                var directory = Path.GetDirectoryName(Path.GetFullPath(modelPath));
                if (string.IsNullOrEmpty(directory))
                    return SchemeServer.Error(400, "Bad Request");

                target = Path.GetFullPath(Path.Combine(directory, resource));
                var relative = Path.GetRelativePath(directory, target);

                if (relative == ".." ||
                    relative.StartsWith(".." + Path.DirectorySeparatorChar, StringComparison.Ordinal) ||
                    Path.IsPathRooted(relative))
                    return SchemeServer.Error(400, "Bad Request");
            }
            catch (Exception ex) when (ex is ArgumentException or NotSupportedException or PathTooLongException
                                           or IOException or SecurityException)
            {
                return SchemeServer.Error(400, "Bad Request");
            }
        }

        if (!File.Exists(target))
            return SchemeServer.Error(404, "Not Found");

        if (resource.Length == 0 && string.Equals(query["format"], "glb", StringComparison.OrdinalIgnoreCase))
        {
            var glb = await ConvertGlbAsync(target);
            return glb is null
                ? SchemeServer.Error(415, "Unsupported Media Type")
                : new PhotinoResourceResponse
                {
                    StatusCode = 200,
                    Headers = $"Content-Type: model/gltf-binary\r\nCache-Control: no-store\r\n" +
                              $"Content-Length: {glb.Length}",
                    Body = new MemoryStream(glb)
                };
        }

        return await FileRangeAsync(target, ModelType(target), request["Range"], allowOrigin: true);
    }

    /// <summary>
    ///     The converted GLB of a model, reusing one in-memory result per path while its length and
    ///     modification time stay unchanged; concurrent requests share the conversion.
    /// </summary>
    private static Task<byte[]?> ConvertGlbAsync(string path)
    {
        var info = new FileInfo(path);
        var length = info.Length;
        var ticks = info.LastWriteTimeUtc.Ticks;

        lock (GlbCacheLock)
        {
            if (GlbCache.TryGetValue(path, out var cached) && cached.Length == length &&
                cached.ModifiedTicks == ticks)
                return cached.Conversion;

            var entry = new GlbCacheEntry { Length = length, ModifiedTicks = ticks, Sequence = ++_glbSequence };
            entry.Conversion = Task.Run(() =>
            {
                var bytes = RustNative.ModelGlb(path);
                if (bytes is not null)
                {
                    lock (GlbCacheLock)
                        entry.Bytes = bytes;
                }

                return bytes;
            });
            GlbCache[path] = entry;
            TrimGlbCache();
            return entry.Conversion;
        }
    }

    private static void TrimGlbCache()
    {
        while (GlbCache.Count > MaxGlbCacheEntries)
        {
            var oldest = GlbCache.MinBy(pair => pair.Value.Sequence);

            if (oldest.Key is null)
                break;

            GlbCache.Remove(oldest.Key);
        }

        while (GlbCache.Count > 1 &&
               GlbCache.Values.Sum(entry => (long)(entry.Bytes?.Length ?? 0)) > MaxGlbCacheBytes)
        {
            var oldest = GlbCache.Where(pair => pair.Value.Bytes is not null)
                .MinBy(pair => pair.Value.Sequence);

            if (oldest.Key is null)
                break;

            GlbCache.Remove(oldest.Key);
        }
    }

    private sealed class GlbCacheEntry
    {
        public long Length { get; init; }
        public long ModifiedTicks { get; init; }
        public long Sequence { get; init; }
        public Task<byte[]?> Conversion { get; set; } = null!;
        public byte[]? Bytes { get; set; }
    }

    /// <summary>A model's metadata as UTF-8 JSON, probed by the native model engine.</summary>
    private static async Task<PhotinoResourceResponse> ModelInfoAsync(QueryValues query)
    {
        var path = query["path"];
        if (path.Length == 0)
            return SchemeServer.Error(400, "Bad Request");

        if (!File.Exists(path))
            return SchemeServer.Error(404, "Not Found");

        var probe = await Task.Run(() => RustNative.ModelProbe(path));
        return probe is null
            ? SchemeServer.Error(415, "Unsupported Media Type")
            : SchemeServer.Text(probe, "application/json; charset=utf-8");
    }

    /// <summary>
    ///     A file answered whole or in byte ranges. Each slice is requested again by the player, so
    ///     caching a partial answer under the URL without a range key would let the web view hand
    ///     the first slice to a later seek and stall playback part way through the file.
    /// </summary>
    private static async Task<PhotinoResourceResponse> FileRangeAsync(string path, string type, string rangeHeader,
        bool allowOrigin = false)
    {
        var length = new FileInfo(path).Length;
        var headers = $"Content-Type: {type}\r\nCache-Control: no-store\r\nAccept-Ranges: bytes" +
                      (allowOrigin ? "\r\nAccess-Control-Allow-Origin: *" : "");

        if (RangeOf(rangeHeader, length) is not { } range)
            return new PhotinoResourceResponse
            {
                Headers = $"{headers}\r\nContent-Length: {length}",
                FilePath = path
            };

        if (range.End < range.Start)
            return new PhotinoResourceResponse
            {
                StatusCode = 416,
                Headers = $"{headers}\r\nContent-Range: bytes */{length}\r\nContent-Length: 0"
            };

        var start = range.Start;
        var end = range.End;

        // A suffix range asks for the end of the file, so a clamped suffix slice has to stay at
        // the end too; anchoring it at the start would cut off the tail the player was looking for.
        if (end - start + 1 > MaxRangeBytes)
        {
            if (range.Tail)
                start = end - MaxRangeBytes + 1;
            else
                end = start + MaxRangeBytes - 1;
        }

        var count = (int)(end - start + 1);
        var bytes = new byte[count];

        // A slice can be several megabytes; reading it asynchronously keeps a request thread free
        // while the disk or network fills the buffer.
        await using (var stream = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.Read, 4096,
                         FileOptions.Asynchronous | FileOptions.SequentialScan))
        {
            stream.Seek(start, SeekOrigin.Begin);
            await stream.ReadExactlyAsync(bytes);
        }

        return new PhotinoResourceResponse
        {
            StatusCode = 206,
            Headers =
                $"{headers}\r\nContent-Range: bytes {start}-{end}/{length}\r\nContent-Length: {count}",
            Body = new MemoryStream(bytes)
        };
    }

    /// <summary>The bytes of a route, or its readable form when <c>format=text</c> is asked for.</summary>
    private static PhotinoResourceResponse Text(QueryValues query, string text, string contentType, byte[] bytes,
        string headers) =>
        string.Equals(query["format"], "text", StringComparison.OrdinalIgnoreCase)
            ? new PhotinoResourceResponse
            {
                Headers = $"Content-Type: text/plain; charset=utf-8\r\n{headers}",
                Body = new MemoryStream(Encoding.UTF8.GetBytes(text))
            }
            : new PhotinoResourceResponse
            {
                Headers = $"Content-Type: {contentType}\r\n{headers}",
                Body = new MemoryStream(bytes)
            };

    /// <summary>A CBOR body, the compact form the data routes answer with.</summary>
    private static PhotinoResourceResponse Cbor(byte[] bytes) =>
        new()
        {
            Headers = "Content-Type: application/cbor\r\nCache-Control: no-cache",
            Body = new MemoryStream(bytes)
        };

    private static PhotinoResourceResponse Block(DataBlock block, string? extraHeaders = null)
    {
        var body = block.Build();

        return new PhotinoResourceResponse
        {
            Headers = $"Content-Type: {DataBlock.ContentType}\r\nCache-Control: no-cache\r\n" +
                      $"{DataBlock.TotalHeader}: {block.Count.ToString(CultureInfo.InvariantCulture)}" +
                      (extraHeaders is null ? "" : $"\r\n{extraHeaders}"),
            Body = new MemoryStream(body)
        };
    }

    private static PhotinoResourceResponse Bytes(byte[] bytes, string contentType, TimeSpan maxAge,
        string? etag = null) =>
        new()
        {
            Headers = $"Content-Type: {contentType}\r\n" +
                      $"Cache-Control: public, max-age={(long)maxAge.TotalSeconds}\r\n" +
                      $"ETag: {etag ?? ETag(bytes)}\r\nContent-Length: {bytes.Length}",
            Body = new MemoryStream(bytes)
        };

    /// <summary>A quoted ETag derived from the bytes; stable until the bytes change.</summary>
    private static string ETag(ReadOnlySpan<byte> bytes) =>
        $"\"{Convert.ToHexString(SHA256.HashData(bytes)[..8]).ToLowerInvariant()}\"";

    /// <summary>
    ///     One <c>bytes=…</c> range. No header, or one this build cannot read, means the whole file;
    ///     a start past the end is the unsatisfiable range that is answered with 416.
    /// </summary>
    private static (long Start, long End, bool Tail)? RangeOf(string value, long length)
    {
        if (!value.StartsWith("bytes=", StringComparison.OrdinalIgnoreCase))
            return null;

        var spec = value[6..].Split(',')[0].Trim();
        var dash = spec.IndexOf('-');

        if (dash < 0)
            return null;

        var startText = spec[..dash];
        var endText = spec[(dash + 1)..];

        if (startText.Length == 0)
        {
            // A suffix range asks for the last N bytes.
            if (!long.TryParse(endText, NumberStyles.None, CultureInfo.InvariantCulture, out var suffix) ||
                suffix <= 0)
                return null;

            return (Math.Max(0, length - suffix), length - 1, true);
        }

        if (!long.TryParse(startText, NumberStyles.None, CultureInfo.InvariantCulture, out var start))
            return null;

        if (start >= length)
            return (start, start - 1, false);

        var end = endText.Length > 0 &&
                  long.TryParse(endText, NumberStyles.None, CultureInfo.InvariantCulture, out var parsed)
            ? Math.Min(parsed, length - 1)
            : length - 1;

        return end < start ? null : (start, end, false);
    }

    private static string MediaType(string path, string extension)
    {
        var hint = extension.TrimStart('.').ToLowerInvariant();
        var ext = hint.Length > 0 ? $".{hint}" : Path.GetExtension(path).ToLowerInvariant();

        return TypeOf(ext) ?? "application/octet-stream";
    }

    /// <summary>The media type of a model or its sidecar resources: meshes, glTF buffers and textures.</summary>
    private static string ModelType(string path) => Path.GetExtension(path).ToLowerInvariant() switch
    {
        ".glb" => "model/gltf-binary",
        ".gltf" => "model/gltf+json",
        ".obj" or ".mtl" => "text/plain",
        ".stl" => "model/stl",
        _ => TypeOf(Path.GetExtension(path)) ?? "application/octet-stream"
    };

    private static string? TypeOf(string extension) => extension.ToLowerInvariant() switch
    {
        ".mp4" or ".m4v" => "video/mp4",
        ".webm" => "video/webm",
        ".mkv" => "video/x-matroska",
        ".mov" => "video/quicktime",
        ".avi" => "video/x-msvideo",
        ".wmv" => "video/x-ms-wmv",
        ".mp3" => "audio/mpeg",
        ".m4a" => "audio/mp4",
        ".wav" => "audio/wav",
        ".flac" => "audio/flac",
        ".ogg" or ".oga" => "audio/ogg",
        ".aac" => "audio/aac",
        ".png" => "image/png",
        ".jpg" or ".jpeg" or ".jpe" or ".jfif" => "image/jpeg",
        ".gif" => "image/gif",
        ".webp" => "image/webp",
        ".bmp" => "image/bmp",
        ".apng" => "image/apng",
        ".avif" => "image/avif",
        ".ico" => "image/x-icon",
        ".svg" => "image/svg+xml",
        _ => null
    };

    /// <summary>The query and header values one request carries, decoded once.</summary>
    private sealed class QueryValues
    {
        private readonly Dictionary<string, string> _values;

        private QueryValues(Dictionary<string, string> values) => _values = values;

        public string this[string name] => _values.GetValueOrDefault(name) ?? "";

        public int Number(string name, int fallback) =>
            int.TryParse(this[name], NumberStyles.Integer, CultureInfo.InvariantCulture, out var value)
                ? value
                : fallback;

        public static QueryValues Parse(string query)
        {
            var values = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

            foreach (var pair in query.TrimStart('?').Split('&', StringSplitOptions.RemoveEmptyEntries))
            {
                var equals = pair.IndexOf('=');
                var name = Decode(equals < 0 ? pair : pair[..equals]);
                values[name] = equals < 0 ? "" : Decode(pair[(equals + 1)..]);
            }

            return new QueryValues(values);
        }

        public static QueryValues ParseHeaders(string? text)
        {
            var values = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

            // The Windows native side joins the headers with the characters \r\n instead of a real
            // line break; normalizing both forms lets one parser read either spelling.
            foreach (var line in (text ?? "").Replace("\\r\\n", "\r\n", StringComparison.Ordinal)
                         .Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
            {
                var colon = line.IndexOf(':');

                if (colon > 0)
                    values[line[..colon].Trim()] = line[(colon + 1)..].Trim();
            }

            return new QueryValues(values);
        }

        /// <summary>Query strings write a space as "+"; a path may contain one.</summary>
        private static string Decode(string value) => Uri.UnescapeDataString(value.Replace('+', ' '));
    }
}
