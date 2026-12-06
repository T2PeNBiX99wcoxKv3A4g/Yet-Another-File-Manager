using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Index writes run one at a time, and the folder on screen must not wait behind the background
///     writes queued before it.
/// </summary>
public sealed class IndexWriteGateTests
{
    [Fact]
    public async Task The_folder_on_screen_is_handed_the_gate_before_the_backlog()
    {
        var gate = new IndexWriteGate();

        // The test holds the gate, so both writes below are queued behind it.
        await gate.WaitAsync(false);

        List<string> order = [];
        var background = Take(false, "background");
        var focused = Take(true, "focused");

        gate.Release();
        await focused;

        Assert.Equal(["focused"], order);

        gate.Release();
        await background;

        Assert.Equal(["focused", "background"], order);

        async Task Take(bool isFocused, string name)
        {
            await gate.WaitAsync(isFocused);
            order.Add(name);
        }
    }

    [Fact]
    public async Task The_gate_is_free_again_once_nobody_waits()
    {
        var gate = new IndexWriteGate();

        await gate.WaitAsync(false);
        gate.Release();

        var taken = gate.WaitAsync(true);

        Assert.True(taken.IsCompleted, "The gate stayed busy after its only writer was done.");
        gate.Release();
    }
}
