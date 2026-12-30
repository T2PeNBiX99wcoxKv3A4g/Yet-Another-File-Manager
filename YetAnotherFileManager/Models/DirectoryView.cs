namespace YetAnotherFileManager.Models;

/// <summary>
///     How one directory is shown: the view mode, the list icon size, the grid tile size and the
///     sort order. Columns are a window-wide setting (<see cref="ViewDefaults" />).
/// </summary>
public sealed record DirectoryView(
    string Mode = "auto",
    int IconSize = 20,
    int GridSize = 148,
    string Sort = "name",
    bool SortDescending = false);

/// <summary>
///     The view a directory falls back to: the window-wide mode, sizes, columns and the preview panel
///     under the list. <c>ShowImages</c> keeps its name so saved settings stay valid; the panel shows
///     every file type the shell can preview, not only pictures. The category flags are nullable only
///     so older settings can be told apart from a deliberate list/grid choice during migration.
/// </summary>
public sealed record ViewDefaults(
    string Mode = "auto",
    int IconSize = 20,
    int GridSize = 148,
    List<string>? Columns = null,
    bool ShowImages = true,
    int ImageStripHeight = 190,
    string Sort = "name",
    bool SortDescending = false,
    bool? ShowListCategories = null,
    bool? ShowGridCategories = null,
    bool ListPreviews = true);