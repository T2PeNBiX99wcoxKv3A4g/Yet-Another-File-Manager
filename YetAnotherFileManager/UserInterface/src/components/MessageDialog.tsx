import {useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {setMessageAsker} from "../api/dialogs";
import {TextButton} from "../ui/buttons";
import {DialogActions, DialogCard, DialogOverlay, DialogTitle} from "../ui/dialog";
import {useDialogKeys} from "../ui/dialogKeys";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/** The window's themed replacement for `window.alert`; one message at a time. */
export function MessageDialog() {
    const t = useTranslation();
    const [message, setMessage] = useState<string | null>(null);
    const resolve = useRef<(() => void) | null>(null);
    const button = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        setMessageAsker((text) => new Promise<void>((done) => {
            resolve.current = done;
            setMessage(text);
        }));

        return () => setMessageAsker(null);
    }, []);

    const close = () => {
        const done = resolve.current;
        resolve.current = null;
        setMessage(null);
        done?.();
    };

    // A notice has one answer, so both keys do the same thing and the OK button keeps the focus.
    useDialogKeys({onCancel: close, onConfirm: close, initialFocus: button, open: message !== null});

    if (message === null)
        return null;

    return createPortal(
        <DialogOverlay $zIndex={3000} onPointerDown={(event) => {
            if (event.target === event.currentTarget) close();
        }}>
            <Card role="alertdialog" aria-modal="true">
                <DialogTitle>{t("notice")}</DialogTitle>
                <Body>{message}</Body>
                <DialogActions>
                    <TextButton onClick={close} ref={button} type="button">{t("ok")}</TextButton>
                </DialogActions>
            </Card>
        </DialogOverlay>,
        document.body,
    );
}

const Card = styled(DialogCard)`
    width: min(440px, 100%);
`;

const Body = styled.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;
