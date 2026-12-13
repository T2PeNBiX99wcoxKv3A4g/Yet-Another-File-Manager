import styled from "styled-components";
import {panelInStyle} from "./motion";
import {elevatedPanel} from "./panel";

/**
 * The chrome the title-bar panels and popovers were each drawing for themselves: the square
 * button in the bar, the card it opens, the head with its title and close button, and the
 * scrolling body. Every value below is one the copies already agreed on, so nothing new is drawn;
 * the panels only say what goes inside.
 *
 * The width and the height limit stay with the panel, through `$width` and `$maxHeight`, because
 * a list of tabs and a status center do not have to be the same size.
 */

/** The square button in the title bar that opens a panel. It fills the bar rather than floating. */
export const PanelTrigger = styled.button<{ $active: boolean }>`
    display: grid;
    place-items: center;
    width: 38px;
    height: 100%;
    border: 0;
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.12)" : "transparent"};
    color: ${({$active}) => $active ? "var(--accent-primary)" : "var(--text-secondary)"};
    cursor: pointer;
    transition: background 130ms ease, color 130ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        background: transparent;
        opacity: 0.4;
        cursor: default;
    }
`;

/**
 * The card a panel opens in, hanging under the button that opened it. The panels that are drawn
 * into the body instead of under their chip override only the position.
 */
export const PanelSurface = styled.div<{ $width: string; $maxHeight: string }>`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: ${({$width}) => $width};
    max-height: ${({$maxHeight}) => $maxHeight};
    overflow: hidden;
    ${elevatedPanel}
    ${panelInStyle}
`;

/** The strip at the top of a panel: the title on the left, the way out on the right. */
export const PanelHead = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`;

/** A panel's name: a 2px stripe of the accent gradient, then the word in small caps. */
export const PanelTitle = styled.span`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-secondary);
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`;

/** The 22px square that closes a panel. */
export const PanelClose = styled.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`;

/**
 * The part of a panel that scrolls, so a long list never pushes the head out of the card. A panel
 * with rows that carry their own spacing leaves `$gap` and `$padding` alone.
 */
export const PanelBody = styled.div<{ $gap?: string; $padding?: string }>`
    display: flex;
    flex-direction: column;
    gap: ${({$gap}) => $gap ?? "0"};
    min-height: 0;
    overflow-y: auto;
    padding: ${({$padding}) => $padding ?? "0"};
`;
