import {useState} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {SshConnection} from "../../../api/settings";
import {wantsNewTab} from "../../../shortcuts";
import {connectSavedSsh, sshConnectionName, sshConnectionTarget} from "../../../sshPrompt";
import {TerminalIcon} from "../../Icons";
import {useSidebarPanel} from "../context";
import {SidebarEmpty} from "../items";
import {Hint, Item, Label} from "../styles";

/** Pinned SSH panel: saved connections open their remote landing folder from the rail. */
export function SshSidebarPanel() {
    const t = useTranslation();
    const {settings, onNavigate} = useSidebarPanel();
    const [busyId, setBusyId] = useState<string | null>(null);
    const connections = settings?.sshConnections ?? [];

    if (connections.length === 0)
        return <SidebarEmpty>{t("no_ssh_connections_yet")}</SidebarEmpty>;

    const connect = async (connection: SshConnection, newTab: boolean) => {
        if (busyId !== null)
            return;

        setBusyId(connection.id);
        try {
            const location = await connectSavedSsh(connection, t);
            if (location)
                onNavigate(location, newTab);
        } finally {
            setBusyId(null);
        }
    };

    return (
        <>
            {connections.map((connection) => {
                const name = sshConnectionName(connection);
                const target = sshConnectionTarget(connection);

                return (
                    <Item
                        $active={false}
                        key={connection.id}
                        onClick={(event) => void connect(connection, wantsNewTab(event))}
                        title={`${name} · ${target}`}
                        type="button"
                    >
                        <TerminalIcon size={16}/>
                        <Label>
                            {name}
                            <Hint>{busyId === connection.id ? t("connecting") : target}</Hint>
                        </Label>
                    </Item>
                );
            })}
        </>
    );
}
