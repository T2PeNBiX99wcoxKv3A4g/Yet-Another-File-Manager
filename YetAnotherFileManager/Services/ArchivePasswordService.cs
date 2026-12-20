using PhotinoNetUtils.Messaging;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The settings page and the archive password dialog talk to the encrypted archive password
///     store through these messages; the interface never writes the file itself.
/// </summary>
[Singleton]
internal partial class ArchivePasswordService
{
    [NativeMessage("archive.password.state")]
    private NativeResponse State(NativeContext context) =>
        context.Reply("archive.password.state.result", ArchivePasswordStore.Instance.Snapshot());

    [NativeMessage("archive.password.remember")]
    private NativeResponse Remember(NativeContext context)
    {
        var request = context.Payload<ArchivePasswordRememberRequest>();
        var state = request?.Password is { Length: > 0 } password
            ? ArchivePasswordStore.Instance.Remember(request.Path ?? "", password)
            : ArchivePasswordStore.Instance.Snapshot();

        return context.Reply("archive.password.remember.result", state);
    }

    [NativeMessage("archive.password.auto")]
    private NativeResponse SetAutoDecrypt(NativeContext context)
    {
        var request = context.Payload<ArchivePasswordAutoRequest>();
        var state = ArchivePasswordStore.Instance.SetAutoDecrypt(request?.Path ?? "",
            request?.AutoDecrypt ?? true);

        return context.Reply("archive.password.auto.result", state);
    }

    [NativeMessage("archive.password.forget")]
    private NativeResponse ForgetArchive(NativeContext context)
    {
        var path = context.Payload<ArchivePasswordPathRequest>()?.Path ?? "";
        return context.Reply("archive.password.forget.result",
            ArchivePasswordStore.Instance.ForgetArchive(path));
    }

    [NativeMessage("archive.password.remove")]
    private NativeResponse RemovePassword(NativeContext context)
    {
        var password = context.Payload<ArchivePasswordRemoveRequest>()?.Password ?? "";
        return context.Reply("archive.password.remove.result",
            ArchivePasswordStore.Instance.RemovePassword(password));
    }
}
