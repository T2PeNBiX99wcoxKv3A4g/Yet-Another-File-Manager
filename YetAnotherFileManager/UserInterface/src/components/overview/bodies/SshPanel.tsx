import {useCallback, useEffect, useState} from "react";
import type {MouseEvent} from "react";
import styled from "styled-components";
import {Native, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {Panel} from "../../../panels/types";
import {wantsNewTab} from "../../../shortcuts";
import {connectSavedSsh, sshConnectionName, sshConnectionTarget} from "../../../sshPrompt";
import {disconnectSsh, forgetSshHostKey, getSshStatus, type SshConnectionStatus} from "../../../api/ssh";
import type {SshConnection, SshKey} from "../../../api/settings";
import {releaseRemovedKeys} from "../../../sshKeys";
import {MetaTag} from "../../../ui/atoms";
import {ConfirmDialog} from "../../ConfirmDialog";
import {ContextMenu, type ContextMenuItem} from "../../ContextMenu";
import {CrossIcon, PencilIcon, PlusIcon, TerminalIcon} from "../../Icons";
import {SshConnectionDialog} from "../../SshConnectionDialog";
import {useOverviewPanel} from "../context";
import {
    AddFolder,
    Card,
    CardText,
    DriveContent,
    DriveMeta,
    Empty,
    Glyph,
    Meta,
    Places,
    Row,
    RowText,
    Rows,
} from "../styles";

interface ConnectionMenu {
    x: number;
    y: number;
    connection: SshConnection;
}

/** Saved SSH/SFTP profiles; clicking a profile connects and opens its remote folder. */
export function SshPanel({panel}: {panel: Panel}) {
    const t = useTranslation();
    const {settings, save, editing, onOpen} = useOverviewPanel();
    const connections = settings?.sshConnections ?? [];
    const [statuses, setStatuses] = useState<SshConnectionStatus[]>([]);
    const [busyId, setBusyId] = useState<string | null>(null);
    const [menu, setMenu] = useState<ConnectionMenu | null>(null);
    const [connectionDialog, setConnectionDialog] = useState<{connection: SshConnection | null} | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<SshConnection | null>(null);

    const refreshStatuses = useCallback(() => {
        if (!Native.available)
            return;

        void getSshStatus().then(setStatuses, () => undefined);
    }, []);

    useEffect(() => {
        if (!Native.available)
            return;

        refreshStatuses();
        return Native.on((evt) => {
            if ((evt as {type?: string}).type === "ssh.changed")
                refreshStatuses();
        });
    }, [refreshStatuses]);

    const statusById = new Map(statuses.map((status) => [status.id, status]));

    const connect = async (connection: SshConnection, newTab: boolean) => {
        if (editing || busyId !== null)
            return;

        setBusyId(connection.id);
        try {
            const location = await connectSavedSsh(connection, t);
            if (location) {
                refreshStatuses();
                onOpen(location, newTab);
            }
        } finally {
            setBusyId(null);
        }
    };

    const disconnect = async (connection: SshConnection) => {
        try {
            setStatuses(await disconnectSsh(connection.id));
        } catch {
            refreshStatuses();
        }
    };

    const forgetHostKey = async (connection: SshConnection) => {
        try {
            setStatuses(await forgetSshHostKey(connection.id));
        } catch {
            refreshStatuses();
        }
    };

    const saveConnection = async (connection: SshConnection) => {
        const current = settings?.sshConnections ?? [];
        const exists = current.some((item) => item.id === connection.id);
        const next = exists
            ? current.map((item) => item.id === connection.id ? connection : item)
            : [...current, connection];

        await save({sshConnections: next});
        setConnectionDialog(null);
    };

    const saveKeys = async (keys: SshKey[]) => {
        const released = releaseRemovedKeys(settings?.sshConnections ?? [], settings?.sshKeys ?? [], keys);
        await save(released ? {sshKeys: keys, sshConnections: released} : {sshKeys: keys});
    };

    const confirmDelete = async () => {
        const target = deleteTarget;
        if (!target)
            return;

        setDeleteTarget(null);
        const next = (settings?.sshConnections ?? []).filter((item) => item.id !== target.id);
        try {
            await save({sshConnections: next});
        } catch {
            return;
        }

        if (statusById.get(target.id)?.connected)
            void disconnectSsh(target.id).then(setStatuses, () => refreshStatuses());
    };

    const openMenu = (event: MouseEvent<HTMLElement>, connection: SshConnection) => {
        if (editing)
            return;

        event.preventDefault();
        event.stopPropagation();
        setMenu({x: event.clientX, y: event.clientY, connection});
    };

    const editActions = (connection: SshConnection) => (
        <InlineActions>
            <ActionButton
                onClick={(event) => {
                    event.stopPropagation();
                    setConnectionDialog({connection});
                }}
                title={t("edit")}
                type="button"
            >
                <PencilIcon size={11}/>
            </ActionButton>
            <ActionButton
                $danger
                onClick={(event) => {
                    event.stopPropagation();
                    setDeleteTarget(connection);
                }}
                title={t("delete")}
                type="button"
            >
                <CrossIcon size={11}/>
            </ActionButton>
        </InlineActions>
    );

    const statusTag = (connection: SshConnection) => {
        const state = busyId === connection.id
            ? "busy"
            : statusById.get(connection.id)?.connected ? "connected" : "disconnected";

        return (
            <StateTag $state={state} filled padding="1px 7px" size={9.5}>
                {state === "busy"
                    ? t("connecting")
                    : state === "connected" ? t("connected") : t("disconnected")}
            </StateTag>
        );
    };

    const addButton = (
        <AddButton
            $row={panel.view === "list"}
            onClick={() => setConnectionDialog({connection: null})}
            title={t("add_connection")}
            type="button"
        >
            {panel.view === "list"
                ? <PlusIcon size={15}/>
                : <Glyph><PlusIcon size={15}/></Glyph>}
            {panel.view === "list"
                ? (
                    <RowText>
                        <strong>{t("add_connection")}</strong>
                    </RowText>
                )
                : (
                    <CardText>
                        <strong>{t("add_connection")}</strong>
                    </CardText>
                )}
        </AddButton>
    );

    const menuItems: ContextMenuItem[] = [];
    if (menu) {
        const connection = menu.connection;
        const connected = statusById.get(connection.id)?.connected ?? false;
        menuItems.push({
            label: t("connect"),
            onSelect: () => void connect(connection, false),
            disabled: busyId !== null,
        });
        if (connected) {
            menuItems.push({
                label: t("disconnect"),
                onSelect: () => void disconnect(connection),
            });
        }
        menuItems.push(
            {
                label: t("edit"),
                onSelect: () => setConnectionDialog({connection}),
                separatorBefore: true,
            },
            {
                label: t("forget_host_key"),
                onSelect: () => void forgetHostKey(connection),
            },
            {
                label: t("delete"),
                onSelect: () => setDeleteTarget(connection),
                danger: true,
                separatorBefore: true,
            },
        );
    }

    const overlays = (
        <>
            {connectionDialog && (
                <SshConnectionDialog
                    connection={connectionDialog.connection}
                    key={connectionDialog.connection?.id ?? "new"}
                    keys={settings?.sshKeys ?? []}
                    onSaveKeys={saveKeys}
                    onCancel={() => setConnectionDialog(null)}
                    onSave={saveConnection}
                />
            )}
            <ConfirmDialog
                confirmLabel={t("delete")}
                danger
                message={deleteTarget
                    ? t("delete_connection_question", {name: sshConnectionName(deleteTarget)})
                    : ""}
                onCancel={() => setDeleteTarget(null)}
                onConfirm={() => void confirmDelete()}
                open={deleteTarget !== null}
                title={t("delete_connection")}
            />
            {menu && (
                <ContextMenu
                    items={menuItems}
                    onClose={() => setMenu(null)}
                    x={menu.x}
                    y={menu.y}
                />
            )}
        </>
    );

    if (connections.length === 0) {
        return (
            <>
                <Empty>{t("no_ssh_connections_yet")}</Empty>
                <EmptyAdd>{addButton}</EmptyAdd>
                {overlays}
            </>
        );
    }

    if (panel.view === "grid") {
        return (
            <>
                <Places>
                    {connections.map((connection) => {
                        const name = sshConnectionName(connection);
                        const target = sshConnectionTarget(connection);

                        return (
                            <Card
                                key={connection.id}
                                $plain={editing}
                                onClick={(event) => {
                                    if (!editing)
                                        void connect(connection, wantsNewTab(event));
                                }}
                                onContextMenu={(event) => {
                                    if (!editing)
                                        openMenu(event, connection);
                                }}
                                title={target}
                            >
                                <DriveContent>
                                    <Glyph><TerminalIcon size={18}/></Glyph>
                                    <CardTextFlex>
                                        <strong>{name}</strong>
                                        <DriveMeta>{target}</DriveMeta>
                                    </CardTextFlex>
                                    {editing ? editActions(connection) : statusTag(connection)}
                                </DriveContent>
                            </Card>
                        );
                    })}
                    {editing && addButton}
                </Places>
                {overlays}
            </>
        );
    }

    return (
        <>
            <Rows>
                {connections.map((connection) => {
                    const name = sshConnectionName(connection);
                    const target = sshConnectionTarget(connection);

                    return (
                        <Row
                            key={connection.id}
                            onClick={(event) => {
                                if (!editing)
                                    void connect(connection, wantsNewTab(event));
                            }}
                            onContextMenu={(event) => {
                                if (!editing)
                                    openMenu(event, connection);
                            }}
                            title={target}
                            type="button"
                        >
                            <TerminalIcon size={15}/>
                            <RowText>
                                <strong>{name}</strong>
                                <Meta>{target}</Meta>
                            </RowText>
                            {editing ? editActions(connection) : statusTag(connection)}
                        </Row>
                    );
                })}
                {editing && addButton}
            </Rows>
            {overlays}
        </>
    );
}

const CardTextFlex = styled(CardText)`
    flex: 1;
    overflow: hidden;

    strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`;

const AddButton = styled(AddFolder)`
    width: 100%;
`;

const EmptyAdd = styled.div`
    margin-top: 8px;
`;

const InlineActions = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;
`;

const ActionButton = styled.button<{ $danger?: boolean }>`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: ${({$danger}) => $danger
            ? "rgba(248, 113, 113, 0.16)"
            : "rgba(var(--accent-secondary-rgb), 0.24)"};
        color: ${({$danger}) => $danger ? "#fca5a5" : "var(--text-primary)"};
    }
`;

const StateTag = styled(MetaTag)<{ $state: "connected" | "disconnected" | "busy" }>`
    margin-left: auto;
    font-family: inherit;
    background: ${({$state}) => $state === "connected"
        ? "rgba(var(--accent-rgb), 0.14)"
        : $state === "busy"
            ? "rgba(251, 191, 36, 0.14)"
            : "rgba(148, 163, 184, 0.12)"};
    color: ${({$state}) => $state === "connected"
        ? "var(--accent-primary)"
        : $state === "busy"
            ? "#fcd34d"
            : "var(--text-muted)"};
`;
