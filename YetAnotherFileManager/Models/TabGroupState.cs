namespace YetAnotherFileManager.Models;

/// <summary>
///     One group of tabs as it is kept between launches: its name and colour, whether it was
///     collapsed, and the places in the saved tab list whose tabs belong to it.
/// </summary>
public sealed record TabGroupState(string Id, string Name, string Color, bool Collapsed, List<int> Tabs);

/// <summary>
///     A group the user saved and closed: the places it held, so it can be restored later from the
///     tab menu. It is not part of the open tab list while it waits.
/// </summary>
public sealed record SavedTabGroup(string Name, string Color, List<string> Tabs);
