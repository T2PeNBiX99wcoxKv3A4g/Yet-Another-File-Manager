import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {inUseSummary, useInUse} from "../api/inUse";
import {Pill, sectionLabel} from "../ui/atoms";
import {StripMotionDuration, StripMotionEasing} from "../ui/imageStrip";
import {paneSurface} from "../ui/panel";
import {LockIcon} from "./Icons";

/**
 * The tile pieces the folder list and the recycle bin share: the grid of square tiles, the sections
 * that group them, the caption over each tile, and the preview strip below a list. They were copied
 * into the bin once and started to drift; keeping one definition is what keeps the two pages looking
 * the same. Only the looks live here — the folder list layers its own selection and drag behaviour
 * on top, and so does the bin.
 */

/**
 * The drag handle above a strip, which the pointer pulls down to make it taller. It keeps its six
 * pixels so the pointer has somewhere to grab, but draws nothing at rest: the strip below is a card
 * with a border of its own, and a line here read as a second edge floating above that card. The
 * handle becomes visible only while it is hovered, the way the details pane's handle does, so the
 * gap between the list and the strip is what the eye reads until the pointer asks to resize.
 */
export const Splitter = styled.div<{ $open?: boolean }>`
    height: ${({$open = true}) => $open ? 6 : 0}px;
    flex-shrink: 0;
    overflow: hidden;
    opacity: ${({$open = true}) => $open ? 1 : 0};
    pointer-events: ${({$open = true}) => $open ? "auto" : "none"};
    cursor: row-resize;
    /* The accent hint only exists while the pointer is on the handle, so it fades instead of
       appearing at once; the gap should swell into a grab target, not blink. */
    transition:
        height ${StripMotionDuration}ms ${StripMotionEasing},
        opacity ${StripMotionDuration}ms ${StripMotionEasing},
        background 130ms ease;

    &:hover {
        background: linear-gradient(
            to bottom,
            transparent 2px,
            rgba(var(--accent-rgb), 0.35) 2px,
            rgba(var(--accent-rgb), 0.35) 4px,
            transparent 4px
        );
    }
`;

/**
 * The strip itself, sitting under the list and above the status bar. It is a card like the details
 * pane, not a band bonded to the window: the page shows on every side of it, so the strip reads as
 * one more panel instead of the floor of the list. The card holds pictures and their captions the
 * way the details pane does, which is why it takes that pane's surface rather than the toolbar's.
 *
 * The margin is all the room it takes. The strip keeps a row of its own in the column and is never
 * positioned over the listing, so it can only push the list shorter — a folder's last file stays
 * reachable instead of disappearing under the strip. The height the divider drags out is the
 * strip's own height, so the value the setting remembers keeps its meaning.
 */
export const Strip = styled.div<{ $open?: boolean; $dragging?: boolean }>`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    /* The rounded corners clip the scrolling grid inside, which would square them off again. */
    overflow: hidden;
    ${paneSurface}
    margin-top: ${({$open = true}) => $open ? 6 : 0}px;
    margin-right: 10px;
    margin-bottom: ${({$open = true}) => $open ? 8 : 0}px;
    margin-left: 10px;
    border-width: ${({$open = true}) => $open ? "1px" : "0"};
    opacity: ${({$open = true}) => $open ? 1 : 0};
    pointer-events: ${({$open = true}) => $open ? "auto" : "none"};
    /* The drag writes the height on every frame, so it must land at once; the open and close
       moves keep the same curve as the details pane so the two cards travel alike. */
    transition:
        height ${({$dragging}) => $dragging ? 0 : StripMotionDuration}ms ${StripMotionEasing},
        margin-top ${StripMotionDuration}ms ${StripMotionEasing},
        margin-bottom ${StripMotionDuration}ms ${StripMotionEasing},
        border-width ${StripMotionDuration}ms ${StripMotionEasing},
        opacity ${StripMotionDuration}ms ${StripMotionEasing};
`;

export const StripHead = styled.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 12px 0;
    margin-bottom: 5px;
    flex-shrink: 0;
    ${sectionLabel}
`;

export const StripCount = styled.span`
    font-family: var(--font-mono);
    font-size: 9px;
`;

/** The scrolling box of a grid or a strip. */
export const GridBody = styled.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`;

export const GridSection = styled.section`
    & + & {
        margin-top: 22px;
    }
`;

export const GridHeader = styled.h3`
    ${sectionLabel}
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    /* A section heading over a grid is one step louder than the caption over a strip. */
    font-size: 11px;
`;

export const GridCount = styled.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`;

export const GridRule = styled.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`;

/** The tiles of one section; `$size` is the tile height the view asks for. */
export const Tiles = styled.div<{ $size: number }>`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size}) => $size + 42}px, 1fr));
    grid-auto-rows: ${({$size}) => $size}px;
    gap: 10px;
    align-content: start;
`;

export const Tile = styled.div<{ $dim: boolean; $current: boolean; $selected: boolean; $image: boolean; $busy?: boolean }>`
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    border: 1px solid ${({$current, $selected}) => $current
            ? "rgba(var(--accent-rgb), 0.5)"
            : $selected ? "rgba(var(--accent-rgb), 0.4)" : "var(--border-color)"};
    border-radius: var(--radius-lg);
    /* A picture tile has no surface of its own, so a transparent image shows the wallpaper. The
       other tiles only carry a tint: over the wallpaper an opaque card reads as a hole in the
       window, while a tinted one blends the way a list row does. */
    background: ${({$image, $current, $selected}) => $current
            ? "rgba(var(--accent-rgb), 0.14)"
            : $selected
                ? "rgba(var(--accent-rgb), 0.1)"
                : $image ? "transparent" : "rgba(var(--bg-rgb), 0.24)"};
    opacity: ${({$dim, $busy}) => $busy ? 0.55 : $dim ? 0.3 : 1};
    cursor: default;
    user-select: none;
    content-visibility: auto;
    transition: background 120ms ease, border-color 120ms ease, opacity 120ms ease,
    transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 140ms ease;

    &:hover {
        background: ${({$image}) => $image ? "rgba(var(--bg-rgb), 0.2)" : "rgba(var(--bg-rgb), 0.45)"};
        border-color: var(--border-color-hover);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
        transform: translateY(-1px);
    }
`;

export const TileMedia = styled.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
    overflow: hidden;

    img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`;

/**
 * The decoded preview, laid over the fallback glyph. It stays invisible until its pixels are
 * painted, so a tile waiting on the thumbnail server still shows the entry's icon instead of an
 * empty box.
 */
export const TilePreview = styled.img<{ $shown: boolean }>`
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: ${({$shown}) => $shown ? 1 : 0};
`;

/** A directory's or file's glyph, aligned to the top-left of the tile like a file-manager icon. */
export const TileIcon = styled.span`
    display: grid;
    place-items: start;
    width: 100%;
    height: 100%;
    padding: 6px;
    overflow: hidden;

    svg {
        color: var(--text-muted);
    }

    img {
        display: block;
        object-fit: contain;
    }
`;

/**
 * A plain text file's tile shown as a small sheet of paper with its opening lines. The card sits
 * inside the tile media area so the caption scrim, checkbox and status marks keep their places,
 * and it ignores pointer events so clicking and dragging still belong to the tile.
 */
export const TileTextPage = styled.pre`
    position: absolute;
    inset: 8px 10px 30px;
    margin: 0;
    padding: 7px 8px;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: 4px;
    background: linear-gradient(
        to bottom,
        rgba(var(--bg-rgb), 0.82),
        rgba(var(--bg-rgb), 0.62)
    );
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 8px;
    line-height: 1.45;
    text-align: left;
    white-space: pre;
    pointer-events: none;
`;

/** The name sits over the tile, on a scrim, the way the gallery draws its captions. The name and
    its editor share the tile's font, so the editor lands on the same line. */
export const TileCaption = styled.div`
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding: 18px 8px 6px;
    font-size: 11px;
    background: linear-gradient(to top, rgba(var(--bg-rgb), 0.92), rgba(var(--bg-rgb), 0));
    overflow: hidden;
`;

export const TileName = styled.span<{ $broken?: boolean }>`
    width: 100%;
    overflow: hidden;
    color: ${({$broken}) => $broken ? "#f87171" : "var(--text-secondary)"};
    text-align: left;
    text-decoration: ${({$broken}) => $broken ? "line-through" : "none"};
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const TileMeta = styled.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`;

/**
 * The badge telling which program holds an entry open. It is informational: unlike the busy or
 * cut marks, it never dims or locks the row, because opening a file that a program has open
 * is normal. Long process names are cut with an ellipsis so a narrow row or tile keeps its layout;
 * the whole list, with PIDs and executable paths, stays in the tooltip.
 */
const InUsePill = styled(Pill)`
    flex-shrink: 1;
    min-width: 0;
    max-width: 100%;
`;

const InUseName = styled.span`
    max-width: 128px;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

/** Lists the program holding a path open, once its row or tile is near the viewport. */
export function InUseBadge({path, enabled = true}: { path: string; enabled?: boolean }) {
    const t = useTranslation();
    const processes = useInUse(path, enabled);

    if (!processes || processes.length === 0) return null;

    const summary = inUseSummary(processes, (id) => t("process_id_n", {id}));

    return (
        <InUsePill aria-label={summary.title} gap={4} title={summary.title} tone="amber">
            <LockIcon size={9}/>
            <InUseName>{summary.label}</InUseName>
        </InUsePill>
    );
}

/** The icon inside a grid tile follows the tile height, the same in the grid and the strip. */
export function gridIconSize(gridSize: number): number {
    return Math.max(24, Math.min(gridSize - 56, 160));
}

/** The header checkbox: one click selects every entry, or clears the selection again. */
export const SelectAll = styled.button<{ $checked: boolean; $partial: boolean }>`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$checked, $partial}) => $checked || $partial
            ? "var(--border-color-focus)"
            : "var(--border-color-hover)"};
    border-radius: 4px;
    background: ${({$checked, $partial}) => $checked || $partial
            ? "rgba(var(--accent-rgb), 0.8)"
            : "transparent"};
    color: #fff;
    cursor: pointer;
    transition: background 100ms ease, border-color 100ms ease;

    &:hover {
        border-color: var(--border-color-focus);
        background: ${({$checked, $partial}) => $checked || $partial
                ? "rgba(var(--accent-rgb), 0.9)"
                : "rgba(148, 163, 184, 0.16)"};
    }

    &:disabled {
        opacity: 0.32;
        cursor: default;

        &:hover {
            border-color: var(--border-color-hover);
            background: transparent;
        }
    }
`;

/** The mark a partly selected folder shows instead of a check. */
export const Dash = styled.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`;

/** The bar the grid keeps at the top of its scroll box, holding the same select-all check. */
export const GridSelectAll = styled.div`
    position: sticky;
    top: -12px;
    z-index: 2;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    row-gap: 6px;
    margin: -12px -14px 10px;
    padding: 9px 14px;
    background: var(--bg-primary);
    color: var(--text-muted);
    font-size: 11px;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.65);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
    }
`;

/** The one check a row or a tile carries when the list draws checkboxes. */
export const SelectionBox = styled.button<{ $checked: boolean }>`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$checked}) => $checked ? "var(--border-color-focus)" : "var(--border-color-hover)"};
    border-radius: 4px;
    background: ${({$checked}) => $checked ? "rgba(var(--accent-rgb), 0.8)" : "transparent"};
    color: #fff;
    cursor: pointer;
    transition: background 100ms ease, border-color 100ms ease;

    &:hover {
        border-color: var(--border-color-focus);
        background: ${({$checked}) => $checked ? "rgba(var(--accent-rgb), 0.9)" : "rgba(148, 163, 184, 0.16)"};
    }
`;
