import styled from "styled-components";
import {popInStyle} from "./motion";
import {dialogBackdrop} from "./panel";

/**
 * The shell every dialog in the window shares. Each dialog carried its own copy of the dimmed
 * page, the raised card, the title and the button row, and the copies had drifted apart; the pieces
 * live here now, so no two dialogs show a different card or a different secondary button.
 *
 * Every value below is taken from the copies that already existed - nothing here is a new look. A
 * dialog that is wider, padded differently or darker extends the piece with `styled(...)` and names
 * only what differs, so its own body stays exactly as it was.
 */

/** The dimmed page a dialog sits on. The dialog passes the layer its own stack belongs on. */
export const DialogOverlay = styled.div<{ $zIndex: number }>`
    ${dialogBackdrop}
    z-index: ${({$zIndex}) => $zIndex};
    display: grid;
    place-items: center;
    padding: 24px;
`;

/** The raised card, without a width: a dialog is as wide as its content needs. */
export const DialogCard = styled.div`
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${popInStyle}
`;

/** The one line at the top that names the dialog. */
export const DialogTitle = styled.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`;

/** The line a dialog's buttons end on. */
export const DialogActions = styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`;

/**
 * A dialog button: the secondary one by default, the accent one that carries the dialog's own
 * action with `$primary`, and the red one that does something irreversible with `$danger`. A dialog
 * that needs another size or another kind of button builds on this with `styled(DialogButton)`.
 */
export const DialogButton = styled.button<{ $primary?: boolean; $danger?: boolean }>`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid ${({$primary, $danger}) => $danger
        ? "rgba(248, 113, 113, 0.5)"
        : $primary ? "rgba(var(--accent-rgb), 0.45)" : "var(--border-color)"};
    border-radius: var(--radius-sm);
    background: ${({$primary, $danger}) => $danger
        ? "rgba(248, 113, 113, 0.16)"
        : $primary ? "rgba(var(--accent-rgb), 0.18)" : "var(--bg-input)"};
    color: ${({$primary, $danger}) => $danger
        ? "#fca5a5"
        : $primary ? "var(--text-primary)" : "var(--text-secondary)"};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: ${({$danger}) => $danger ? "rgba(248, 113, 113, 0.8)" : "var(--border-color-hover)"};
        color: ${({$danger}) => $danger ? "#fecaca" : "var(--text-primary)"};
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`;
