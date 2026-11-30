import {useCallback, useEffect, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {useTranslation} from "@photino-net-utils/bridge";
import {clearVisits, type VisitEntry, listVisits} from "../api/files";
import {formatClock, plural} from "../utils/format";
import {ToolbarButton, ToolbarSeparator} from "../ui/toolbar";
import {ConfirmDialog} from "./ConfirmDialog";
import {EraserIcon, FileIcon, FolderIcon, RefreshIcon} from "./Icons";

interface HistoryViewProps {
    /** Opens a visited place; Ctrl opens it in a new tab. */
    onOpen: (path: string, newTab: boolean) => void;
    /** The window's toolbar, where this page mounts its own actions. */
    toolbarSlot?: HTMLElement | null;
    /** The window's footer, where this page reports what it is showing. */
    onStatusChange?: (text: string) => void;
}

/**
 * Every place a tab has opened, newest first. Unlike the recently closed tabs this list is kept in
 * the host's history database, so it is still there after a restart.
 */
export function HistoryView({onOpen, toolbarSlot, onStatusChange}: HistoryViewProps) {
    const t = useTranslation();
    const [entries, setEntries] = useState<VisitEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [confirm, setConfirm] = useState(false);
    /** The day the list is narrowed to; null shows every day. */
    const [dayFilter, setDayFilter] = useState<string | null>(null);

    const load = useCallback(() => {
        setLoading(true);
        void listVisits().then((list) => {
            setEntries(list);
            setLoading(false);
        }, () => setLoading(false));
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    // The list is newest first, so the days come out in order without another sort.
    const days: Array<{ key: string; at: number; items: VisitEntry[] }> = [];
    for (const entry of entries) {
        const date = new Date(entry.at);
        const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
        const last = days[days.length - 1];

        if (last?.key === key) last.items.push(entry);
        else days.push({key, at: entry.at, items: [entry]});
    }

    const shownDays = dayFilter ? days.filter((day) => day.key === dayFilter) : days;
    const shownCount = shownDays.reduce((count, day) => count + day.items.length, 0);

    const dayLabel = (at: number): string => {
        const date = new Date(at);
        const now = new Date();
        const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
        const sameDay = (left: Date, right: Date) => left.getFullYear() === right.getFullYear()
            && left.getMonth() === right.getMonth() && left.getDate() === right.getDate();

        if (sameDay(date, now)) return t("today");
        if (sameDay(date, yesterday)) return t("yesterday");
        return date.toLocaleDateString();
    };

    useEffect(() => {
        onStatusChange?.(loading ? t("scanning") : plural(t, shownCount, "k_1_item", "count_items"));
    }, [loading, shownCount, onStatusChange, t]);

    const clear = async () => {
        setConfirm(false);
        setDayFilter(null);
        await clearVisits();
        setEntries([]);
    };

    return (
        <Page>
            {toolbarSlot && createPortal(
                <>
                    <ToolbarSeparator/>
                    <ToolbarButton onClick={load} title={t("refresh")} type="button">
                        <RefreshIcon size={16}/>
                    </ToolbarButton>
                    <ToolbarButton disabled={entries.length === 0} onClick={() => setConfirm(true)}
                                   title={t("clear_history")} type="button">
                        <EraserIcon size={16}/>
                    </ToolbarButton>
                </>,
                toolbarSlot,
            )}

            {!loading && entries.length === 0
                ? <Empty>{t("no_history_yet")}</Empty>
                : (
                    <List>
                        <Filters>
                            <FilterChip $active={!dayFilter} onClick={() => setDayFilter(null)} type="button">
                                {t("all")}
                            </FilterChip>
                        </Filters>

                        {shownDays.map((day) => (
                            <Day key={day.key}>
                                <DayFilter
                                    $active={dayFilter === day.key}
                                    onClick={() => setDayFilter((current) => current === day.key ? null : day.key)}
                                    title={dayLabel(day.at)}
                                    type="button"
                                >
                                    {dayLabel(day.at)}
                                </DayFilter>
                                <DayRows>
                                    {day.items.map((entry, index) => (
                                        <Row
                                            key={`${entry.path}-${entry.at}-${index}`}
                                            onClick={(event) => onOpen(entry.path, event.ctrlKey || event.metaKey)}
                                            title={entry.path}
                                            type="button"
                                        >
                                            <Glyph>{entry.isDirectory ? <FolderIcon size={16}/> : <FileIcon size={16}/>}</Glyph>
                                            <Name>{entry.name}</Name>
                                            <Where>{entry.path}</Where>
                                            <When>{formatClock(entry.at)}</When>
                                        </Row>
                                    ))}
                                </DayRows>
                            </Day>
                        ))}
                    </List>
                )}

            <ConfirmDialog
                confirmLabel={t("clear")}
                danger
                message={t("history_clear_note")}
                onCancel={() => setConfirm(false)}
                onConfirm={() => void clear()}
                open={confirm}
                title={t("clear_history")}
            />
        </Page>
    );
}

const Page = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
`;

const List = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 6px 10px 22px;
`;

/** One day of visits: its date on the left, the places it holds on the right. */
const Day = styled.section`
    display: grid;
    grid-template-columns: 104px minmax(0, 1fr);
    align-items: start;
    padding: 8px 0;
    border-top: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.14);

    &:first-of-type {
        padding-top: 2px;
        border-top: 0;
    }
`;

/** The reset control above the date column, so a narrowed list can be widened again. */
const Filters = styled.div`
    display: flex;
    justify-content: flex-end;
    width: 104px;
    padding: 6px 10px 2px 4px;
`;

const FilterChip = styled.button<{ $active: boolean }>`
    padding: 3px 9px;
    border: 1px solid ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.55)" : "var(--border-color)"};
    border-radius: 999px;
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.16)" : "transparent"};
    color: ${({$active}) => $active ? "var(--accent-primary)" : "var(--text-muted)"};
    font: inherit;
    font-size: 10px;
    font-weight: 600;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`;

/** The day's name; clicking it narrows the list to that day and clicking it again widens it. */
const DayFilter = styled.button<{ $active: boolean }>`
    position: sticky;
    top: 0;
    padding: 7px 10px;
    border: 0;
    border-radius: 6px;
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.16)" : "transparent"};
    color: ${({$active}) => $active ? "var(--accent-primary)" : "var(--text-muted)"};
    font: inherit;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-align: right;
    white-space: nowrap;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }
`;

const DayRows = styled.div`
    display: flex;
    flex-direction: column;
    min-width: 0;
`;

const Row = styled.button`
    display: grid;
    grid-template-columns: 22px minmax(120px, 1fr) minmax(160px, 2fr) auto;
    align-items: center;
    gap: 10px;
    padding: 7px 10px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }
`;

const Glyph = styled.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
`;

const Name = styled.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-primary);
`;

const Where = styled.span`
    min-width: 0;
    overflow: hidden;
    font-family: var(--font-path), var(--font-cjk);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-muted);
`;

const When = styled.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`;

const Empty = styled.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;
