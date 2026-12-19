import {useEffect, useState} from "react";
import styled from "styled-components";
import {Native, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {cardSurface} from "../../../ui/panel";
import {MetaTag} from "../../../ui/atoms";
import {wantsNewTab} from "../../../shortcuts";
import {ContextMenu} from "../../ContextMenu";
import {locationMenuItems} from "../../EntryMenu";
import {GlobeIcon, ServerIcon} from "../../Icons";
import {
    getSharePeers,
    pairShareDevice,
    refreshSharePeers,
    shareLocation,
    type SharePeerInfo,
} from "../../../api/share";
import {useOverviewPanel} from "../context";
import {Empty, Meta, Row, RowText} from "../styles";

/** Devices found on the network; a paired one lists the folders it offers the app. */
export function SharePanel() {
    const t = useTranslation();
    const {onOpen, platform} = useOverviewPanel();
    const [peers, setPeers] = useState<SharePeerInfo[]>([]);
    const [busy, setBusy] = useState<string | null>(null);
    const [manualAddress, setManualAddress] = useState("");
    const [shareMenu, setShareMenu] = useState<{ x: number; y: number; location: string } | null>(null);

    // Sharing devices are pushed by the host whenever discovery or a catalogue changes.
    useEffect(() => {
        if (!Native.available) return;

        void refreshSharePeers().then(setPeers, () => undefined);

        return Native.on((evt) => {
            if ((evt as { type?: string }).type === "share.peers")
                void getSharePeers().then(setPeers, () => undefined);
        });
    }, []);

    const pair = async (peer: SharePeerInfo) => {
        setBusy(peer.id);
        try {
            await pairShareDevice(peer.host, peer.port);
        } finally {
            setBusy(null);
        }
    };

    /** Direct pairing covers networks where broadcast discovery is blocked. */
    const pairManual = async () => {
        const value = manualAddress.trim();
        const cut = value.lastIndexOf(":");

        if (cut <= 0)
            return;

        const host = value.slice(0, cut).replace(/^\[|\]$/g, "");
        const port = Number(value.slice(cut + 1));

        if (!Number.isFinite(port) || port <= 0 || port > 65535)
            return;

        setBusy("manual");
        try {
            await pairShareDevice(host, port);
        } finally {
            setBusy(null);
        }
    };

    return (
        <>
            <ShareGroups>
                <ManualPair>
                    <ManualInput
                        onChange={(event) => setManualAddress(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") void pairManual();
                        }}
                        placeholder={t("address_e_g_192_168_1_20_45701")}
                        value={manualAddress}
                    />
                    <PairButton
                        disabled={busy !== null || !manualAddress.includes(":")}
                        onClick={() => void pairManual()}
                        type="button"
                    >
                        {busy === "manual" ? t("pairing") : t("pair_by_address")}
                    </PairButton>
                </ManualPair>

                {peers.length === 0 && (
                    <Empty>{t("no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar")}</Empty>
                )}

                {peers.map((peer) => (
                    <ShareGroup key={peer.id}>
                        <SharePeerHead>
                            <ServerIcon size={14}/>
                            <SharePeerName title={peer.host}>{peer.name}</SharePeerName>
                            <PeerState $online={peer.online} filled padding="1px 7px" size={9.5}>
                                {peer.paired
                                    ? (peer.online ? t("paired") : t("offline"))
                                    : t("not_paired")}
                            </PeerState>
                            {!peer.paired && peer.online && (
                                <PairButton
                                    disabled={busy === peer.id}
                                    onClick={() => void pair(peer)}
                                    type="button"
                                >
                                    {busy === peer.id ? t("pairing") : t("pair")}
                                </PairButton>
                            )}
                        </SharePeerHead>

                        {peer.paired && peer.shares.length === 0 && (
                            <Meta>{t("no_folders_are_shared_with_the_app_on_this_device")}</Meta>
                        )}

                        {peer.shares.map((share) => (
                            <Row
                                key={share.id}
                                onClick={(event) => onOpen(shareLocation(peer.id, share.id), wantsNewTab(event))}
                                onContextMenu={(event) => {
                                    event.preventDefault();
                                    event.stopPropagation();
                                    setShareMenu({
                                        x: event.clientX,
                                        y: event.clientY,
                                        location: shareLocation(peer.id, share.id),
                                    });
                                }}
                                title={`${peer.name} · ${share.name}`}
                                type="button"
                            >
                                <ServerIcon size={14}/>
                                <RowText>
                                    <strong>{share.name}</strong>
                                    <Meta>{peer.name}</Meta>
                                </RowText>
                                <GlobeIcon size={12}/>
                            </Row>
                        ))}
                    </ShareGroup>
                ))}
            </ShareGroups>

            {shareMenu && (
                <ContextMenu
                    items={locationMenuItems(t, {
                        path: shareMenu.location,
                        isDirectory: true,
                        local: false,
                        platform,
                        onOpen: () => onOpen(shareMenu.location, false),
                        onOpenInNewTab: () => onOpen(shareMenu.location, true),
                    })}
                    onClose={() => setShareMenu(null)}
                    x={shareMenu.x}
                    y={shareMenu.y}
                />
            )}
        </>
    );
}

const ShareGroups = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

const ManualPair = styled.div`
    display: flex;
    gap: 6px;
    align-items: center;
`;

const ManualInput = styled.input`
    flex: 1;
    min-width: 0;
    height: 28px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11px;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }

    &::placeholder {
        color: var(--text-muted);
    }
`;

const ShareGroup = styled.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${cardSurface}
`;

const SharePeerHead = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`;

const SharePeerName = styled.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

/**
 * The peer's state sits at the far end of its head, so the tag keeps its own margin and font. The
 * shared tag has no accent tone, so the online colour stays here rather than being flattened to
 * the muted ink a quiet tag takes.
 */
const PeerState = styled(MetaTag)<{ $online: boolean }>`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online}) => $online ? "rgba(var(--accent-rgb), 0.14)" : "rgba(148, 163, 184, 0.12)"};
    color: ${({$online}) => $online ? "var(--accent-primary)" : "var(--text-muted)"};
`;

const PairButton = styled.button`
    padding: 3px 10px;
    border: 1px solid var(--border-color-focus);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.12);
    color: var(--text-primary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.22);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;
