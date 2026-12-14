using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     What one extraction run does besides writing its members: a dialog or a quick entry names the
///     flags for that run, and the settings answer for the ones it left open. Nothing here touches the
///     disk, so the answers are the whole subject.
/// </summary>
public sealed class ExtractRunTests
{
    [Fact]
    public void A_plain_extraction_follows_the_settings_for_the_inner_archives_only()
    {
        // The two rows the settings page offers: the nested pass and the drain.
        var on = ExtractRun.Resolve(false, null, null, settingInPlace: true, settingNested: true);
        var off = ExtractRun.Resolve(false, null, null, settingInPlace: false, settingNested: false);

        // The plain entries never give the archive up, whatever the rows say: that is the delete.
        Assert.False(on.DeleteAfter);
        Assert.False(off.DeleteAfter);

        // Emptying the archive is only ever asked for beside the delete it performs.
        Assert.False(on.InPlace);
        Assert.False(off.InPlace);

        // The archives that came out are unpacked exactly when the nested row is on.
        Assert.True(on.Nested);
        Assert.False(off.Nested);
    }

    [Fact]
    public void The_delete_runs_still_follow_the_in_place_row()
    {
        var withRow = ExtractRun.Resolve(true, null, null, settingInPlace: true, settingNested: false);
        var withoutRow = ExtractRun.Resolve(true, null, null, settingInPlace: false, settingNested: false);

        // "Extract here and delete the archive" is the entry the row was written for.
        Assert.True(withRow.DeleteAfter);
        Assert.True(withRow.InPlace);
        Assert.False(withoutRow.InPlace);
    }

    [Fact]
    public void A_flag_the_caller_named_wins_over_the_settings()
    {
        // A quick entry that frees the space asks for it even when the row is off.
        var asked = ExtractRun.Resolve(true, inPlace: true, nested: true, settingInPlace: false,
            settingNested: false);

        Assert.True(asked.DeleteAfter);
        Assert.True(asked.InPlace);
        Assert.True(asked.Nested);

        // And a run that asks for the drain without the delete gets the delete with it: cutting the
        // archive down is already giving it up.
        var drainOnly = ExtractRun.Resolve(false, inPlace: true, nested: null, settingInPlace: false,
            settingNested: true);

        Assert.True(drainOnly.DeleteAfter);
        Assert.True(drainOnly.InPlace);
        Assert.True(drainOnly.Nested);
    }

    [Fact]
    public void A_run_can_turn_the_nested_pass_off_for_one_extraction()
    {
        // The row is on, and this one click does not want it.
        var once = ExtractRun.Resolve(false, inPlace: false, nested: false, settingInPlace: false,
            settingNested: true);

        Assert.False(once.Nested);

        // The same question in the other direction: the row is off and this run asks for it.
        var asked = ExtractRun.Resolve(false, inPlace: null, nested: true, settingInPlace: false,
            settingNested: false);

        Assert.True(asked.Nested);
    }
}
