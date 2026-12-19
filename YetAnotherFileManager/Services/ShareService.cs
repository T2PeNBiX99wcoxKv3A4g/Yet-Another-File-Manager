using System.Collections.Concurrent;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Messaging;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Security;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Coordinates local shares, the web file server and the encrypted peer sessions: pairing,
///     discovery, remote listings and downloads. The wire protocol is shared with
///     <see cref="SharePeerServer" /> and <see cref="SharePeerClient" />.
/// </summary>
[Singleton]
internal partial class ShareService
{
    private static readonly TimeSpan CatalogFreshFor = TimeSpan.FromSeconds(20);
    private static readonly TimeSpan BrowseTimeout = TimeSpan.FromSeconds(45);

    private readonly ConcurrentDictionary<string, (IReadOnlyList<ShareRemoteEntry> Shares, long At)> _catalogs =
        new(StringComparer.Ordinal);

    private readonly Lock _incomingLock = new();
    private readonly SemaphoreSlim _outgoing = new(1, 1);

    private readonly ConcurrentDictionary<string, long> _refreshing = new(StringComparer.Ordinal);
    private IncomingPairing? _incoming;
    private string _published = "";

    private ShareService()
    {
    }

    /// <summary>Reads the stored shares and peers and starts discovery, the listener and the web server.</summary>
    public async Task InitializeAsync()
    {
        // An isolated profile never opens listeners, discovery or the web share server.
        if (!ProfileMode.AllowsNetworkListeners(ProfileMode.IsIsolated))
            return;

        await ShareStore.Instance.InitializeAsync();
        await SharePeerStore.Instance.InitializeAsync();
        await ShareDeviceStore.Instance.InitializeAsync();
        await SharePasswordStore.Instance.InitializeAsync();

        ShareDiscovery.Instance.Apply(true, ShareIdentity.Instance.DeviceName);
        SharePeerServer.Instance.Apply(true);
        await WebShareServer.Instance.ApplyAsync();
        await PushPeersAsync();

        // A paired device can add or remove a share while staying online, so its catalogue is
        // refreshed now and then; PeersSnapshot only asks again once the cached copy is stale.
        _ = Task.Run(async () =>
        {
            while (true)
            {
                await Task.Delay(TimeSpan.FromSeconds(20));

                foreach (var peer in SharePeerStore.Instance.All)
                    await RefreshCatalogAsync(peer, false);
            }
        });
    }

    [NativeMessage("share.list")]
    private NativeResponse List(NativeContext context) => context.Reply("share.list.result", ListPayload());

    private static ShareListPayload ListPayload() =>
        new(ShareStore.Instance.All, WebShareServer.Instance.Running, WebShareServer.Instance.Port,
            WebShareServer.Instance.Urls(), WebShareServer.Instance.ReachableUrl(), ShareIdentity.Instance.Id,
            ShareIdentity.Instance.DeviceName, ShareIdentity.Instance.Fingerprint);

    [NativeMessage("share.add")]

    private async Task<NativeResponse?> AddAsync(NativeContext context)
    {
        var request = context.Payload<ShareAddRequest>();
        var path = request?.Path?.Trim() ?? "";

        if (path.Length == 0 || !Directory.Exists(path))
            return context.Fail("share.add.result", Localization.Get("that_folder_does_not_exist"));

        await ShareStore.Instance.AddAsync(Path.GetFullPath(path), ShareStore.NormalizeMode(request?.Mode));
        await WebShareServer.Instance.ApplyAsync();
        await PushPeersAsync();
        return context.Reply("share.add.result", ListPayload());
    }

    [NativeMessage("share.remove")]

    private async Task<NativeResponse?> RemoveAsync(NativeContext context)
    {
        var id = context.Payload<ShareIdRequest>()?.Id ?? "";
        await ShareStore.Instance.RemoveAsync(id);
        await WebShareServer.Instance.ApplyAsync();
        await PushPeersAsync();
        return context.Reply("share.remove.result", ListPayload());
    }

    [NativeMessage("share.mode")]

    private async Task<NativeResponse?> SetModeAsync(NativeContext context)
    {
        var request = context.Payload<ShareModeRequest>();
        await ShareStore.Instance.SetModeAsync(request?.Id ?? "", ShareStore.NormalizeMode(request?.Mode));
        await WebShareServer.Instance.ApplyAsync();
        await PushPeersAsync();
        return context.Reply("share.mode.result", ListPayload());
    }

    [NativeMessage("share.peers")]

    private async Task<NativeResponse?> PeersAsync(NativeContext context)
    {
        var peers = await PeersSnapshotAsync();
        return context.Reply("share.peers.result", new SharePeersPayload(peers));
    }

    [NativeMessage("share.port")]

    private async Task<NativeResponse?> SetPortAsync(NativeContext context)
    {
        var request = context.Payload<SharePortRequest>();
        var custom = string.Equals(request?.Mode, "custom", StringComparison.OrdinalIgnoreCase);
        var port = request?.Port is >= 1 and <= 65535 ? request.Port : null;

        await SettingsService.Instance.UpdateAsync(settings => settings with
        {
            SharePortMode = custom ? "custom" : "random",
            SharePort = custom ? port : null
        });

        await WebShareServer.Instance.ApplyAsync();
        return context.Reply("share.port.result", ListPayload());
    }

    [NativeMessage("share.devices.list")]
    private async Task<NativeResponse?> DevicesAsync(NativeContext context)
    {
        if (await ShareDeviceStore.Instance.PruneAsync())
            ShareAccess.DeviceChanged();

        return context.Reply("share.devices.list.result", new ShareDevicesPayload(ShareDeviceStore.Instance.All));
    }

    [NativeMessage("share.devices.clear")]
    private async Task<NativeResponse?> ClearDevicesAsync(NativeContext context)
    {
        if (await ShareDeviceStore.Instance.ClearAsync())
            ShareAccess.DeviceChanged();

        return context.Reply("share.devices.clear.result", new ShareDevicesPayload(ShareDeviceStore.Instance.All));
    }

    [NativeMessage("share.certificate")]
    private NativeResponse Certificate(NativeContext context) =>
        context.Reply("share.certificate.result", ShareCertificate.Instance.Status());

    [NativeMessage("share.certificate.import")]
    private async Task<NativeResponse?> ImportCertificateAsync(NativeContext context)
    {
        var request = context.Payload<ShareCertificateImportRequest>();
        var path = request?.Path?.Trim() ?? "";

        if (path.Length == 0 || !File.Exists(path))
            return context.Fail("share.certificate.import.result", Localization.Get("that_file_does_not_exist"));

        try
        {
            var status = ShareCertificate.Instance.Import(path, request?.Password);
            await WebShareServer.Instance.ApplyAsync();
            return context.Reply("share.certificate.import.result", status);
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not import the certificate {Path}", path);
            return context.Fail("share.certificate.import.result",
                Localization.Get("that_certificate_could_not_be_opened"));
        }
    }

    [NativeMessage("share.certificate.reset")]
    private async Task<NativeResponse?> ResetCertificateAsync(NativeContext context)
    {
        ShareCertificate.Instance.Reset();
        await WebShareServer.Instance.ApplyAsync();
        return context.Reply("share.certificate.reset.result", ShareCertificate.Instance.Status());
    }

    [NativeMessage("share.devices.set")]
    private async Task<NativeResponse?> SetDeviceAsync(NativeContext context)
    {
        var request = context.Payload<ShareDeviceSetRequest>();
        if (request?.Id is not { Length: > 0 } id || request.State is not ("allowed" or "denied"))
            return context.Fail("share.devices.set.result", Localization.Get("the_device_is_unknown"));

        await ShareAccess.Instance.SetStateAsync(id, request.State, request.Permanent ?? false);
        return context.Reply("share.devices.set.result", new ShareDevicesPayload(ShareDeviceStore.Instance.All));
    }

    [NativeMessage("share.devices.remove")]
    private async Task<NativeResponse?> RemoveDeviceAsync(NativeContext context)
    {
        await ShareAccess.Instance.RemoveDeviceAsync(context.Payload<ShareDeviceRemoveRequest>()?.Id ?? "");
        return context.Reply("share.devices.remove.result", new ShareDevicesPayload(ShareDeviceStore.Instance.All));
    }

    [NativeMessage("share.access.status")]
    private NativeResponse AccessStatus(NativeContext context) =>
        context.Reply("share.access.status.result", new ShareAccessPasswordPayload(ShareAccess.HasPassword));

    [NativeMessage("share.access.password")]
    private async Task<NativeResponse?> SetSharePasswordAsync(NativeContext context)
    {
        var has = await ShareAccess.Instance.SetPasswordAsync(context.Payload<ShareAccessPasswordRequest>()?.Password);
        return context.Reply("share.access.password.result", new ShareAccessPasswordPayload(has));
    }

    [NativeMessage("share.peers.refresh")]

    private async Task<NativeResponse?> RefreshPeersAsync(NativeContext context)
    {
        await Task.WhenAll(SharePeerStore.Instance.All.Select(peer => RefreshCatalogAsync(peer, true)));

        await PushPeersAsync();        return context.Reply("share.peers.result", new SharePeersPayload(await PeersSnapshotAsync()));
    }

    [NativeMessage("share.peer.remove")]

    private async Task<NativeResponse?> RemovePeerAsync(NativeContext context)
    {
        await SharePeerStore.Instance.RemoveAsync(context.Payload<SharePeerRemoveRequest>()?.DeviceId ?? "");
        _catalogs.Clear();
        await PushPeersAsync();
        return context.Reply("share.peer.remove.result", new OkPayload());
    }

    // ---- pairing ------------------------------------------------------------------------------

    /// <summary>Called by the listener; shows the prompt and waits for the local user's answer.</summary>
    public async Task<bool> RequestApprovalAsync(SharePairingPrompt prompt, CancellationToken token)
    {
        var requestId = Guid.NewGuid().ToString("N");
        var decision = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);

        lock (_incomingLock)
        {
            if (_incoming is not null)
                return false;

            _incoming = new(requestId, decision);
        }

        WindowManager.Instance.ShowMainWindow();
        WindowManager.Instance.RunOnMainWindow(() => WindowManager.Instance.Notify("share.pair.request",
            new SharePairRequestPayload(requestId, prompt.DeviceId, prompt.DeviceName, prompt.Code)));

        try
        {
            return await decision.Task.WaitAsync(ShareProtocol.PairTimeout, token);
        }
        catch (Exception)
        {
            return false;
        }
        finally
        {
            lock (_incomingLock)
                if (_incoming?.RequestId == requestId)
                    _incoming = null;
        }
    }

    /// <summary>Called after either side stored a new device.</summary>
    public void OnPeerPaired(SharePeer peer)
    {
        Constants.Logger.Information("Device {Name} ({Id}) is paired for sharing", peer.Name, peer.Id);
        if (ProfileMode.IsIsolated)
            return;

        _ = RefreshCatalogAsync(peer, true);
        _ = PushPeersAsync();
    }

    [NativeMessage("share.pair.start")]

    private Task<NativeResponse?> StartPairAsync(NativeContext context)
    {
        if (!ProfileMode.AllowsNetworkListeners(ProfileMode.IsIsolated))
            return Task.FromResult<NativeResponse?>(context.Fail("share.pair.start.result",
                "Sharing is disabled in an isolated profile."));

        var request = context.Payload<SharePairStartRequest>();
        if (request is not { Host.Length: > 0, Port: > 0 })
            return Task.FromResult<NativeResponse?>(context.Fail("share.pair.start.result",
                Localization.Get("a_device_address_is_required")));

        _ = Task.Run(() => RunPairAsync(request));
        return Task.FromResult<NativeResponse?>(context.Reply("share.pair.start.result", new OkPayload()));
    }

    private async Task RunPairAsync(SharePairStartRequest request)
    {
        if (!await _outgoing.WaitAsync(0))
        {
            Push("share.pair.result", new SharePairResultPayload(false, null, null,
                Localization.Get("another_pairing_is_already_in_progress")));
            return;
        }

        try
        {
            using var cts = new CancellationTokenSource(ShareProtocol.PairTimeout + ShareProtocol.ConnectionTimeout);

            var peer = await SharePeerClient.PairAsync(request.Host, request.Port,
                (code, device) =>
                {
                    Push("share.pair.code", new SharePairCodePayload(code, device.Id, device.Name));
                    return Task.CompletedTask;
                }, cts.Token);

            await SharePeerStore.Instance.AddOrUpdateAsync(peer);
            Push("share.pair.result", new SharePairResultPayload(true, peer.Id, peer.Name, null));
            OnPeerPaired(peer);
        }
        catch (Exception ex)
        {
            Constants.Logger.Information(ex, "Pairing for sharing with {Host}:{Port} failed", request.Host, request.Port);
            Push("share.pair.result", new SharePairResultPayload(false, null, null, ex.Message));
        }
        finally
        {
            _outgoing.Release();
        }
    }

    [NativeMessage("share.pair.respond")]

    private Task<NativeResponse?> RespondAsync(NativeContext context)
    {
        var request = context.Payload<SharePairRespondRequest>();
        if (request is not { RequestId.Length: > 0 })
            return Task.FromResult<NativeResponse?>(context.Fail("share.pair.respond.result",
                Localization.Get("the_request_id_is_missing")));

        IncomingPairing? incoming;
        lock (_incomingLock)
            incoming = _incoming?.RequestId == request.RequestId ? _incoming : null;

        incoming?.Decision.TrySetResult(request.Accept);
        return Task.FromResult<NativeResponse?>(context.Reply("share.pair.respond.result", new OkPayload()));
    }

    // ---- discovery and peer list --------------------------------------------------------------

    /// <summary>Called whenever discovery sees a device appear or disappear.</summary>
    public void OnDiscoveryChanged()
    {
        if (ProfileMode.IsIsolated)
            return;

        foreach (var device in ShareDiscovery.Instance.Snapshot())
        {
            var peer = SharePeerStore.Instance.Find(device.Id);
            if (peer is not null && _refreshing.GetValueOrDefault(device.Id, 0) < Environment.TickCount64 - 15_000)
                _ = RefreshCatalogAsync(peer, false);
        }

        _ = PushPeersAsync();
    }

    private async Task<IReadOnlyList<SharePeerInfo>> PeersSnapshotAsync()
    {
        var discovered = ShareDiscovery.Instance.Snapshot().ToDictionary(device => device.Id, StringComparer.Ordinal);
        var peers = new Dictionary<string, SharePeerInfo>(StringComparer.Ordinal);
        var now = Environment.TickCount64;

        foreach (var paired in SharePeerStore.Instance.All)
        {
            discovered.TryGetValue(paired.Id, out var device);
            var hasCatalog = _catalogs.TryGetValue(paired.Id, out var catalog);
            var recent = hasCatalog && now - catalog.At < 120_000;
            var online = device is not null || recent;

            peers[paired.Id] = new()
            {
                Id = paired.Id,
                Name = paired.Name,
                Host = device?.Host ?? paired.Host,
                Port = device?.Port ?? paired.Port,
                Paired = true,
                Online = online,
                Shares = hasCatalog ? [.. catalog.Shares] : []
            };
        }

        foreach (var device in discovered.Values)
        {
            if (peers.ContainsKey(device.Id))
                continue;

            peers[device.Id] = new()
            {
                Id = device.Id,
                Name = device.Name,
                Host = device.Host,
                Port = device.Port,
                Paired = false,
                Online = true
            };
        }

        return
        [
            .. peers.Values
                .OrderByDescending(peer => peer.Paired)
                .ThenByDescending(peer => peer.Online)
                .ThenBy(peer => peer.Name, StringComparer.OrdinalIgnoreCase)
        ];
    }

    /// <summary>Fetches a paired device's share catalogue, at most once every few seconds.</summary>
    private async Task RefreshCatalogAsync(SharePeer peer, bool force)
    {
        if (ProfileMode.IsIsolated)
            return;

        var now = Environment.TickCount64;
        if (!force && _refreshing.TryGetValue(peer.Id, out var last) && now - last < CatalogFreshFor.TotalMilliseconds)
            return;

        if (!force && _catalogs.TryGetValue(peer.Id, out var cached) &&
            now - cached.At < CatalogFreshFor.TotalMilliseconds)
            return;

        _refreshing[peer.Id] = now;

        var result = await Try.Run(() => FetchCatalogAsync(peer));
        var shares = result.GetOrNull();
        if (shares is null)
            return;

        _catalogs[peer.Id] = ([.. shares], now);
        await PushPeersAsync();
    }

    private static async Task<IReadOnlyList<ShareRemoteEntry>> FetchCatalogAsync(SharePeer peer)
    {
        using var cts = new CancellationTokenSource(BrowseTimeout);
        using var session = await SharePeerClient.ConnectAsync(peer, cts.Token);

        await session.SendJsonAsync(
            new(ShareProtocol.CatalogRequest, ShareIdentity.Instance.DeviceName, []),
            AppJsonContext.Default.ShareCatalogMessage, cts.Token);

        while (true)
        {
            var plaintext = await session.ReceiveAsync(cts.Token)
                            ?? throw new ShareSecurityException("The device closed the session.");

            switch (ShareFrames.ReadType(plaintext))
            {
                case ShareProtocol.Catalog:
                    var catalog = ShareFrames.Read(plaintext, AppJsonContext.Default.ShareCatalogMessage)
                                  ?? throw new ShareSecurityException("The share list could not be read.");
                    return catalog.Shares;

                case ShareProtocol.Status:
                    var status = ShareFrames.Read(plaintext, AppJsonContext.Default.ShareStatusMessage);
                    throw new ShareSecurityException(status?.Error ?? "The device refused the request.");
            }
        }
    }

    private async Task PushPeersAsync()
    {
        var peers = await PeersSnapshotAsync();
        var signature = string.Join('\n', peers.Select(peer =>
            $"{peer.Id}|{peer.Name}|{peer.Online}|{(peer.Paired ? string.Join(',', peer.Shares.Select(share => $"{share.Id}:{share.Name}")) : "-")}"));

        if (signature == _published)
            return;

        _published = signature;

        // The list of devices and shares is fetched by the page when it hears this ping, so the
        // catalogue never travels through the window's message channel.
        Push("share.peers", new OkPayload());
    }

    private static void Push(string type, object payload) =>
        Try.Run(() =>
            {
                // A push posted before the interface is listening goes into a window with no message
                // loop behind it, which takes the process down. The interface asks for this state
                // itself when it loads, so a dropped push costs nothing.
                if (!WindowManager.Instance.IsWebViewReady)
                    return;

                WindowManager.Instance.RunOnMainWindow(() => WindowManager.Instance.Notify(type, payload));
            })
            .OnFailure(ex => Constants.Logger.Debug(ex, "Failed to push {Type}", type));

    // ---- remote browsing and download ---------------------------------------------------------

    [NativeMessage("share.browse")]

    private static Task<NativeResponse?> BrowseAsync(NativeContext context)
    {
        if (ProfileMode.IsIsolated)
            return Task.FromResult<NativeResponse?>(context.Fail("share.browse.result",
                "Sharing is disabled in an isolated profile."));

        var request = context.Payload<ShareBrowseRequest>();
        if (request is not { DeviceId.Length: > 0, ShareId.Length: > 0 })
            return Task.FromResult<NativeResponse?>(context.Fail("share.browse.result",
                Localization.Get("a_device_is_required")));

        return BrowseCoreAsync(context, request);
    }

    private static async Task<NativeResponse?> BrowseCoreAsync(NativeContext context, ShareBrowseRequest request)
    {
        var peer = SharePeerStore.Instance.Find(request.DeviceId);
        if (peer is null)
            return context.Fail("share.browse.result", Localization.Get("the_device_is_not_paired"));

        try
        {
            using var cts = new CancellationTokenSource(BrowseTimeout);
            using var session = await SharePeerClient.ConnectAsync(peer, cts.Token);

            await session.SendJsonAsync(
                new(ShareProtocol.BrowseRequest, request.ShareId,
                    SharePaths.Clean(request.Path), request.Since),
                AppJsonContext.Default.ShareBrowseRequestMessage, cts.Token);

            while (true)
            {
                var plaintext = await session.ReceiveAsync(cts.Token)
                                ?? throw new ShareSecurityException("The device closed the session.");

                switch (ShareFrames.ReadType(plaintext))
                {
                    case ShareProtocol.Browse:
                        var browse = ShareFrames.Read(plaintext, AppJsonContext.Default.ShareBrowseMessage)
                                     ?? throw new ShareSecurityException("The listing could not be read.");
                        var prefix =
                            $"yafm://share/{Uri.EscapeDataString(request.DeviceId)}/{Uri.EscapeDataString(request.ShareId)}";
                        var entries = browse.Entries.Select(entry => entry with
                        {
                            FullPath =
                            $"{prefix}/{string.Join('/', entry.FullPath.Split('/').Select(Uri.EscapeDataString))}"
                        }).ToList();

                        return context.Reply("share.browse.result",
                            new ShareBrowsePayload(request.DeviceId, request.ShareId, browse.Path, browse.Parent,
                                entries, browse.Signature, StillHolds(request.Since, browse.Signature)));

                    case ShareProtocol.FileError:
                        var error = ShareFrames.Read(plaintext, AppJsonContext.Default.ShareFileErrorMessage);
                        throw new ShareSecurityException(error?.Error ?? "The listing failed.");

                    case ShareProtocol.Status:
                        var status = ShareFrames.Read(plaintext, AppJsonContext.Default.ShareStatusMessage);
                        throw new ShareSecurityException(status?.Error ?? "The listing failed.");
                }
            }
        }
        catch (Exception ex)
        {
            return context.Fail("share.browse.result", ex.Message);
        }
    }

    [NativeMessage("share.download")]

    private static Task<NativeResponse?> DownloadAsync(NativeContext context)
    {
        if (ProfileMode.IsIsolated)
            return Task.FromResult<NativeResponse?>(context.Fail("share.download.result",
                "Sharing is disabled in an isolated profile."));

        var request = context.Payload<ShareDownloadRequest>();
        if (request is not { DeviceId.Length: > 0, ShareId.Length: > 0, Path.Length: > 0 })
            return Task.FromResult<NativeResponse?>(context.Fail("share.download.result",
                Localization.Get("a_device_share_and_file_are_required")));

        return DownloadCoreAsync(context, request);
    }

    private static async Task<NativeResponse?> DownloadCoreAsync(NativeContext context, ShareDownloadRequest request)
    {
        var peer = SharePeerStore.Instance.Find(request.DeviceId);
        if (peer is null)
            return context.Fail("share.download.result", Localization.Get("the_device_is_not_paired"));

        var destination = LocalCachePath(request);
        try
        {
            using var cts = new CancellationTokenSource(TimeSpan.FromHours(2));
            using var session = await SharePeerClient.ConnectAsync(peer, cts.Token);

            Directory.CreateDirectory(Path.GetDirectoryName(destination)!);
            await using var stream = File.Create(destination);
            long position = 0;

            while (true)
            {
                await session.SendJsonAsync(
                    new(ShareProtocol.FileRequest, request.ShareId, request.Path,
                        position, ShareProtocol.FileChunkBytes),
                    AppJsonContext.Default.ShareFileRequestMessage, cts.Token);

                var plaintext = await session.ReceiveAsync(cts.Token)
                                ?? throw new ShareSecurityException("The device closed the session.");
                var type = ShareFrames.ReadType(plaintext);

                if (type == ShareProtocol.FileError)
                {
                    var error = ShareFrames.Read(plaintext, AppJsonContext.Default.ShareFileErrorMessage);
                    throw new ShareSecurityException(error?.Error ?? "The file could not be read.");
                }

                if (type != ShareProtocol.FileChunk)
                    throw new ShareSecurityException("The device sent an unexpected file message.");

                var chunk = ShareFrames.Read(plaintext, AppJsonContext.Default.ShareFileChunkMessage)
                            ?? throw new ShareSecurityException("The file chunk could not be read.");
                var bytes = ShareCrypto.FromBase64(chunk.Data)
                            ?? throw new ShareSecurityException("The file chunk is malformed.");

                await stream.WriteAsync(bytes, cts.Token);
                position += bytes.Length;

                if (position >= chunk.Total)
                    break;
            }

            return context.Reply("share.download.result", new ShareDownloadPayload(destination, null));
        }
        catch (Exception ex)
        {
            Try.Run(() => File.Delete(destination));
            return context.Fail("share.download.result", ex.Message);
        }
    }

    private static string LocalCachePath(ShareDownloadRequest request)
    {
        var segments = SharePaths.Clean(request.Path)
            .Split('/', StringSplitOptions.RemoveEmptyEntries)
            .Select(segment => segment is "." or ".." ? "_" : segment.Replace(':', '_'));

        return Path.Combine(Constants.TempDirectory, "yafm-share", request.DeviceId, request.ShareId,
            Path.Combine(segments.ToArray()));
    }

    // ---- sessions -----------------------------------------------------------------------------

    /// <summary>Serves a paired device that opened an encrypted session to this one.</summary>
    public async Task HandleSessionAsync(ShareSecureSession session, CancellationToken token)
    {
        while (!token.IsCancellationRequested)
        {
            var plaintext = await session.ReceiveAsync(token);
            if (plaintext is null)
                return;

            var type = ShareFrames.ReadType(plaintext);

            try
            {
                switch (type)
                {
                    case ShareProtocol.CatalogRequest:
                        await session.SendJsonAsync(CatalogMessage(), AppJsonContext.Default.ShareCatalogMessage, token);
                        break;

                    case ShareProtocol.BrowseRequest:
                        await SendBrowseAsync(session,
                            ShareFrames.Read(plaintext, AppJsonContext.Default.ShareBrowseRequestMessage), token);
                        break;

                    case ShareProtocol.FileRequest:
                        await SendFileAsync(session,
                            ShareFrames.Read(plaintext, AppJsonContext.Default.ShareFileRequestMessage), token);
                        break;

                    default:
                        await session.SendJsonAsync(
                            new(ShareProtocol.Status, false, "Unsupported share message."),
                            AppJsonContext.Default.ShareStatusMessage, token);
                        break;
                }
            }
            catch (Exception ex)
            {
                await session.SendJsonAsync(
                    new(ShareProtocol.FileError, ex.Message),
                    AppJsonContext.Default.ShareFileErrorMessage, token);
            }
        }
    }

    private static ShareCatalogMessage CatalogMessage()
    {
        var shares = ShareStore.Instance.All
            .Where(share => share.Mode == "client")
            .Select(share => new ShareRemoteEntry
            {
                Id = share.Id,
                Name = share.Name,
                Mode = share.Mode
            })
            .ToArray();

        return new(ShareProtocol.Catalog, ShareIdentity.Instance.DeviceName, shares);
    }

    /// <summary>
    ///     Whether the listing the caller already holds is still the one on disk. Zero is "I have
    ///     nothing": a first look always asks for the rows.
    /// </summary>
    internal static bool StillHolds(int since, int signature) => since != 0 && since == signature;

    private static async Task SendBrowseAsync(ShareSecureSession session, ShareBrowseRequestMessage? request,
        CancellationToken token)
    {
        var share = request is null ? null : ShareStore.Instance.Find(request.ShareId);
        if (share is null || share.Mode != "client")
            throw new ShareSecurityException("That folder is not shared with the app.");

        var relative = SharePaths.Clean(request!.Path);
        var target = SharePaths.Resolve(share.Path, relative)
                     ?? throw new ShareSecurityException("That path is outside the shared folder.");

        if (!Directory.Exists(target))
            throw new ShareSecurityException("That folder no longer exists.");

        var entries = new DirectoryInfo(target).EnumerateFileSystemInfos()
            // Our own index is not the folder's content: a peer that listed it would watch the folder
            // change every time the app writes it, and would receive the database as a file.
            .Where(entry => !DirectoryIndex.IsIndexFile(entry.Name))
            .OrderByDescending(entry => entry is DirectoryInfo)
            .ThenBy(entry => entry.Name, StringComparer.OrdinalIgnoreCase)
            .Select(entry =>
            {
                var child = relative.Length == 0 ? entry.Name : $"{relative}/{entry.Name}";
                var isDirectory = entry is DirectoryInfo;

                return new FileEntry(entry.Name, child, isDirectory,
                    isDirectory ? 0 : ((FileInfo)entry).Length,
                    new DateTimeOffset(entry.LastWriteTimeUtc).ToUnixTimeMilliseconds(),
                    entry.Attributes.HasFlag(FileAttributes.Hidden)
                    || DotfileRules.IsHidden(entry.Name, DotfileRules.TreatedAsHidden),
                    entry.Attributes.HasFlag(FileAttributes.System),
                    null);
            })
            .ToArray();

        var signature = DirectoryIndex.SignatureOf(entries);

        // A folder that still holds what the other side already has is answered with its signature
        // alone: the window polls a share, and transferring the whole listing again to learn that
        // nothing moved is what made a shared folder expensive to follow.
        var unchanged = StillHolds(request.Since, signature);

        await session.SendJsonAsync(
            new(ShareProtocol.Browse, share.Id, relative, SharePaths.ParentOf(relative),
                unchanged ? [] : entries, signature),
            AppJsonContext.Default.ShareBrowseMessage, token);
    }

    private static async Task SendFileAsync(ShareSecureSession session, ShareFileRequestMessage? request,
        CancellationToken token)
    {
        var share = request is null ? null : ShareStore.Instance.Find(request.ShareId);
        if (share is null || share.Mode != "client")
            throw new ShareSecurityException("That folder is not shared with the app.");

        var target = SharePaths.Resolve(share.Path, request!.Path)
                     ?? throw new ShareSecurityException("That path is outside the shared folder.");

        if (!File.Exists(target))
            throw new ShareSecurityException("That file no longer exists.");

        await using var stream = new FileStream(target, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
        var total = stream.Length;
        var offset = Math.Clamp(request.Offset, 0, total);
        var length = (int)Math.Min(Math.Clamp(request.Length, 1, ShareProtocol.FileChunkBytes), total - offset);
        var buffer = new byte[length];

        stream.Seek(offset, SeekOrigin.Begin);
        var read = await stream.ReadAsync(buffer, token);

        await session.SendJsonAsync(
            new(ShareProtocol.FileChunk, offset, total,
                ShareCrypto.ToBase64(buffer[..read])),
            AppJsonContext.Default.ShareFileChunkMessage, token);
    }

    private sealed record IncomingPairing(
        string RequestId,
        TaskCompletionSource<bool> Decision);
}