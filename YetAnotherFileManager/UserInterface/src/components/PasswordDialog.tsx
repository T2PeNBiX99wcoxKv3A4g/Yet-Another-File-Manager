import {useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {
    getArchivePasswordState,
    type SavedArchivePassword,
} from "../api/archivePassword";
import {setPasswordAsker} from "../api/dialogs";
import {LockIcon} from "./Icons";
import {PrimaryButton, TextButton} from "../ui/buttons";
import {DialogActions, DialogCard, DialogOverlay, DialogTitle} from "../ui/dialog";
import {Field} from "../ui/inputs";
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
    const [savedPasswords, setSavedPasswords] = useState<SavedArchivePassword[]>([]);
    const resolve = useRef<((password: string | null) => void) | null>(null);
    const input = useRef<HTMLInputElement | null>(null);
    const generation = useRef(0);

    useEffect(() => {
        setPasswordAsker((archive, wrong) => new Promise<string | null>((done) => {
            const token = ++generation.current;
            resolve.current = done;
            setValue("");
            setSavedPasswords([]);
            setPrompt({archive, wrong});

            void getArchivePasswordState().then((state) => {
                if (generation.current === token)
                    setSavedPasswords(state.passwords);
            }, () => undefined);
        }));

        return () => setPasswordAsker(null);
    }, []);

    const close = (password: string | null) => {
        generation.current++;
        const done = resolve.current;
        resolve.current = null;
        setPrompt(null);
        setSavedPasswords([]);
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
                {savedPasswords.length > 0 && (
                    <>
                        <SavedLabel>{t("saved_passwords_click_to_fill")}</SavedLabel>
                        <SavedList>
                            {savedPasswords.map((entry) => (
                                <SavedPick
                                    aria-label={t("fill_saved_password")}
                                    key={entry.password}
                                    onClick={() => {
                                        setValue(entry.password);
                                        input.current?.focus();
                                    }}
                                    title={entry.password}
                                    type="button"
                                >
                                    <LockIcon size={11}/>
                                    <SavedMask>
                                        <SavedFirst>{Array.from(entry.password)[0] ?? ""}</SavedFirst>
                                        <SavedDots>{"•".repeat(8)}</SavedDots>
                                    </SavedMask>
                                </SavedPick>
                            ))}
                        </SavedList>
                    </>
                )}
                <Actions>
                    <TextButton onClick={() => close(null)} type="button">{t("cancel")}</TextButton>
                    <PrimaryButton disabled={value.length === 0} onClick={submit} type="button">
                        {t("ok")}
                    </PrimaryButton>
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

const Input = styled(Field)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`;

const SavedLabel = styled.div`
    margin: 12px 0 6px;
    color: var(--text-muted);
    font-size: 10px;
`;

const SavedList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 112px;
    overflow: auto;
`;

const SavedPick = styled.button`
    display: flex;
    align-items: center;
    width: 100%;
    min-width: 0;
    gap: 7px;
    padding: 6px 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-muted);
    font: inherit;
    text-align: left;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`;

const SavedMask = styled.span`
    display: inline-flex;
    align-items: baseline;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`;

const SavedFirst = styled.span`
    color: var(--text-primary);
`;

const SavedDots = styled.span`
    color: var(--text-muted);
    letter-spacing: 0.08em;
`;

const Actions = styled(DialogActions)`
    margin-top: 16px;
`;
