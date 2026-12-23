import {useRef} from "react";
import styled from "styled-components";
import type {TaskInfo} from "../api/tasks";
import {formatBytes, plural} from "../utils/format";
import {CheckIcon, CrossIcon, StatusIcon} from "./Icons";
import {CountBadge} from "./CountBadge";
import {fadeInStyle} from "../ui/motion";
import {useDismissable} from "../ui/dismiss";
import {PanelBody, PanelClose, PanelHead, PanelSurface, PanelTitle, PanelTrigger} from "../ui/panelChrome";
import {Spinner} from "../ui/atoms";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

interface StatusCenterProps {
    tasks: TaskInfo[];
    onClear: () => void;
    /** Stops one running operation; only rows that can be interrupted offer it. */
    onCancel: (id: string) => void;
    /** The window opens the panel itself when a delete starts. */
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** The key combinations the button advertises, already made readable. */
    shortcut?: string;
}

/** The title bar's activity button and the floating list of running and finished operations. */
export function StatusCenter({tasks, onClear, onCancel, open, onOpenChange, shortcut = ""}: StatusCenterProps) {
    const t = useTranslation();
    const root = useRef<HTMLDivElement | null>(null);
    const running = tasks.filter((task) => task.state === "running" || task.state === "cancelling").length;
    const total = tasks.length;

    useDismissable(root, () => onOpenChange(false), {enabled: open});

    return (
        <Root ref={root}>
            <ActivityButton
                $active={open}
                data-shortcut={shortcut || undefined}
                onClick={() => onOpenChange(!open)}
                title={running > 0 ? plural(t, running, "k_1_operation_running", "count_operations_running") : t("status_center")}
                type="button"
            >
                <StatusIcon size={13}/>
                {total > 0 && <CountBadge>{total > 9 ? "9+" : total}</CountBadge>}
            </ActivityButton>

            {open && (
                <PanelSurface $maxHeight="396px" $width="348px">
                    <Head>
                        <PanelTitle><StatusIcon size={12}/>{t("status_center")}</PanelTitle>
                        <PanelActions>
                            <TextButton
                                disabled={tasks.every((task) => task.state === "running")}
                                onClick={onClear}
                                type="button"
                            >
                                {t("clear_finished")}
                            </TextButton>
                            <PanelClose onClick={() => onOpenChange(false)} title={t("close")} type="button">
                                <CrossIcon size={10}/>
                            </PanelClose>
                        </PanelActions>
                    </Head>

                    {tasks.length === 0
                        ? <Empty>{t("no_operations_yet")}</Empty>
                        : (
                            <PanelBody $padding="4px">
                                {tasks.map((task) => <TaskRow key={task.id} onCancel={onCancel} task={task}/>)}
                            </PanelBody>
                        )}
                </PanelSurface>
            )}
        </Root>
    );
}

function TaskRow({task, onCancel}: { task: TaskInfo; onCancel: (id: string) => void }) {
    const t = useTranslation();
    const total = task.bytesTotal > 0 ? task.bytesTotal : task.total;
    const done = task.bytesTotal > 0 ? task.bytesDone : task.done;
    const percent = total > 0 ? Math.min(100, (done / total) * 100) : 0;
    const running = task.state === "running" || task.state === "cancelling";
    const cancelling = task.state === "cancelling";

    return (
        <Row>
            <RowHead>
                <State $state={task.state}>
                    {task.state === "done"
                        ? <CheckIcon size={10}/>
                        : task.state === "failed"
                            ? <CrossIcon size={10}/>
                            : <Spinner duration={800} head="var(--accent-primary)" size={9} track="rgba(var(--accent-rgb), 0.25)" width={2}/>}
                </State>
                <RowLabel title={task.label}>{task.label}</RowLabel>
                {cancelling && <RowMeta>{t("cancelling")}</RowMeta>}
                {!cancelling && task.bytesTotal > 0 && (
                    <RowMeta>{formatBytes(task.bytesDone)} / {formatBytes(task.bytesTotal)}</RowMeta>
                )}
                {!cancelling && task.bytesTotal === 0 && task.total > 0 && (
                    <RowMeta>{task.done} / {task.total}</RowMeta>
                )}
                {task.cancellable && running && (
                    <StopButton
                        disabled={cancelling}
                        onClick={() => onCancel(task.id)}
                        title={t("stop_this_operation")}
                        type="button"
                    >
                        <CrossIcon size={9}/>
                    </StopButton>
                )}
            </RowHead>

            {running && <Bar><Fill $percent={percent} $indeterminate={total === 0}/></Bar>}
            {task.error && <RowError>{task.error}</RowError>}
        </Row>
    );
}

const Root = styled.div`
    position: relative;
    display: flex;
`;

/** The count sits in the corner of the button, so the button is the badge's anchor. */
const ActivityButton = styled(PanelTrigger)`
    position: relative;
`;

/** The clear button and the close belong together, so the title never pushes into them. */
const Head = styled(PanelHead)`
    gap: 10px;
`;

const PanelActions = styled.div`
    display: flex;
    align-items: center;
    gap: 4px;
`;

const TextButton = styled.button`
    padding: 4px 7px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`;

const Empty = styled.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;

const Row = styled.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${fadeInStyle}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`;

const RowHead = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`;

const State = styled.span<{ $state: string }>`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state}) => $state === "failed"
            ? "rgba(239, 68, 68, 0.18)"
            : $state === "done" ? "rgba(34, 197, 94, 0.16)" : "rgba(var(--accent-rgb), 0.18)"};
    color: ${({$state}) => $state === "failed"
            ? "#f87171"
            : $state === "done" ? "#4ade80" : "var(--accent-primary)"};
    transition: background 130ms ease, color 130ms ease;
`;

const RowLabel = styled.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const RowMeta = styled.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`;

const StopButton = styled.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    margin-left: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
        color: #f87171;
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`;

const Bar = styled.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`;

const Fill = styled.div<{ $percent: number; $indeterminate: boolean }>`
    width: ${({$percent, $indeterminate}) => $indeterminate ? "35%" : `${$percent}%`};
    height: 100%;
    border-radius: inherit;
    background: var(--accent-gradient);
    transition: width 120ms linear;
    animation: ${({$indeterminate}) => $indeterminate ? "yafm-task-slide 1.1s ease-in-out infinite" : "none"};
    animation-play-state: var(--yafm-loop-play, running);

    @keyframes yafm-task-slide {
        0% {
            transform: translateX(-120%);
        }
        100% {
            transform: translateX(320%);
        }
    }
`;

const RowError = styled.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;
