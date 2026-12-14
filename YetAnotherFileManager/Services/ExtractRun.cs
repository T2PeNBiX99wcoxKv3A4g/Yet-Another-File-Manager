namespace YetAnotherFileManager.Services;

/// <summary>
///     What one extraction run does beyond writing the members where they go: whether the archive is
///     given up when it is done, whether it is emptied as it unpacks, and whether the archives that
///     came out are taken apart too. A dialog or a quick entry names these for one run; a run that
///     names none follows the settings, which is what every plain extraction does.
/// </summary>
internal readonly record struct ExtractRun(bool DeleteAfter, bool InPlace, bool Nested)
{
    /// <summary>
    ///     The flags one run uses. A flag the caller named wins, and the settings only answer for the
    ///     ones it left open: the nested pass keeps following its row, and a delete run keeps following
    ///     the in-place row the way the delete entries always did. Emptying an archive is what frees
    ///     its space and it cannot be undone, so asking for that turns the delete on with it.
    /// </summary>
    public static ExtractRun Resolve(bool deleteAfter, bool? inPlace, bool? nested,
        bool settingInPlace, bool settingNested)
    {
        var drain = inPlace ?? (deleteAfter && settingInPlace);

        return new(deleteAfter || drain, drain, nested ?? settingNested);
    }
}
