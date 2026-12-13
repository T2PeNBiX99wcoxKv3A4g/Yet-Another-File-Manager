import type {LocalizationKey} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/**
 * The columns a folder list can show besides the name, and the event that resets their widths.
 *
 * They live here rather than in the file list because the view menu also draws them, and a menu
 * that reached into the list would drag the whole window — and the Native bridge behind it — into
 * every bundle that shows a view menu. The public web share page is such a bundle: it draws the
 * same menu with the app's own columns, but it has no window to talk to.
 */

/** The columns the list can show besides the name. `linkTarget` is drawn inside the name cell. */
export const ViewColumns: { id: string; label: LocalizationKey; width: number }[] = [
    {id: "type", label: "type", width: 150},
    {id: "size", label: "size", width: 100},
    {id: "modified", label: "modified", width: 150},
    {id: "created", label: "created", width: 150},
    {id: "items", label: "items", width: 70},
    {id: "linkCount", label: "links", width: 70},
    {id: "linkStatus", label: "link", width: 90},
    {id: "tags", label: "tags", width: 150},
];

/** Fired by the view menu's reset button, so every list in the window drops its widths. */
export const ResetColumnWidthsEvent = "yafm.reset-column-widths";
