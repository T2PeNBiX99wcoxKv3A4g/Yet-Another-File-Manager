using Microsoft.AspNetCore.Builder;
using PhotinoNetUtils.Hosting;
using PhotinoNetUtils.Utils;
using Serilog;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The one local server this window talks to: the built interface in a release build, and the
///     data routes in both builds. A debug build loads the interface from the Vite dev server, so the
///     same host is still needed there for thumbnails, media and listings.
/// </summary>
internal static class AppServer
{
    /// <summary>The prefix for this run's data routes, or empty before the server started.</summary>
    public static string DataUrl { get; private set; } = "";

    public static StaticServer Start()
    {
        var server = StaticServer.Start(
            Constants.DataDirectory,
            typeof(AppServer).Assembly,
            "Resources/wwwroot",
            AppRoutes.Map,
            // No extra origin is allowed: in a debug build the page is served by Vite, which forwards
            // /data to this server, so the page and its data are already one origin.
            [],
#if DEBUG
            // The dev server proxies to a fixed port, which is why that port is not picked by the OS.
            // YAFM_DEV_PORT moves it when something else already holds the default; the dev server
            // reads the same variable.
            useUnixSocket: false,
            port: DevPort,
            // A path, not an absolute URL: the page resolves it against its own origin (Vite).
            relativeDataUrl: true
#else
            // A release build listens on a Unix domain socket: no port exists at all.
            useUnixSocket: true
#endif
        );

        DataUrl = server.DataUrl;
        Log.Information("Data plane at {Transport}", server.SocketPath ?? server.DataUrl);

        return server;
    }

#if DEBUG
    /// <summary>The port Vite forwards <c>/data</c> to, and the one the dev server was told about.</summary>
    private static int DevPort =>
        int.TryParse(Environment.GetEnvironmentVariable("YAFM_DEV_PORT"), out var configured)
            ? configured
            : 3101;
#endif
}

/// <summary>Registers every route the window fetches from the local server.</summary>
internal static class AppRoutes
{
    public static void Map(WebApplication app, string token)
    {
        ThumbnailRoutes.Map(app, token);
        ListingRoute.Map(app, token, ListingSource.Instance);
        GalleryRoutes.Map(app, token);
        DataRoutes.Map(app, token);
    }
}
