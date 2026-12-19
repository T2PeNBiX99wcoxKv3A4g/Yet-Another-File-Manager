import {useState} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {clearFrequent, clearRecent} from "../../api/files";
import type {SshConnection, SshKey} from "../../api/settings";
import type {Panel} from "../../panels/types";
import {releaseRemovedKeys} from "../../sshKeys";
import {SshConnectionDialog} from "../SshConnectionDialog";
import {SshKeysDialog} from "../SshKeysDialog";
import {useOverviewPanel} from "./context";
import {Ghost} from "./styles";

export function RecentActions() {
    const t = useTranslation();
    const {onRecentCleared} = useOverviewPanel();

    return (
        <Ghost onClick={() => void clearRecent().then(onRecentCleared)}
               title={t("clear")} type="button">
            {t("clear")}
        </Ghost>
    );
}

export function FrequentActions() {
    const t = useTranslation();
    const {onHistoryChanged} = useOverviewPanel();

    return (
        <Ghost
            onClick={() => void clearFrequent().then(() => onHistoryChanged?.())}
            title={t("clear_the_frequent_list")}
            type="button"
        >
            {t("clear")}
        </Ghost>
    );
}

export function FolderActions({panel}: {panel: Panel}) {
    const t = useTranslation();
    const {homePath, onOpen} = useOverviewPanel();

    return (
        <Ghost onClick={() => onOpen(panel.path ?? homePath)}
               title={t("open_folder")} type="button">
            {t("open")}
        </Ghost>
    );
}

export function SshActions() {
    const t = useTranslation();
    const {settings, save} = useOverviewPanel();
    const [open, setOpen] = useState(false);
    const [keysOpen, setKeysOpen] = useState(false);

    const add = async (connection: SshConnection) => {
        if (!settings)
            return;
        await save({sshConnections: [...(settings.sshConnections ?? []), connection]});
        setOpen(false);
    };

    const saveKeys = async (keys: SshKey[]) => {
        if (!settings)
            return;
        const released = releaseRemovedKeys(settings.sshConnections ?? [], settings.sshKeys ?? [], keys);
        await save(released ? {sshKeys: keys, sshConnections: released} : {sshKeys: keys});
    };

    return (
        <>
            <Ghost onClick={() => setKeysOpen(true)} title={t("manage_ssh_keys")} type="button">
                {t("manage_ssh_keys")}
            </Ghost>
            <Ghost onClick={() => setOpen(true)} title={t("add_connection")} type="button">
                {t("add_connection")}
            </Ghost>
            {open && (
                <SshConnectionDialog
                    connection={null}
                    keys={settings?.sshKeys ?? []}
                    onSaveKeys={saveKeys}
                    onCancel={() => setOpen(false)}
                    onSave={add}
                />
            )}
            {keysOpen && (
                <SshKeysDialog
                    keys={settings?.sshKeys ?? []}
                    onCancel={() => setKeysOpen(false)}
                    onSave={async (keys) => {
                        await saveKeys(keys);
                        setKeysOpen(false);
                    }}
                />
            )}
        </>
    );
}
