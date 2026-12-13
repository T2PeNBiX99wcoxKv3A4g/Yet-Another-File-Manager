import styled, {css} from "styled-components";

/**
 * The buttons the interface repeats. Every dialog carried its own copy of the secondary answer,
 * the accent one and the red one, and the copies had drifted in size and in the colour they turn
 * on hover; the panel and row buttons were copied the same way. This file is the single place the
 * recipes live.
 *
 * The numbers are the ones the copies already had - the 84 pixel row a dialog ends on, the small
 * button of a settings row and the square close of a panel - so a site that swaps its copy for
 * one of these keeps its size. A button that is genuinely another size extends the closest
 * recipe with `styled(...)` and names only what differs, instead of keeping a copy of its own.
 *
 * `ToolbarButton` is not here: the toolbar's square control carries the hover lift of the path
 * bar, which nothing else uses, so it stays in `toolbar.tsx`.
 */

/** The size, the type and the focus ring every dialog button shares, in all three tones. */
const dialogButton = css`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`;

/**
 * The secondary answer of a dialog: cancel, close, the choice that leaves everything as it is.
 * It is the one every dialog already drew, so a dialog that needs nothing else uses this alone.
 */
export const TextButton = styled.button`
    ${dialogButton}
    border-color: var(--border-color);
    background: var(--bg-input);
    color: var(--text-secondary);

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`;

/** The accent answer: the button that carries out what the dialog was opened for. */
export const PrimaryButton = styled(TextButton)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;

/**
 * The red answer: the button that deletes, overwrites or otherwise cannot be taken back. It is
 * the same size as its neighbours, so the row still reads as one row.
 */
export const DangerButton = styled(TextButton)`
    border-color: rgba(248, 113, 113, 0.5);
    background: rgba(248, 113, 113, 0.16);
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.8);
        color: #fecaca;
    }
`;

/**
 * The button of a settings row, a panel footer or a dialog's smaller control: a step below the
 * dialog's own answer, with room for a glyph before its word.
 */
export const SmallButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }

    svg {
        width: 12px;
        height: 12px;
    }
`;

/**
 * A button with the shape of the dialog's secondary one and no fill: the answer to a question
 * that is not part of a card, such as rejecting a pairing request or closing a prompt.
 */
export const GhostButton = styled.button`
    padding: 7px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;

/**
 * The square that takes a row, a tag or a device away: quiet until the pointer is on it, then
 * red, so removing something is never the loudest mark on the page.
 */
export const RemoveButton = styled.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(248, 113, 113, 0.14);
        color: #fca5a5;
    }
`;

/**
 * The icon-only square that closes a panel or a window. `$tone` picks between the quiet one that
 * stands in a toolbar of its own and the boxed one that floats over a page; both turn red on
 * hover, because closing is the one thing a user looks for there.
 */
export const CloseButton = styled.button<{ $tone?: "quiet" | "danger" }>`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$tone}) => $tone === "danger" ? "var(--border-color)" : "transparent"};
    border-radius: var(--radius-sm);
    background: ${({$tone}) => $tone === "danger" ? "var(--bg-input)" : "transparent"};
    color: ${({$tone}) => $tone === "danger" ? "var(--text-secondary)" : "var(--text-muted)"};
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    &:hover {
        border-color: ${({$tone}) => $tone === "danger" ? "rgba(248, 113, 113, 0.5)" : "var(--border-color)"};
        background: ${({$tone}) => $tone === "danger" ? "rgba(248, 113, 113, 0.12)" : "var(--bg-card-hover)"};
        color: ${({$tone}) => $tone === "danger" ? "#fca5a5" : "var(--text-primary)"};
    }
`;
