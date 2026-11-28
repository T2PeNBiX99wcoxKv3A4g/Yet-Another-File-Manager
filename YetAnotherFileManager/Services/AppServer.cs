using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;
using Serilog;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The data plane of a debug build. The interface comes from Vite there, and a page on http cannot
///     fetch one of the app's own schemes, so the same <see cref="DataPlane" /> answers on a loopback
///     port that Vite forwards <c>/data</c> to. A release build has neither this server nor a port: the
///     page asks <c>yafm://</c> and <see cref="AppSchemeHandler" /> answers.
/// </summary>
internal static class AppServer
{
#if DEBUG
    /// <summary>The route prefix this run's data plane answers on, relative to the page's origin.</summary>
    public static string DataUrl { get; private set; } = "";

    public static IDisposable Start()
    {
        var token = Guid.NewGuid().ToString("N");
        var port = DevPort;

        var builder = WebApplication.CreateBuilder(new WebApplicationOptions
        {
            ContentRootPath = Constants.DataDirectory,
            EnvironmentName = "Production"
        });

        builder.Logging.ClearProviders();

        var app = builder.Build();

        app.MapGet($"/data/{token}/{{**path}}", async (HttpContext context, string? path) =>
        {
            var headers = string.Join("\r\n",
                context.Request.Headers.Select(header => $"{header.Key}: {header.Value}"));

            var answer = await DataPlane.HandleAsync(
                $"/data/{path}", context.Request.QueryString.Value ?? "", headers);

            context.Response.StatusCode = answer.StatusCode;

            foreach (var (name, value) in Headers(answer.Headers))
                if (!name.Equals("Content-Length", StringComparison.OrdinalIgnoreCase))
                    context.Response.Headers[name] = value;

            if (answer.FilePath is { Length: > 0 } file)
            {
                context.Response.ContentLength = new FileInfo(file).Length;
                await context.Response.SendFileAsync(file);
                return;
            }

            if (answer.Body is not { } body)
                return;

            await using (body)
            {
                if (body.CanSeek)
                    context.Response.ContentLength = body.Length;

                await body.CopyToAsync(context.Response.Body);
            }
        });

        app.Urls.Add($"http://127.0.0.1:{port}");
        app.StartAsync().GetAwaiter().GetResult();

        DataUrl = $"/data/{token}";
        Log.Information("Debug data plane at {Url}", $"http://127.0.0.1:{port}{DataUrl}");

        return new RunningServer(app);
    }

    /// <summary>The port Vite forwards <c>/data</c> to, and the one the dev server was told about.</summary>
    private static int DevPort =>
        int.TryParse(Environment.GetEnvironmentVariable("YAFM_DEV_PORT"), out var configured)
            ? configured
            : 3101;

    /// <summary>The one "Name: value" per line format the data plane answers with.</summary>
    private static IEnumerable<(string Name, string Value)> Headers(string? text)
    {
        foreach (var raw in (text ?? "").Split('\n', StringSplitOptions.RemoveEmptyEntries))
        {
            var line = raw.TrimEnd('\r');
            var colon = line.IndexOf(':');

            if (colon > 0)
                yield return (line[..colon].Trim(), line[(colon + 1)..].Trim());
        }
    }

    private sealed class RunningServer(WebApplication app) : IDisposable
    {
        public void Dispose() => app.DisposeAsync().AsTask().GetAwaiter().GetResult();
    }
#else
    /// <summary>Where the page reaches the data plane: its own scheme, in this same process.</summary>
    public static string DataUrl => $"{WindowManager.AppScheme}://app/data";
#endif
}
