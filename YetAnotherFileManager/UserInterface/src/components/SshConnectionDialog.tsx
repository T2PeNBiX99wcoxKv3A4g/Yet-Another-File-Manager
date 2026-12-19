import {type KeyboardEvent, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {type LocalizationKey, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {SshClientKind, SshConnection} from "../api/settings";
import {requestFile} from "../folder-picker";
import {PrimaryButton, TextButton} from "../ui/buttons";
import {DialogActions, DialogCard, DialogOverlay, DialogTitle} from "../ui/dialog";
import {InlineInput} from "../ui/inputs";
import {useDialogKeys} from "../ui/dialogKeys";
import {SelectMenu} from "./SelectMenu";

export interface SshConnectionDialogProps {
    /** The profile being edited, or null to add a new one. */
    connection: SshConnection | null;
    onCancel: () => void;
    onSave: (connection: SshConnection) => Promise<void> | void;
}

const AuthOptions: {value: SshConnection["auth"]; label: LocalizationKey}[] = [
    {value: "password", label: "authentication_password"},
    {value: "key", label: "authentication_private_key"},
];

const ClientOptions: {value: SshClientKind; label: LocalizationKey}[] = [
    {value: "builtin", label: "ssh_client_builtin"},
    {value: "system", label: "ssh_client_system"},
];

function newConnectionId(): string {
    try {
        const uuid = (globalThis.crypto as {randomUUID?: () => string} | undefined)?.randomUUID?.();
        if (uuid)
            return uuid;
    } catch {
        // Fall through to the timestamp id below.
    }

    return `ssh-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Adds or edits one saved SSH/SFTP connection; secrets are asked for when it connects. */
export function SshConnectionDialog({connection, onCancel, onSave}: SshConnectionDialogProps) {
    const t = useTranslation();
    const hostInput = useRef<HTMLInputElement | null>(null);
    const id = useRef(connection?.id ?? newConnectionId());
    const [name, setName] = useState(connection?.name ?? "");
    const [host, setHost] = useState(connection?.host ?? "");
    const [port, setPort] = useState(String(connection?.port ?? 22));
    const [username, setUsername] = useState(connection?.username ?? "");
    const [client, setClient] = useState<SshClientKind>(connection?.client === "system" ? "system" : "builtin");
    const [auth, setAuth] = useState<SshConnection["auth"]>(connection?.auth === "key" ? "key" : "password");
    const [keyPath, setKeyPath] = useState(connection?.keyPath ?? "");
    const [defaultPath, setDefaultPath] = useState(connection?.defaultPath ?? "");
    const [busy, setBusy] = useState(false);

    useDialogKeys({
        onCancel: () => {
            if (!busy)
                onCancel();
        },
        initialFocus: hostInput,
        stopOtherKeys: false,
    });

    const trimmedHost = host.trim();
    const trimmedUsername = username.trim();
    const trimmedPort = port.trim();
    const portNumber = /^\d+$/.test(trimmedPort) ? Number(trimmedPort) : Number.NaN;
    const portValid = Number.isInteger(portNumber) && portNumber >= 1 && portNumber <= 65535;
    const isSystem = client === "system";
    const keyIsPublic = !isSystem && auth === "key" && /\.pub$/i.test(keyPath.trim());
    const canSave = trimmedHost.length > 0 && (isSystem || trimmedUsername.length > 0)
        && portValid && !keyIsPublic && !busy;

    const submit = async () => {
        if (!canSave)
            return;

        const trimmedKey = keyPath.trim();
        const trimmedDefault = defaultPath.trim();
        const next: SshConnection = {
            id: id.current,
            name: name.trim() || (trimmedUsername ? `${trimmedUsername}@${trimmedHost}` : trimmedHost),
            host: trimmedHost,
            port: portNumber,
            username: trimmedUsername,
            auth,
            keyPath: auth === "key" ? (trimmedKey || null) : null,
            defaultPath: trimmedDefault || null,
            client,
        };

        setBusy(true);
        try {
            await onSave(next);
        } catch {
            // Keep the dialog open so the user can correct the connection and try again.
        } finally {
            setBusy(false);
        }
    };

    const onEnter = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            event.preventDefault();
            void submit();
        }
    };

    const chooseKey = () => {
        void requestFile().then((value) => {
            if (value)
                setKeyPath(value);
        });
    };

    return createPortal(
        <DialogOverlay $zIndex={3600} onPointerDown={(event) => {
            if (event.target === event.currentTarget && !busy) onCancel();
        }}>
            <Card aria-modal="true" role="dialog">
                <Title>{connection ? t("edit_connection") : t("add_connection")}</Title>
                <FieldRow>
                    <Label>{t("name")}</Label>
                    <Input
                        onChange={(event) => setName(event.target.value)}
                        onKeyDown={onEnter}
                        value={name}
                    />
                </FieldRow>
                <FieldRow>
                    <Label>{t("ssh_client")}</Label>
                    <SelectMenu
                        onChange={(value) => setClient(value === "system" ? "system" : "builtin")}
                        options={ClientOptions.map((option) => ({value: option.value, label: t(option.label)}))}
                        value={client}
                        width={236}
                        zIndex={3700}
                    />
                </FieldRow>
                {isSystem && <KeyHelp>{t("ssh_system_help")}</KeyHelp>}
                <FieldRow>
                    <Label>{t("host")}</Label>
                    <Input
                        onChange={(event) => setHost(event.target.value)}
                        onKeyDown={onEnter}
                        ref={hostInput}
                        spellCheck={false}
                        value={host}
                    />
                </FieldRow>
                <FieldRow>
                    <Label>{t("port")}</Label>
                    <PortInput
                        inputMode="numeric"
                        onChange={(event) => setPort(event.target.value)}
                        onKeyDown={onEnter}
                        value={port}
                    />
                </FieldRow>
                {!portValid && <ErrorLine>{t("port_invalid")}</ErrorLine>}
                <FieldRow>
                    <Label>{t("username")}</Label>
                    <Input
                        onChange={(event) => setUsername(event.target.value)}
                        onKeyDown={onEnter}
                        spellCheck={false}
                        value={username}
                    />
                </FieldRow>
                {!isSystem && (
                    <FieldRow>
                        <Label>{t("authentication")}</Label>
                        <SelectMenu
                            onChange={(value) => setAuth(value === "key" ? "key" : "password")}
                            options={AuthOptions.map((option) => ({value: option.value, label: t(option.label)}))}
                            value={auth}
                            width={236}
                            zIndex={3700}
                        />
                    </FieldRow>
                )}
                {!isSystem && auth === "key" && (
                    <>
                        <FieldRow>
                            <Label>{t("private_key_path")}</Label>
                            <KeyRow>
                                <Input
                                    onChange={(event) => setKeyPath(event.target.value)}
                                    onKeyDown={onEnter}
                                    placeholder={t("private_key_hint")}
                                    spellCheck={false}
                                    value={keyPath}
                                />
                                <BrowseButton onClick={chooseKey} type="button">
                                    {t("choose_a_file")}
                                </BrowseButton>
                            </KeyRow>
                        </FieldRow>
                        {keyIsPublic
                            ? <ErrorLine>{t("ssh_public_key_selected")}</ErrorLine>
                            : <KeyHelp>{t("private_key_help")}</KeyHelp>}
                    </>
                )}
                <FieldRow>
                    <Label>{t("default_remote_folder")}</Label>
                    <Input
                        onChange={(event) => setDefaultPath(event.target.value)}
                        onKeyDown={onEnter}
                        placeholder={t("default_remote_folder_hint")}
                        spellCheck={false}
                        value={defaultPath}
                    />
                </FieldRow>
                <Actions>
                    <Button disabled={busy} onClick={onCancel} type="button">{t("cancel")}</Button>
                    <Primary disabled={!canSave} onClick={() => void submit()} type="button">
                        {t("save")}
                    </Primary>
                </Actions>
            </Card>
        </DialogOverlay>,
        document.body,
    );
}

const Card = styled(DialogCard)`
    width: min(510px, 100%);
    padding: 18px;
`;

const Title = styled(DialogTitle)`
    margin: 0 0 18px;
`;

const FieldRow = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`;

const Label = styled.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`;

const Input = styled(InlineInput)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`;

const PortInput = styled(Input)`
    flex: 0 0 110px;
`;

const KeyRow = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
`;

const ErrorLine = styled.div`
    margin: -8px 0 12px 124px;
    color: #fca5a5;
    font-size: 10px;
    line-height: 1.45;
`;

const KeyHelp = styled.div`
    margin: -8px 0 12px 124px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.45;
`;

const Actions = styled(DialogActions)`
    margin-top: 20px;
`;

const Button = styled(TextButton)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;

const BrowseButton = styled(Button)`
    flex-shrink: 0;
`;

const Primary = styled(PrimaryButton)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;
