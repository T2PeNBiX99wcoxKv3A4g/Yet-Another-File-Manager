import styled from "styled-components";
import {TextButton} from "./buttons";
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
 * A dialog button: the secondary one. The accent answer and the red one are `PrimaryButton` and
 * `DangerButton` in `buttons.tsx`, which keep this size and add only their own ink, so a dialog
 * names the one it means instead of a flag on a shared button. A dialog that needs another size
 * builds on all three with `styled(...)`.
 */
export const DialogButton = TextButton;
