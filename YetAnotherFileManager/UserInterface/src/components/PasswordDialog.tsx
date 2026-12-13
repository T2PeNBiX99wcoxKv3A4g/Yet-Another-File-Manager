import {useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {setPasswordAsker} from "../api/dialogs";
import {DialogActions, DialogButton, DialogCard, DialogOverlay, DialogTitle} from "../ui/dialog";
import {useDialogKeys} from "../ui/dialogKeys";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

interface Prompt {
    archive: string;
    wrong: boolean;
}

/** Asks for an archive password and resolves with null when the user cancels. */
export function PasswordDialog() {
    const t = useTranslation();
    const [prompt, setPrompt] = useState<Prompt | null>(null);
    const [value, setValue] = useState("");
    const resolve = useRef<((password: string | null) => void) | null>(null);
    const input = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        setPasswordAsker((archive, wrong) => new Promise<string | null>((done) => {
            resolve.current = done;
            setValue("");
            setPrompt({archive, wrong});
        }));

        return () => setPasswordAsker(null);
    }, []);

    const close = (password: string | null) => {
        const done = resolve.current;
        resolve.current = null;
        setPrompt(null);
        done?.(password);
    };

    // The field has the focus, not a button, and it takes Enter itself; only Escape is the dialog's.
    useDialogKeys({onCancel: () => close(null), initialFocus: input, open: prompt !== null, stopOtherKeys: false});

    if (!prompt)
        return null;

    const submit = () => {
        if (value.length > 0)
            close(value);
    };

    return createPortal(
        <DialogOverlay $zIndex={3000} onPointerDown={(event) => {
            if (event.target === event.currentTarget) close(null);
        }}>
            <Card role="dialog" aria-modal="true">
                <DialogTitle>{t("archive_password")}</DialogTitle>
                <Body>
                    {prompt.wrong
                        ? t("that_password_did_not_open_the_archive_try_again")
                        : t("this_archive_is_encrypted_enter_its_password")}
                </Body>
                <ArchiveName title={prompt.archive}>{prompt.archive}</ArchiveName>
                <Input
                    onChange={(event) => setValue(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            event.preventDefault();
                            submit();
                        } else if (event.key === "Escape") {
                            event.preventDefault();
                            close(null);
                        }
                    }}
                    ref={input}
                    spellCheck={false}
                    type="password"
                    value={value}
                />
                <Actions>
                    <DialogButton onClick={() => close(null)} type="button">{t("cancel")}</DialogButton>
                    <DialogButton $primary disabled={value.length === 0} onClick={submit} type="button">
                        {t("ok")}
                    </DialogButton>
                </Actions>
            </Card>
        </DialogOverlay>,
        document.body,
    );
}

const Card = styled(DialogCard)`
    width: min(430px, 100%);
`;

const Body = styled.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`;

const ArchiveName = styled.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Input = styled.input`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    outline: 0;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;

    &:focus {
        border-color: var(--border-color-focus);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`;

const Actions = styled(DialogActions)`
    margin-top: 16px;
`;
