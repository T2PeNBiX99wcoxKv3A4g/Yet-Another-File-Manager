import {useCallback, useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {type BackgroundTasks, listBackgroundTasks} from "../api/files";
import {CrossIcon, StatusIcon} from "./Icons";
import {elevatedPanel} from "../ui/panel";
import {panelInStyle} from "../ui/motion";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/** How often the footer asks what the background queues are doing. */
const PollMilliseconds = 1500;

/** How many folder rows one group shows before it counts the rest. */
const MaxRows = 20;

/**
 * The footer's background-work chip and the panel above it. It only exists while there is work:
 * folder index walks and archive encryption checks otherwise happen where nobody can see them.
 */
export function BackgroundTasksButton() {
    const t = useTranslation();
    const chip = useRef<HTMLButtonElement | null>(null);
    const [tasks, setTasks] = useState<BackgroundTasks | null>(null);
    const [open, setOpen] = useState(false);
    const [anchor, setAnchor] = useState<{right: number; bottom: number} | null>(null);

    useEffect(() => {
        let alive = true;

        const load = () => listBackgroundTasks().then(
            (value) => {
                if (alive) setTasks(value);
            },
            () => {
                if (alive) setTasks(null);
            },
        );

        load();
        const timer = window.setInterval(load, PollMilliseconds);
        return () => {
            alive = false;
            window.clearInterval(timer);
        };
    }, []);

    const indexing = tasks?.indexing ?? [];
    const encryption = tasks?.encryption ?? [];
    const count = indexing.length + encryption.length;

    // Nothing left to show: the chip disappears and the panel cannot stay over an empty queue.
    useEffect(() => {
        if (count === 0) setOpen(false);
    }, [count]);

    const show = () => {
        const rect = chip.current?.getBoundingClientRect();
        if (!rect) return;

        setAnchor({right: window.innerWidth - rect.right, bottom: window.innerHeight - rect.top + 8});
        setOpen(true);
    };

    const hide = useCallback(() => setOpen(false), []);

    useEffect(() => {
        if (!open) return;

        const closeOnPointer = (event: PointerEvent) => {
            const target = event.target;
            if (target instanceof Element && (target.closest("[data-background-panel]")
                || target.closest("[data-background-chip]")))
                return;

            hide();
        };
        const closeOnKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") hide();
        };
        const dismiss = () => hide();

        window.addEventListener("pointerdown", closeOnPointer);
        window.addEventListener("keydown", closeOnKey);
        window.addEventListener("resize", dismiss);
        window.addEventListener("blur", dismiss);

        return () => {
            window.removeEventListener("pointerdown", closeOnPointer);
            window.removeEventListener("keydown", closeOnKey);
            window.removeEventListener("resize", dismiss);
            window.removeEventListener("blur", dismiss);
        };
    }, [open, hide]);

    if (count === 0)
        return null;

    return (
        <>
            <Chip
                $open={open}
                aria-expanded={open}
                data-background-chip
                onClick={() => open ? hide() : show()}
                ref={chip}
                title={t("background_tasks")}
                type="button"
            >
                <StatusIcon size={11}/>
                <ChipCount>{count > 9 ? "9+" : count}</ChipCount>
            </Chip>

            {open && anchor && createPortal(
                <Panel
                    $bottom={anchor.bottom}
                    $right={anchor.right}
                    aria-label={t("background_tasks")}
                    data-background-panel
                    role="dialog"
                >
                    <PanelHead>
                        <PanelTitle><StatusIcon size={12}/>{t("background_tasks")}</PanelTitle>
                        <ClosePanel aria-label={t("close")} onClick={hide} title={t("close")} type="button">
                            <CrossIcon size={10}/>
                        </ClosePanel>
                    </PanelHead>

                    <Body>
                        {indexing.length > 0 && (
                            <Group>
                                <GroupHead>
                                    {t("index_tasks")}
                                    <GroupCount>{indexing.length}</GroupCount>
                                </GroupHead>
                                {indexing.slice(0, MaxRows).map((directory) => (
                                    <PathRow key={directory} title={directory}>{directory}</PathRow>
                                ))}
                                {indexing.length > MaxRows && (
                                    <More>+{indexing.length - MaxRows}</More>
                                )}
                            </Group>
                        )}

                        {encryption.length > 0 && (
                            <Group>
                                <GroupHead>
                                    {t("encryption")}
                                    <GroupCount>{encryption.length}</GroupCount>
                                </GroupHead>
                                {encryption.slice(0, MaxRows).map((directory) => (
                                    <PathRow key={directory} title={directory}>{directory}</PathRow>
                                ))}
                                {encryption.length > MaxRows && (
                                    <More>+{encryption.length - MaxRows}</More>
                                )}
                            </Group>
                        )}
                    </Body>
                </Panel>,
                document.body,
            )}
        </>
    );
}

const Chip = styled.button<{ $open: boolean }>`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 1px 8px;
    border: 1px solid rgba(var(--accent-rgb), 0.45);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }

    &:hover {
        border-color: rgba(var(--accent-rgb), 0.75);
        color: var(--text-primary);
    }

    ${({$open}) => $open && "background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);"}
`;

const ChipCount = styled.span`
    min-width: 14px;
    padding: 0 3px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 14px;
    text-align: center;
`;

const Panel = styled.div<{ $right: number; $bottom: number }>`
    position: fixed;
    right: ${({$right}) => $right}px;
    bottom: ${({$bottom}) => $bottom}px;
    z-index: 80;
    display: flex;
    flex-direction: column;
    width: min(420px, calc(100vw - 32px));
    max-height: min(460px, calc(100vh - 96px));
    overflow: hidden;
    font-family: var(--font-sans);
    ${elevatedPanel}
    ${panelInStyle}
`;

const PanelHead = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`;

const PanelTitle = styled.span`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-secondary);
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

const ClosePanel = styled.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-tertiary);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-hover);
        color: var(--text-primary);
    }
`;

const Body = styled.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`;

const Group = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`;

const GroupHead = styled.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`;

const GroupCount = styled.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`;

const PathRow = styled.div`
    overflow: hidden;
    padding: 2px 4px;
    border-radius: var(--radius-sm);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;

    &:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
    }
`;

const More = styled.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`;
