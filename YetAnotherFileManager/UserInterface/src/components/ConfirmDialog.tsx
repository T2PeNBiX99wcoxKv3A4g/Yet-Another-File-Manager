import {useRef} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {DangerButton, TextButton} from "../ui/buttons";
import {DialogActions, DialogCard, DialogOverlay, DialogTitle} from "../ui/dialog";
import {useDialogKeys} from "../ui/dialogKeys";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

interface ConfirmDialogProps {
    open: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    danger?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

/**
 * The app's own confirmation dialog. The browser's `confirm` is a different window with a
 * different theme, and it blocks the web view; this one is part of the interface.
 */
export function ConfirmDialog({
                                  open, title, message, confirmLabel, danger = false, onConfirm, onCancel,
                              }: ConfirmDialogProps) {
    const t = useTranslation();
    const confirm = useRef<HTMLButtonElement | null>(null);

    // The confirm button has the focus, so Enter activates the answer the dialog was opened for.
    useDialogKeys({onCancel, initialFocus: confirm, open});

    if (!open)
        return null;

    // A destructive question gets the red answer; anything else keeps the plain secondary one the
    // dialog has always shown, so a routine confirmation does not read as a warning.
    const Confirm = danger ? DangerButton : TextButton;

    return createPortal(
        <DialogOverlay
            $zIndex={3000}
            onPointerDown={(event) => {
                if (event.target === event.currentTarget) onCancel();
            }}
        >
            <Card role="alertdialog" aria-modal="true">
                <DialogTitle>{title}</DialogTitle>
                <Message>{message}</Message>
                <DialogActions>
                    <TextButton onClick={onCancel} type="button">{t("cancel")}</TextButton>
                    <Confirm onClick={onConfirm} ref={confirm} type="button">
                        {confirmLabel}
                    </Confirm>
                </DialogActions>
            </Card>
        </DialogOverlay>,
        document.body,
    );
}

const Card = styled(DialogCard)`
    width: min(420px, 100%);
`;

const Message = styled.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;
