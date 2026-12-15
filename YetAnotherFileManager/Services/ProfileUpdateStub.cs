using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Messaging;
using PhotinoNetUtils.Updates;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Answers the update bridge messages in an isolated profile without touching the network, the
///     shared update download folder or the installer. A disposable run never checks for or installs
///     updates; the settings page simply reports that no update is available.
/// </summary>
internal sealed class ProfileUpdateStub : IDisposable
{
    private const string Disabled = "Updates are disabled in an isolated profile.";

    public ProfileUpdateStub()
    {
        NativeBridge.MessageReceived += HandleAsync;
    }

    public void Dispose() => NativeBridge.MessageReceived -= HandleAsync;

    private static Task<NativeResponse?> HandleAsync(NativeContext context) =>
        Task.FromResult<NativeResponse?>(context.Request.Type switch
        {
            "update.status" => context.Reply("update.status.result",
                new UpdateCheckPayload(AppInfoService.Version, AppInfoService.Version, false)),
            "update.check" => context.Fail("update.check.result", Localization.Get("error.updateCheckFailed")),
            "update.download" => context.Reply("update.download.result", new UpdateAckPayload(false, Disabled)),
            "update.cancel" => context.Reply("update.cancel.result", new UpdateAckPayload(true, null)),
            "update.install" => context.Reply("update.install.result", new UpdateAckPayload(false, Disabled)),
            // Opening the log folder or release page is a harmless no-op here; acknowledge so the
            // settings page does not surface an unhandled rejection.
            "update.openLogs" => context.Reply("update.openLogs.result", new UpdateAckPayload(true, null)),
            "update.openRelease" => context.Reply("update.openRelease.result", new UpdateAckPayload(true, null)),
            _ => null
        });
}
