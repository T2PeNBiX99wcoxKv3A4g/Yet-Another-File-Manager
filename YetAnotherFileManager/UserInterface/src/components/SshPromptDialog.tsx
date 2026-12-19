import {useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {
    setSshHostKeyAsker,
    setSshSecretAsker,
    type SshHostKeyPrompt,
    type SshSecretPrompt,
} from "../sshPrompt";
import {PrimaryButton, TextButton} from "../ui/buttons";
import {DialogActions, DialogCard, DialogOverlay, DialogTitle} from "../ui/dialog";
import {Field} from "../ui/inputs";
import {useDialogKeys} from "../ui/dialogKeys";

/** Asks for a connection secret or confirms an unknown host key, mounted once beside the window. */
export function SshPromptDialog() {
    const t = useTranslation();
    const [secretPrompt, setSecretPrompt] = useState<SshSecretPrompt | null>(null);
    const [hostKeyPrompt, setHostKeyPrompt] = useState<SshHostKeyPrompt | null>(null);
    const [value, setValue] = useState("");
    const secretResolve = useRef<((value: string | null) => void) | null>(null);
    const hostKeyResolve = useRef<((trust: boolean) => void) | null>(null);
    const input = useRef<HTMLInputElement | null>(null);
    const trustButton = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        setSshSecretAsker((prompt) => new Promise<string | null>((done) => {
            secretResolve.current = done;
            setValue("");
            setSecretPrompt(prompt);
        }));
        setSshHostKeyAsker((prompt) => new Promise<boolean>((done) => {
            hostKeyResolve.current = done;
            setHostKeyPrompt(prompt);
        }));

        return () => {
            setSshSecretAsker(null);
            setSshHostKeyAsker(null);
        };
    }, []);

    const closeSecret = (answer: string | null) => {
        const done = secretResolve.current;
        secretResolve.current = null;
        setSecretPrompt(null);
        setValue("");
        done?.(answer);
    };

    const closeHostKey = (trust: boolean) => {
        const done = hostKeyResolve.current;
        hostKeyResolve.current = null;
        setHostKeyPrompt(null);
        done?.(trust);
    };

    // The field takes Enter itself, so the secret prompt only claims Escape and leaves other keys to it.
    useDialogKeys({
        onCancel: () => closeSecret(null),
        initialFocus: input,
        open: secretPrompt !== null,
        stopOtherKeys: false,
    });
    useDialogKeys({
        onCancel: () => closeHostKey(false),
        initialFocus: trustButton,
        open: hostKeyPrompt !== null,
    });

    if (secretPrompt) {
        const submit = () => {
            if (value.length > 0)
                closeSecret(value);
        };
        const isPassword = secretPrompt.kind === "password";

        return createPortal(
            <DialogOverlay $zIndex={3000} onPointerDown={(event) => {
                if (event.target === event.currentTarget) closeSecret(null);
            }}>
                <Card role="dialog" aria-modal="true">
                    <DialogTitle>{isPassword ? t("password_prompt") : t("passphrase_prompt")}</DialogTitle>
                    <Body $error={Boolean(secretPrompt.error)}>
                        {secretPrompt.error ?? (isPassword
                            ? t("password_prompt_message")
                            : t("passphrase_prompt_message"))}
                    </Body>
                    <ConnectionName title={secretPrompt.connectionLabel}>
                        {secretPrompt.connectionLabel}
                    </ConnectionName>
                    <Input
                        onChange={(event) => setValue(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") {
                                event.preventDefault();
                                submit();
                            } else if (event.key === "Escape") {
                                event.preventDefault();
                                closeSecret(null);
                            }
                        }}
                        ref={input}
                        spellCheck={false}
                        type="password"
                        value={value}
                    />
                    <Actions>
                        <TextButton onClick={() => closeSecret(null)} type="button">{t("cancel")}</TextButton>
                        <PrimaryButton disabled={value.length === 0} onClick={submit} type="button">
                            {t("ok")}
                        </PrimaryButton>
                    </Actions>
                </Card>
            </DialogOverlay>,
            document.body,
        );
    }

    if (hostKeyPrompt) {
        return createPortal(
            <DialogOverlay $zIndex={3000} onPointerDown={(event) => {
                if (event.target === event.currentTarget) closeHostKey(false);
            }}>
                <Card role="dialog" aria-modal="true">
                    <DialogTitle>{t("host_key_title")}</DialogTitle>
                    <Body>
                        {t("host_key_message", {host: hostKeyPrompt.host, port: hostKeyPrompt.port})}
                    </Body>
                    <ConnectionName title={hostKeyPrompt.connectionLabel}>
                        {hostKeyPrompt.connectionLabel}
                    </ConnectionName>
                    <Details>
                        <DetailLabel>{t("host_key_algorithm")}</DetailLabel>
                        <DetailValue>{hostKeyPrompt.algorithm}</DetailValue>
                        <DetailLabel>{t("host_key_fingerprint")}</DetailLabel>
                        <Fingerprint>{hostKeyPrompt.fingerprint}</Fingerprint>
                    </Details>
                    <Actions>
                        <TextButton onClick={() => closeHostKey(false)} type="button">{t("cancel")}</TextButton>
                        <PrimaryButton onClick={() => closeHostKey(true)} ref={trustButton} type="button">
                            {t("trust_and_connect")}
                        </PrimaryButton>
                    </Actions>
                </Card>
            </DialogOverlay>,
            document.body,
        );
    }

    return null;
}

const Card = styled(DialogCard)`
    width: min(460px, 100%);
`;

const Body = styled.p<{ $error?: boolean }>`
    margin: 0 0 8px;
    color: ${({$error}) => $error ? "#fca5a5" : "var(--text-secondary)"};
    font-size: 12px;
    line-height: 1.55;
`;

const ConnectionName = styled.div`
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

const Details = styled.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 5px 10px;
    align-items: baseline;
    margin-bottom: 4px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    font-size: 11px;
`;

const DetailLabel = styled.span`
    color: var(--text-muted);
`;

const DetailValue = styled.span`
    color: var(--text-primary);
    font-family: var(--font-mono);
    overflow-wrap: anywhere;
`;

const Fingerprint = styled(DetailValue)`
    font-size: 10px;
    line-height: 1.5;
`;

const Actions = styled(DialogActions)`
    margin-top: 16px;
`;
