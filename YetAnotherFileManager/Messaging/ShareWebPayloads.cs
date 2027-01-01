namespace YetAnotherFileManager.Messaging;

// The browser-facing share page is a small React app, so its data is JSON rather than server-
// rendered HTML. These shapes are source-generated like the rest of the app's JSON.

/// <summary>Body for <c>/api/config</c>: the bits the share page uses for its header and theme.</summary>
internal sealed record ShareWebConfigPayload(
    string App,
    string Device,
    string? Accent,
    string? Secondary,
    string Version,
    string Language);

/// <summary>
///     Body for <c>/api/appearance</c>: the backdrop the approved page may draw. A local file is
///     only named as <c>file</c>, never by its path, so a visitor cannot learn where on this machine
///     the picture lives; the page then asks <c>/api/wallpaper</c> for the picture itself.
/// </summary>
internal sealed record ShareWebAppearancePayload(
    string Kind,
    string? Source,
    string? Url,
    int Blur,
    int Saturation,
    int Brightness);

/// <summary>One web-shared folder in the browser page's list.</summary>
internal sealed record ShareWebShare(string Id, string Name);

/// <summary>Body for <c>/api/shares</c>.</summary>
internal sealed record ShareWebSharesPayload(IReadOnlyList<ShareWebShare> Shares);

/// <summary>One row in a browser folder listing.</summary>
internal sealed record ShareWebEntry(
    string Name,
    bool IsDirectory,
    long Size,
    long Modified,
    long Created,
    string Path);

/// <summary>Body for <c>/api/browse</c>: one folder and its breadcrumb parent.</summary>
internal sealed record ShareWebListingPayload(
    string Id,
    string Name,
    string Path,
    string? Parent,
    IReadOnlyList<ShareWebEntry> Entries);

/// <summary>Body for <c>/api/upload</c>: how many files were written.</summary>
internal sealed record ShareWebUploadPayload(int Saved);

/// <summary>Payload for <c>/api/text</c>: the name and text of a new text file.</summary>
internal sealed record ShareWebTextRequest(string? Name, string? Content);

/// <summary>Body for <c>/api/text</c>: the file name that was written.</summary>
internal sealed record ShareWebTextPayload(string Name);

/// <summary>Body for a failed browser request.</summary>
internal sealed record ShareWebErrorPayload(string Error);
/// <summary>Body for <c>/api/access/state</c>: what the browser page should show.</summary>
internal sealed record ShareWebAccessPayload(
    string State,
    string? Device,
    long? ExpiresAt,
    int? RetryAfter,
    bool HasPassword,
    string? Salt,
    string? Nonce,
    int ApprovalMinutes,
    int DenialSeconds,
    int Iterations);
