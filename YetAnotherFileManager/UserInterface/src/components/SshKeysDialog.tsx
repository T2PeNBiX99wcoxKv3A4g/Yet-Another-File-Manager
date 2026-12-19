import {useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {showMessage} from "../api/dialogs";
import type {SshKey} from "../api/settings";
import {requestFile} from "../folder-picker";
import {isPublicKeyPath, newSshId, sshKeyName, sshKeyPathKey} from "../sshKeys";
import {PrimaryButton, TextButton} from "../ui/buttons";
import {DialogActions, DialogCard, DialogOverlay, DialogTitle} from "../ui/dialog";
import {InlineInput} from "../ui/inputs";
import {useDialogKeys} from "../ui/dialogKeys";
import {CrossIcon, PlusIcon} from "./Icons";

export interface SshKeysDialogProps {
    keys: readonly SshKey[];
    onCancel: () => void;
    onSave: (keys: SshKey[]) => Promise<void> | void;
}

/** Manages the key files the built-in SSH client can pick without pasting a path again. */
export function SshKeysDialog({keys, onCancel, onSave}: SshKeysDialogProps) {
    const t = useTranslation();
    const saveButton = useRef<HTMLButtonElement | null>(null);
    const [entries, setEntries] = useState<SshKey[]>(() => keys.map((key) => ({...key})));
    const [busy, setBusy] = useState(false);

    useDialogKeys({
        onCancel: () => {
            if (!busy)
                onCancel();
        },
        initialFocus: saveButton,
        stopOtherKeys: false,
    });

    const addKey = async () => {
        const path = await requestFile();
        if (!path)
            return;
        if (isPublicKeyPath(path)) {
            await showMessage(t("ssh_public_key_selected"));
            return;
        }

        const clean = path.trim();
        const pathKey = sshKeyPathKey(clean);
        if (entries.some((key) => sshKeyPathKey(key.path) === pathKey))
            return;

        setEntries((current) => [
            ...current,
            {id: newSshId("key"), name: sshKeyName(clean), path: clean},
        ]);
    };

    const rename = (id: string, name: string) => {
        setEntries((current) => current.map((key) => key.id === id ? {...key, name} : key));
    };

    const remove = (id: string) => {
        setEntries((current) => current.filter((key) => key.id !== id));
    };

    const save = async () => {
        if (busy)
            return;

        setBusy(true);
        try {
            await onSave(entries.map((key) => ({
                ...key,
                name: key.name.trim() || sshKeyName(key.path),
            })));
        } catch {
            // Keep the dialog open so a failed settings save can be retried.
        } finally {
            setBusy(false);
        }
    };

    return createPortal(
        <DialogOverlay $zIndex={3600} onPointerDown={(event) => {
            if (event.target === event.currentTarget && !busy) onCancel();
        }}>
            <Card aria-modal="true" role="dialog">
                <Title>{t("manage_ssh_keys")}</Title>
                <Note>{t("ssh_keys_note")}</Note>
                {entries.length === 0
                    ? <Empty>{t("no_ssh_keys_yet")}</Empty>
                    : (
                        <Rows>
                            {entries.map((key) => (
                                <KeyRow key={key.id}>
                                    <Input
                                        aria-label={t("name")}
                                        onChange={(event) => rename(key.id, event.target.value)}
                                        spellCheck={false}
                                        value={key.name}
                                    />
                                    <Path title={key.path}>{key.path}</Path>
                                    <Remove
                                        onClick={() => remove(key.id)}
                                        title={t("remove")}
                                        type="button"
                                    >
                                        <CrossIcon size={10}/>
                                    </Remove>
                                </KeyRow>
                            ))}
                        </Rows>
                    )}
                <AddRow>
                    <TextButton onClick={() => void addKey()} type="button">
                        <PlusIcon size={12}/>{t("add_key")}
                    </TextButton>
                </AddRow>
                <Actions>
                    <Button disabled={busy} onClick={onCancel} type="button">{t("cancel")}</Button>
                    <Primary disabled={busy} onClick={() => void save()} ref={saveButton} type="button">
                        {t("save")}
                    </Primary>
                </Actions>
            </Card>
        </DialogOverlay>,
        document.body,
    );
}

const Card = styled(DialogCard)`
    width: min(580px, 100%);
    padding: 18px;
`;

const Title = styled(DialogTitle)`
    margin: 0 0 8px;
`;

const Note = styled.p`
    margin: 0 0 14px;
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`;

const Empty = styled.p`
    margin: 0 0 6px;
    padding: 14px 12px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    color: var(--text-secondary);
    font-size: 11px;
    line-height: 1.5;
`;

const Rows = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 260px;
    overflow-y: auto;
`;

const KeyRow = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`;

const Input = styled(InlineInput)`
    flex: 0 0 150px;
    height: 28px;
    padding: 0 7px;
    font-size: 11px;
`;

const Path = styled.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Remove = styled.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: rgba(239, 68, 68, 0.14);
        color: #f87171;
    }
`;

const AddRow = styled.div`
    margin-top: 10px;
`;

const Actions = styled(DialogActions)`
    margin-top: 16px;
`;

const Button = styled(TextButton)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`;

const Primary = styled(PrimaryButton)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`;
