# Files and views

## Tabs

Each tab is its own folder with its own history. Use the `+` button, `Ctrl+T`, or the middle mouse
button on a folder to open one. Drag a tab to reorder it, and close it with `Ctrl+W` or the `×`.

A new tab starts on the overview; a tab opened from a folder starts in that folder.

A closed tab is not gone: `Ctrl+Shift+T` opens it again where it was.

## Split view

Press the split button in the title bar, or `F3`, to show the next file tab beside the current one.
Both sides navigate independently, and the divider can be dragged; double-click it to reset the
width. Closing split view keeps the tab you were working in.

## List and grid

The view menu in the title bar switches between a list and a grid, and sets the icon size (list) or
the tile height (grid). Each folder remembers the mode and size it was last shown with; the values
in [Settings](./Settings-and-Shortcuts.md) are only the defaults for folders that have no opinion yet.

The list is virtualized, so a folder with tens of thousands of entries scrolls without building a
row for every one of them.

## Columns and sorting

Click a column header to sort by it and again to reverse. The view menu chooses which columns are
visible: type, size, modified, created, items, links, link status and tags, plus an optional link
target after the name. The choice is global, while the sort order belongs to the folder.

Drag the divider to the right of a header to move room between that column and the one beside it:
the row keeps the width it has, so nothing shifts sideways and no scrolling appears. A column at
either end is resized through the divider next to it. Double-click a divider to restore the default
width of the column on its left. The name column takes the remaining room, so dragging its divider
squeezes the first column and gives the room to the names. **Reset widths**, beside the **Columns**
title in the view menu, brings every dragged width back at once.

## Preview panel

Pictures, video, PDFs and text files can be previewed beside the list (details panel) or under it
(preview strip). The details panel also lists size, dates, link targets and attributes for the
selection. Video previews are muted unless you enable audio in
[Settings](./Settings-and-Shortcuts.md).

## File operations

Right-click a file, a folder or the empty background:

- **Open**, **Open in new tab**, **Open with** (including the shell's own *Open with* dialog).
- **Cut**, **Copy**, **Paste**, **Paste into folder**.
- **Rename** (`F2`), **Delete** (`Del`), **Delete permanently** (`Shift+Del`).
- **New folder** (`Ctrl+Shift+N`, or `F10`), **Compress to ZIP**, **Compress to…**, **Copy as path**.
- **Add to favorites**, **Add to file tray**, **Create shortcut** (Windows), **Create link**,
  **Case-sensitive names**.
- **Show in Explorer**, **Open in Terminal**, **Properties**.

Delete moves items to the recycle bin by default; permanent deletion is a separate action and can be
made to ask first in [Settings](./Settings-and-Shortcuts.md). Undo and redo cover the operations made in
the current session. A folder that needs administrator rights asks for elevation, the way Explorer
does, and the operation continues after the consent prompt.

Archives open as folders here, and can be unpacked or created from the same menu; see
[Archives](./Archives.md).

**Create shortcut** writes a Windows shortcut (`name - Shortcut.lnk`) beside the entry it points at.
The **New** submenu does the same for a file or a folder you pick, and puts the shortcut in the
folder on screen.

**Create link** makes a symbolic link, a hard link for a file or a directory junction for a folder;
**Select link source** remembers a set of paths first, so links for several entries land in one step.
**Case-sensitive names** turns the folder's own case sensitivity on or off, which matters to programs
that move between Windows and Linux.

## File tray

The tray is a floating shelf for what you are about to paste somewhere else. Drag a selection onto it,
or use **Add to file tray**; the title bar's tray button shows it and counts what it holds. It also
mirrors the system clipboard, so something copied in another app appears there too. Paste from the
tray into any folder, or drag an entry back out. It opens by itself when a drag starts;
**Open the file tray while dragging** in the settings turns that off, and a tray that appeared for a
drag closes again if nothing was dropped into it.

## History and activity

Two title-bar buttons report what the app has been doing:

- The **history** button lists this session's file operations, newest first, and each row can be
  undone from the panel.
- The **activity** button lists running and finished background operations. A long delete or copy
  reports its progress there, and finished entries can be cleared from the list.
