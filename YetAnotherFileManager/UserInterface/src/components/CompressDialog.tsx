import {useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import type {CompressOptions} from "../api/operations";
import {requestFolder} from "../folder-picker";
import {PrimaryButton, TextButton} from "../ui/buttons";
import {DialogActions, DialogCard, DialogOverlay, DialogTitle} from "../ui/dialog";
import {InlineInput} from "../ui/inputs";
import {useDialogKeys} from "../ui/dialogKeys";
import {SelectMenu} from "./SelectMenu";
import {type LocalizationKey, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

const Formats: { value: CompressOptions["format"]; label: string; extension: string; level: boolean }[] = [
    {value: "zip", label: "zip_archive", extension: ".zip", level: true},
    {value: "zipx", label: "zipx_archive", extension: ".zipx", level: true},
    {value: "7z", label: "k_7z_archive_lzma2", extension: ".7z", level: false},
    {value: "tar", label: "tar_archive", extension: ".tar", level: false},
    {value: "tar.gz", label: "tar_g_zip", extension: ".tar.gz", level: true},
    {value: "tar.bz2", label: "tar_b_zip2", extension: ".tar.bz2", level: false},
];

const Methods = [
    {value: "default", label: "automatic"},
    {value: "store", label: "store_no_compression"},
    {value: "deflate", label: "deflate"},
    {value: "deflate64", label: "deflate64"},
    {value: "bzip2", label: "b_zip2"},
    {value: "lzma", label: "lzma"},
    {value: "xz", label: "XZ"},
    {value: "ppmd", label: "pp_md"},
];

const Encryptions = [
    {value: "none", label: "none"},
    {value: "zipcrypto", label: "zip_crypto"},
    {value: "aes128", label: "aes_128"},
    {value: "aes192", label: "aes_192"},
    {value: "aes256", label: "aes_256"},
];

const SevenZipEncryptions = Encryptions.filter((item) => item.value === "none" || item.value === "aes256");

const Splits = [
    {value: "0", label: "No split"},
    {value: String(10 * 1024 * 1024), label: "10 MB"},
    {value: String(50 * 1024 * 1024), label: "50 MB"},
    {value: String(100 * 1024 * 1024), label: "100 MB"},
    {value: String(500 * 1024 * 1024), label: "500 MB"},
    {value: String(1024 * 1024 * 1024), label: "1 GB"},
    {value: String(2 * 1024 * 1024 * 1024), label: "2 GB"},
];

const Levels = [
    {value: "0", label: "store_no_compression"},
    {value: "1", label: "fastest"},
    {value: "5", label: "normal"},
    {value: "9", label: "maximum"},
    {value: "-1", label: "automatic"},
];

export function CompressDialog({initialDirectory, initialName, onCancel, onCompress}: {
    initialDirectory: string;
    initialName: string;
    onCancel: () => void;
    onCompress: (options: CompressOptions) => Promise<boolean>;
}) {
    const t = useTranslation();
    const nameInput = useRef<HTMLInputElement | null>(null);
    const [directory, setDirectory] = useState(initialDirectory);
    const [name, setName] = useState(initialName);
    const [format, setFormat] = useState<CompressOptions["format"]>("zip");
    const [level, setLevel] = useState("5");
    const [method, setMethod] = useState("default");
    const [encryption, setEncryption] = useState("none");
    const [password, setPassword] = useState("");
    const [encryptHeader, setEncryptHeader] = useState(false);
    const [split, setSplit] = useState("0");
    const [busy, setBusy] = useState(false);

    // The proposed name has the focus, selected whole, so the dialog opens ready to be typed over.
    useDialogKeys({onCancel, initialFocus: nameInput});

    useEffect(() => {
        nameInput.current?.select();
    }, []);

    const chosenFormat = Formats.find((item) => item.value === format) ?? Formats[0];
    const zipFormat = format === "zip" || format === "zipx";
    const canEncrypt = zipFormat || format === "7z";
    const encryptions = format === "7z" ? SevenZipEncryptions : Encryptions;
    const encrypted = canEncrypt && encryption !== "none";
    const canEncryptHeader = format === "7z" && encryption !== "none";
    const canSplit = format === "zip" || format === "7z";
    const submit = async () => {
        if (busy || !name.trim() || !directory) return;
        if (encrypted && password.length === 0) return;
        setBusy(true);
        const work = onCompress({
            directory,
            name: name.trim(),
            format,
            level: chosenFormat.level ? Number(level) : 0,
            method: zipFormat ? method : format === "7z" ? null : null,
            encryption: canEncrypt ? encryption : "none",
            password: encrypted ? password : undefined,
            encryptHeader: canEncryptHeader && encryptHeader,
            splitSize: canSplit ? Number(split) : 0,
        });

        // The dialog closes at once: the status center owns the archive while it is written, and
        // its stop button has to be reachable while a long compression runs.
        onCancel();
        await work;
    };

    return createPortal(
        <DialogOverlay
            $zIndex={3600}
            onPointerDown={(event) => {
                if (event.target === event.currentTarget && !busy) onCancel();
            }}
        >
            <Card aria-modal="true" role="dialog">
                <Title>{t("compress_to")}</Title>
                <Field>
                    <Label>{t("archive_name")}</Label>
                    <NameInput
                        onChange={(event) => setName(event.target.value)}
                        ref={nameInput}
                        value={name}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") void submit();
                        }}
                    />
                    <Extension>{chosenFormat.extension}</Extension>
                </Field>
                <Field>
                    <Label>{t("format")}</Label>
                    <SelectMenu
                        onChange={(value) => {
                            const next = value as CompressOptions["format"];
                            setFormat(next);
                            if (next !== "7z") setEncryptHeader(false);
                            if (next !== "zip" && next !== "zipx" && next !== "7z") {
                                setEncryption("none");
                                setPassword("");
                            } else if (next === "7z" && encryption !== "none" && encryption !== "aes256") {
                                setEncryption("aes256");
                            }
                        }}
                        options={Formats.map((item) => ({value: item.value, label: t(item.label as LocalizationKey)}))}
                        value={format}
                        width={236}
                        zIndex={3700}
                    />
                </Field>
                <Field>
                    <Label>{t("method")}</Label>
                    <SelectMenu
                        disabled={!zipFormat}
                        onChange={setMethod}
                        options={Methods.map((item) => ({...item, label: t(item.label as LocalizationKey)}))}
                        value={zipFormat ? method : "default"}
                        width={236}
                        zIndex={3700}
                    />
                </Field>
                <Field>
                    <Label>{t("encryption")}</Label>
                    <SelectMenu
                        disabled={!canEncrypt}
                        onChange={(value) => {
                            setEncryption(value);
                            if (value === "none") {
                                setPassword("");
                                setEncryptHeader(false);
                            }
                        }}
                        options={encryptions.map((item) => ({...item, label: t(item.label as LocalizationKey)}))}
                        value={canEncrypt ? encryption : "none"}
                        width={236}
                        zIndex={3700}
                    />
                </Field>
                {encrypted && (
                    <Field>
                        <Label>{t("password")}</Label>
                        <NameInput
                            autoFocus
                            onChange={(event) => setPassword(event.target.value)}
                            type="password"
                            value={password}
                        />
                    </Field>
                )}
                {canEncryptHeader && (
                    <Field>
                        <Label />
                        <Choice>
                            <input
                                checked={encryptHeader}
                                onChange={(event) => setEncryptHeader(event.target.checked)}
                                type="checkbox"
                            />
                            <span>{t("encrypt_file_names")}</span>
                        </Choice>
                    </Field>
                )}
                <Field>
                    <Label>{t("split_volumes")}</Label>
                    <SelectMenu
                        disabled={!canSplit}
                        onChange={setSplit}
                        options={Splits.map((item) => ({...item, label: t(item.label as LocalizationKey)}))}
                        value={canSplit ? split : "0"}
                        width={236}
                        zIndex={3700}
                    />
                </Field>
                <Field>
                    <Label>{t("compression_level")}</Label>
                    <SelectMenu
                        disabled={!chosenFormat.level}
                        onChange={setLevel}
                        options={Levels.map((item) => ({...item, label: t(item.label as LocalizationKey)}))}
                        value={chosenFormat.level ? level : format === "tar" ? "0" : "-1"}
                        width={236}
                        zIndex={3700}
                    />
                </Field>
                <Field $stack>
                    <Label>{t("destination")}</Label>
                    <DestinationRow>
                        <Path title={directory}>{directory}</Path>
                        <Button disabled={busy} onClick={() => void requestFolder(directory).then((value) => {
                            if (value) setDirectory(value);
                        })} type="button">{t("choose_folder")}</Button>
                    </DestinationRow>
                </Field>
                <Actions>
                    <Button disabled={busy} onClick={onCancel} type="button">{t("cancel")}</Button>
                    <Primary disabled={busy || !name.trim() || (encrypted && password.length === 0)}
                             onClick={() => void submit()} type="button">
                        {busy ? t("compressing") : t("compress")}
                    </Primary>
                </Actions>
            </Card>
        </DialogOverlay>,
        document.body,
    );
}

const Card = styled(DialogCard)`
    width: min(490px, 100%);
    padding: 18px;
`;

const Title = styled(DialogTitle)`
    margin: 0 0 18px;
`;

const Field = styled.div<{ $stack?: boolean }>`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack}) => $stack && "display: block;"}
`;

const Label = styled.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`;

const NameInput = styled(InlineInput)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`;

const Choice = styled.label`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 7px;
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`;

const Extension = styled.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`;

const DestinationRow = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`;

const Path = styled.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Actions = styled(DialogActions)`
    margin-top: 20px;
`;

/** The small control beside the fields, and the two buttons that close the dialog. */
const Button = styled(TextButton)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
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
