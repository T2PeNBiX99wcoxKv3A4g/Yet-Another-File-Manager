import {css} from "styled-components";
import {fadeInStyle} from "./motion";

/**
 * The floating surfaces of the interface. Every one of them was written into the component that
 * needed it first, and each copy drifted a little; this file is the single place a surface is
 * defined, so the panels, the page toolbar and the details pane cannot disagree again.
 *
 * The radii, borders and colours come from the tokens in `globals.scss`; nothing here invents a
 * value that a component could not have used itself.
 */

/** A menu, a popover or the file tray: a card with a shadow, floating over the page. */
export const elevatedPanel = css`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), var(--panel-alpha));
    backdrop-filter: var(--panel-blur);
    -webkit-backdrop-filter: var(--panel-blur);
    box-shadow: var(--shadow-panel);
`;

/**
 * The bar above a page's listing, in the single view and in each split pane. It sits on the page
 * rather than replacing it, so it carries a border and no shadow.
 */
export const toolbarSurface = css`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`;

/** The details pane at the right edge: a card that floats above the page behind it. */
export const paneSurface = css`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), 0.62);
    backdrop-filter: blur(14px) saturate(110%);
    -webkit-backdrop-filter: blur(14px) saturate(110%);
`;

/** A card inside a panel, such as one group of settings in the view menu. */
export const cardSurface = css`
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`;

/**
 * The dimmer a dialog sits on. Every dialog repeated the same colour, blur and fade; this is the
 * one definition, so no dialog darkens the page differently from its neighbour.
 */
export const dialogBackdrop = css`
    position: fixed;
    inset: 0;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${fadeInStyle}
`;
