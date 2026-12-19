import {useEffect, useState} from "react";
import {Native, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {getSharePeers, shareLocation, type SharePeerInfo} from "../../../api/share";
import {wantsNewTab} from "../../../shortcuts";
import {ServerIcon} from "../../Icons";
import {useSidebarPanel} from "../context";
import {SidebarEmpty} from "../items";
import {menuTrigger} from "../menu";
import {Hint, Item, Label} from "../styles";

/**
 * The folders other paired devices offer. The rail mirrors the overview's Shared panel; the
 * overview keeps the pairing controls, and a share opens here like any folder.
 */
export function ShareSidebarPanel() {
    const t = useTranslation();
    const {onNavigate, openPathMenu} = useSidebarPanel();
    const [peers, setPeers] = useState<SharePeerInfo[] | null>(null);

    useEffect(() => {
        void getSharePeers().then(setPeers, () => setPeers([]));
    }, []);

    // The overview's panel refreshes from the same event, so the rail follows a pairing at once.
    useEffect(() => Native.on((evt) => {
        if ((evt as { type?: string }).type === "share.peers")
            void getSharePeers().then(setPeers, () => undefined);
    }), []);

    const items = (peers ?? []).flatMap((peer) => peer.paired
        ? peer.shares.map((share) => ({peer, share}))
        : []);

    if (items.length === 0)
        return <SidebarEmpty>{t("nothing_is_shared_yet")}</SidebarEmpty>;

    return (
        <>
            {items.map(({peer, share}) => (
                <Item
                    $active={false}
                    key={`${peer.id}:${share.id}`}
                    onClick={(event) => onNavigate(shareLocation(peer.id, share.id), wantsNewTab(event))}
                    {...menuTrigger((event) => openPathMenu(event, shareLocation(peer.id, share.id), true, {
                        local: false,
                        favorite: false,
                        onOpen: () => onNavigate(shareLocation(peer.id, share.id), false),
                        onOpenInNewTab: () => onNavigate(shareLocation(peer.id, share.id), true),
                    }))}
                    title={`${peer.name} · ${share.name}`}
                    type="button"
                >
                    <ServerIcon size={16}/>
                    <Label>{share.name}<Hint>{peer.name}</Hint></Label>
                </Item>
            ))}
        </>
    );
}
