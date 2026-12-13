import {useEffect, useMemo, useRef, useState} from "react";
import styled from "styled-components";
import {renderSVG} from "uqr";
import {addShare, getShares, removeShare, setShareMode, type ShareList,} from "../api/share";
import {openUrl} from "../api/system";
import {cardSurface, elevatedPanel} from "../ui/panel";
import {samePath} from "../utils/format";
import {panelInStyle} from "../ui/motion";
import {AppIcon, CrossIcon, GlobeIcon, PlusIcon, ServerIcon, ShareIcon} from "./Icons";
import {CountBadge} from "./CountBadge";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/** The title bar's share panel: the folders this device offers and how each one is reachable. */
export function SharePanel({currentFolder, open, onOpenChange, shortcut = ""}: {
    currentFolder: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** The key combinations the button advertises, already made readable. */
    shortcut?: string;
}) {
    const t = useTranslation();
    const [list, setList] = useState<ShareList | null>(null);
    const [busy, setBusy] = useState(false);
    const root = useRef<HTMLDivElement | null>(null);
    const setOpen = onOpenChange;

    useEffect(() => {
        if (!open) return;

        const load = () => void getShares().then(setList, () => undefined);
        load();
        const timer = window.setInterval(load, 2500);
        const close = (event: PointerEvent) => {
            if (!root.current?.contains(event.target as Node)) setOpen(false);
        };
        const dismiss = () => setOpen(false);
        window.addEventListener("pointerdown", close);
        window.addEventListener("blur", dismiss);

        return () => {
            window.clearInterval(timer);
            window.removeEventListener("pointerdown", close);
            window.removeEventListener("blur", dismiss);
        };
    }, [open]);

    // The badge has to be right before the panel is ever opened, so the count is refreshed even
    // while it stays closed.
    useEffect(() => {
        const load = () => void getShares().then(setList, () => undefined);
        load();
        const timer = window.setInterval(load, 5000);
        return () => window.clearInterval(timer);
    }, []);

    const run = async (action: () => Promise<ShareList>) => {
        setBusy(true);
        try {
            setList(await action());
        } finally {
            setBusy(false);
        }
    };

    const alreadyShared = list?.shares.some((share) => samePath(share.path, currentFolder)) ?? false;

    return (
        <Root ref={root}>
            <Button
                $active={open}
                data-shortcut={shortcut || undefined}
                onClick={() => setOpen(!open)}
                title={t("share_folders")}
                type="button"
            >
                <ServerIcon size={15}/>
                {list && list.shares.length > 0 && (
                    <CountBadge>{list.shares.length > 9 ? "9+" : list.shares.length}</CountBadge>
                )}
            </Button>

            {open && (
                <Panel>
                    <Head>
                        <Title><ShareIcon size={12}/>{t("share")}</Title>
                        <Close onClick={() => setOpen(false)} title={t("close")} type="button">
                            <CrossIcon size={10}/>
                        </Close>
                    </Head>

                    <Body>
                        <Device>
                            <AppIcon size={15}/>
                            <span>
                                <strong>{list?.deviceName || t("this_device")}</strong>
                                <Small>{list?.fingerprint ?? ""}</Small>
                            </span>
                        </Device>

                        {list?.shares.length === 0 && <Empty>{t("no_folders_are_shared_yet")}</Empty>}

                        {list?.shares.map((share) => (
                            <Row key={share.id}>
                                <RowTop>
                                    <Name title={share.path}>{share.name}</Name>
                                    <Remove
                                        disabled={busy}
                                        onClick={() => void run(() => removeShare(share.id))}
                                        title={t("stop_sharing")}
                                        type="button"
                                    >
                                        <CrossIcon size={10}/>
                                    </Remove>
                                </RowTop>
                                <PathText title={share.path}>{share.path}</PathText>
                                <Modes>
                                    <ModeButton
                                        $active={share.mode === "client"}
                                        onClick={() => void run(() => setShareMode(share.id, "client"))}
                                        title={t("only_paired_devices_can_open_this_folder_in_the_app")}
                                        type="button"
                                    >
                                        <AppIcon size={11}/>{t("app")}
                                    </ModeButton>
                                    <ModeButton
                                        $active={share.mode === "web"}
                                        onClick={() => void run(() => setShareMode(share.id, "web"))}
                                        title={t("any_device_with_a_browser_can_open_this_folder")}
                                        type="button"
                                    >
                                        <GlobeIcon size={11}/>{t("web")}
                                    </ModeButton>
                                </Modes>
                            </Row>
                        ))}

                        <Add
                            disabled={busy || currentFolder.length === 0 || alreadyShared}
                            onClick={() => void run(() => addShare(currentFolder, "client"))}
                            title={alreadyShared ? t("this_folder_is_already_shared") : currentFolder}
                            type="button"
                        >
                            <PlusIcon size={12}/>
                            {t("share_this_folder")}
                        </Add>

                        {list?.webRunning && (
                            <Web>
                                <WebHead>
                                    <GlobeIcon size={12}/>
                                    {t("browser_access")}
                                </WebHead>
                                <WebBody>
                                    <WebLinks>
                                        {list.urls.map((url) => (
                                            <UrlButton key={url} onClick={() => void openUrl(url)} type="button">
                                                {url}
                                            </UrlButton>
                                        ))}
                                    </WebLinks>
                                    {/* The code names the best address on its own, so the list of
                                        addresses and the code never disagree. */}
                                    {list.preferredUrl && <QrCode value={list.preferredUrl}/>}
                                </WebBody>
                                <Small>{t("open_one_of_these_addresses_on_any_device_on_the_same_network")}</Small>
                            </Web>
                        )}
                    </Body>
                </Panel>
            )}
        </Root>
    );
}

const Root = styled.div`
    position: relative;
    display: flex;
`;

const Button = styled.button<{ $active: boolean }>`
    position: relative;
    display: grid;
    place-items: center;
    width: 38px;
    height: 100%;
    border: 0;
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.12)" : "transparent"};
    color: ${({$active}) => $active ? "var(--accent-primary)" : "var(--text-secondary)"};
    cursor: pointer;
    transition: background 130ms ease, color 130ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`;

const Panel = styled.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${elevatedPanel}
    ${panelInStyle}
`;

const Head = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`;

const Title = styled.span`
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`;

const Close = styled.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`;

const Body = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`;

const Device = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${cardSurface}

    span {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

    strong {
        color: var(--text-primary);
        font-size: 12px;
        font-weight: 600;
    }
`;

/**
 * The code a phone scans to open the share. It is drawn black on white, because a scanner reads a
 * dark panel poorly, and as SVG, so it stays sharp at any size.
 */
function QrCode({value}: { value: string }) {
    const t = useTranslation();
    const svg = useMemo(
        () => renderSVG(value, {ecc: "M", border: 2, pixelSize: 4, blackColor: "#000000", whiteColor: "#ffffff"}),
        [value]);

    return (
        <QrBox
            dangerouslySetInnerHTML={{__html: svg}}
            role="img"
            title={t("scan_the_code_to_open_this_share_on_a_phone")}
        />
    );
}

/**
 * The addresses on the left and the one code on the right: the code keeps its place whatever the
 * list holds, because it names the address a phone should use, not one of the rows.
 */
const WebBody = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;

const WebLinks = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`;

const QrBox = styled.div`
    flex-shrink: 0;
    width: 84px;
    height: 84px;
    padding: 6px;
    border-radius: var(--radius-sm);
    background: #ffffff;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.28);

    svg {
        display: block;
        width: 100%;
        height: 100%;
    }
`;

const Small = styled.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`;

const Empty = styled.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`;

const Row = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${cardSurface}
`;

const RowTop = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`;

const Name = styled.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const PathText = styled.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Remove = styled.button`
    display: grid;
    flex-shrink: 0;
    place-items: center;
    width: 20px;
    height: 20px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover {
        background: rgba(232, 17, 35, 0.18);
        color: #ff8a95;
    }
`;

const Modes = styled.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`;

const ModeButton = styled.button<{ $active: boolean }>`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 8px;
    border: 1px solid ${({$active}) => $active ? "var(--border-color-focus)" : "var(--border-color)"};
    border-radius: 999px;
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.14)" : "transparent"};
    color: ${({$active}) => $active ? "var(--text-primary)" : "var(--text-muted)"};
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`;

const Add = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 2px;
    padding: 8px;
    border: 1px dashed var(--border-color-hover);
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 11.5px;
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`;

const Web = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`;

const WebHead = styled.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`;

const UrlButton = styled.button`
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-align: left;
    cursor: pointer;
    overflow-wrap: anywhere;

    &:hover {
        text-decoration: underline;
    }
`;
