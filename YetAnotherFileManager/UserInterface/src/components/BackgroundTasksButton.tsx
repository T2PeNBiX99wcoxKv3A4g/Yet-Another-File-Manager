import {type ReactNode, useCallback, useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled, {keyframes} from "styled-components";
import {type BackgroundTasks, listBackgroundTasks} from "../api/files";
import {ClockIcon, CrossIcon, FolderIcon, StatusIcon} from "./Icons";
import {elevatedPanel} from "../ui/panel";
import {panelInStyle} from "../ui/motion";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/** How often the footer asks what the background queues are doing. */
const PollMilliseconds = 1500;

/** How many folder rows one group shows before it counts the rest. */
const MaxRows = 40;

/** The name and the folder above it, so a long path stays readable in one line. */
function splitPath(path: string): { name: string; parent: string } {
    const cut = Math.max(path.lastIndexOf("\\"), path.lastIndexOf("/"));
    if (cut < 0) return {name: path, parent: ""};

    return {name: path.slice(cut + 1) || path, parent: path.slice(0, cut)};
}

/**
 * The footer's background-work chip and the panel above it. It only exists while there is work:
 * folder index walks and archive encryption checks otherwise happen where nobody can see them.
 *
 * The walk keeps two queues: the children of the folder on screen, which every worker serves first,
 * and the backlog of every other folder, which one slow worker drains. The panel names both, says
 * what is being walked right now, and keeps the burst that just finished for a moment.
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
    const focused = tasks?.focused ?? [];
    const backlog = tasks?.backlog ?? [];
    const running = tasks?.running ?? [];
    const recent = tasks?.recent ?? [];

    const walking = focused.length + backlog.length + running.length;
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
                <ChipGlyph $busy={running.length > 0}><StatusIcon size={11}/></ChipGlyph>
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
                        <HeadTotal>{count}</HeadTotal>
                        <ClosePanel aria-label={t("close")} onClick={hide} title={t("close")} type="button">
                            <CrossIcon size={10}/>
                        </ClosePanel>
                    </PanelHead>

                    <Body>
                        <QueueSection busy glyph={<LiveDot/>} label={t("walking_now")} paths={running} tone="active"/>
                        <QueueSection glyph={<FolderIcon size={11}/>} label={t("this_folder_queue")} paths={focused}/>
                        <QueueSection glyph={<FolderIcon size={11}/>} label={t("other_folders_queue")} paths={backlog}/>
                        <QueueSection glyph={<StatusIcon size={11}/>} label={t("encryption")} paths={encryption}/>

                        {walking === 0 && (
                            <QueueSection glyph={<ClockIcon size={11}/>} label={t("just_finished_queue")}
                                          paths={recent} tone="muted"/>
                        )}

                        {walking === 0 && recent.length === 0 && (
                            <Empty>{t("no_indexing_tasks_are_running")}</Empty>
                        )}
                    </Body>
                </Panel>,
                document.body,
            )}
        </>
    );
}

/** One queue as the panel draws it: its name, count, and the folders it holds. */
function QueueSection({label, paths, glyph, tone, busy = false}: {
    label: string;
    paths: string[];
    glyph: ReactNode;
    tone?: "active" | "muted";
    busy?: boolean;
}) {
    if (paths.length === 0) return null;

    return (
        <Section $tone={tone}>
            <SectionHead $tone={tone}>
                <SectionGlyph $tone={tone}>{glyph}</SectionGlyph>
                {label}
                <SectionCount $tone={tone}>{paths.length}</SectionCount>
            </SectionHead>
            {paths.slice(0, MaxRows).map((path) => <QueueRow busy={busy} key={path} path={path}/>)}
            {paths.length > MaxRows && <More>+{paths.length - MaxRows}</More>}
        </Section>
    );
}

/** One folder in a queue: its name first, the folder above it dimmed, and the whole path on hover. */
function QueueRow({path, busy = false}: { path: string; busy?: boolean }) {
    const {name, parent} = splitPath(path);

    return (
        <Row $busy={busy} title={path}>
            <RowName>{name}</RowName>
            {parent && <RowParent>{parent}</RowParent>}
        </Row>
    );
}

const glow = keyframes`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`;

const Chip = styled.button<{ $open: boolean }>`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 1px 7px;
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

const ChipGlyph = styled.span<{ $busy: boolean }>`
    display: grid;
    place-items: center;
    opacity: ${({$busy}) => $busy ? 1 : 0.85};

    svg {
        flex-shrink: 0;
    }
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
    width: min(460px, calc(100vw - 32px));
    max-height: min(520px, calc(100vh - 96px));
    overflow: hidden;
    font-family: var(--font-sans);
    ${elevatedPanel}
    ${panelInStyle}
`;

const PanelHead = styled.div`
    display: flex;
    align-items: center;
    gap: 9px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.10), rgba(var(--accent-rgb), 0.04));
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

const HeadTotal = styled.span`
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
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
    gap: 8px;
    overflow-y: auto;
    padding: 10px;
`;

const Section = styled.section<{ $tone?: "active" | "muted" }>`
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-width: 0;
    padding: 7px 8px 8px;
    border: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.16);
    border-radius: var(--radius-sm);
    background: ${({$tone}) => $tone === "muted" ? "transparent" : "rgba(var(--accent-rgb), 0.04)"};

    ${({$tone}) => $tone === "active" && `
        border-color: rgba(var(--accent-rgb), 0.34);
        background: rgba(var(--accent-rgb), 0.07);
    `}
`;

const SectionHead = styled.div<{ $tone?: "active" | "muted" }>`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px 5px;
    color: ${({$tone}) => $tone === "active" ? "var(--accent-primary)" : "var(--text-tertiary)"};
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`;

const SectionGlyph = styled.span<{ $tone?: "active" | "muted" }>`
    display: grid;
    place-items: center;
    color: ${({$tone}) => $tone === "active" ? "var(--accent-primary)" : "var(--text-muted)"};

    svg {
        flex-shrink: 0;
    }
`;

const SectionCount = styled.span<{ $tone?: "active" | "muted" }>`
    margin-left: auto;
    min-width: 16px;
    padding: 0 5px;
    border-radius: 999px;
    background: ${({$tone}) => $tone === "active"
        ? "rgba(var(--accent-rgb), 0.22)"
        : "rgba(var(--border-rgb, 148, 163, 184), 0.16)"};
    color: ${({$tone}) => $tone === "active" ? "var(--accent-primary)" : "var(--text-secondary)"};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 15px;
    text-align: center;
`;

const LiveDot = styled.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${glow} 1.35s ease-in-out infinite;
`;

const Row = styled.div<{ $busy: boolean }>`
    display: flex;
    align-items: baseline;
    gap: 7px;
    min-width: 0;
    padding: 3px 5px;
    border-radius: 5px;
    color: ${({$busy}) => $busy ? "var(--text-primary)" : "var(--text-secondary)"};
    font-size: 11px;

    &:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
    }
`;

const RowName = styled.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const RowParent = styled.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const More = styled.span`
    padding: 3px 5px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`;

const Empty = styled.p`
    padding: 14px 6px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`;
