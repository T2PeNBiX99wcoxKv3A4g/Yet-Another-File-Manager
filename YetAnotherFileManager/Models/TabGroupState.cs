namespace YetAnotherFileManager.Models;

/// <summary>
///     One group of tabs as it is kept between launches: its name and colour, whether it was
///     collapsed, and the places in the saved tab list whose tabs belong to it.
/// </summary>
public sealed record TabGroupState(string Id, string Name, string Color, bool Collapsed, List<int> Tabs);
