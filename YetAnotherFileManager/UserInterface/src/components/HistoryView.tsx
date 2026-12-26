import {useCallback, useEffect, useMemo, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {Native, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {clearVisits, type VisitEntry, listVisits} from "../api/visits";
import {inspectPaths} from "../api/operations";
import {showMessage} from "../api/dialogs";
import {formatClock, formatDate, plural} from "../utils/format";
import {viewKind} from "../views";
import {ToolbarButton, ToolbarSeparator} from "../ui/toolbar";
import {ConfirmDialog} from "./ConfirmDialog";
import {EraserIcon, FileIcon, FolderIcon} from "./Icons";
import {type PageFind, useTextSearch} from "../ui/textSearch";
import {filterHistory} from "../ui/historySearch";

interface HistoryViewProps {
    /** Opens a visited place; Ctrl opens it in a new tab. */
    onOpen: (path: string, newTab: boolean) => void;
    /** The window's toolbar, where this page mounts its own actions. */
    toolbarSlot?: HTMLElement | null;
    /** The window's footer, where this page reports what it is showing. */
    onStatusChange?: (text: string) => void;
    /** The page search; matching records stay and are highlighted. */
    find?: PageFind | null;
    /** Reports how many history records matched, for the find bar's counter. */
    onSearchMatches?: (count: number) => void;
}

/**
 * Every place a tab has opened, newest first. Unlike the recently closed tabs this list is kept in
 * the host's history database, so it is still there after a restart.
 */
export function HistoryView({onOpen, toolbarSlot, onStatusChange, find, onSearchMatches}: HistoryViewProps) {
    const t = useTranslation();
    const [entries, setEntries] = useState<VisitEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [confirm, setConfirm] = useState(false);
    /** The day whose entries fill the right side; null picks the newest day. */
    const [selectedDay, setSelectedDay] = useState<string | null>(null);
    const entriesRef = useRef<HTMLDivElement | null>(null);
    const ignoreMatches = useCallback(() => undefined, []);

    const load = useCallback((quiet = false) => {
        if (!quiet) setLoading(true);
        void listVisits().then((list) => {
            setEntries(list);
            setLoading(false);
        }, () => setLoading(false));
    }, []);

    // The host pings when it records a visit; there is no timer to keep the page current.
    useEffect(() => {
        load();

        if (!Native.available) return;

        return Native.on((event) => {
            if ((event as { type?: string }).type === "history.changed")
                load(true);
        });
    }, [load]);

    const searching = Boolean(find?.open && find.query.trim().length > 0);
    const visibleEntries = useMemo(() => filterHistory(entries, find),
        [entries, find?.open, find?.query, find?.matchCase, find?.regex]);

    // The list is newest first, so the days come out in order without another sort.
    const days: Array<{ key: string; at: number; items: VisitEntry[] }> = [];
    for (const entry of visibleEntries) {
        const date = new Date(entry.at);
        const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
        const last = days[days.length - 1];

        if (last?.key === key) last.items.push(entry);
        else days.push({key, at: entry.at, items: [entry]});
    }

    // A refresh can drop the chosen day; the newest one then takes over.
    const shownDay = days.find((day) => day.key === selectedDay) ?? days[0];
    const shownCount = searching ? visibleEntries.length : shownDay?.items.length ?? 0;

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

    // The page search filters the whole history by name and absolute path; the rows that remain
    // are highlighted and the find bar's counter follows their count.
    useTextSearch(entriesRef, searching ? find ?? null : null, "[data-search-block]",
        ignoreMatches, [visibleEntries, searching]);

    useEffect(() => {
        onSearchMatches?.(searching ? visibleEntries.length : 0);
    }, [searching, visibleEntries.length, onSearchMatches]);

    const clear = async () => {
        setConfirm(false);
        setSelectedDay(null);
        await clearVisits();
        setEntries([]);
    };

    /** Opens a visit, but not one whose folder has been deleted since it was recorded. */
    const openEntry = async (entry: VisitEntry, newTab: boolean) => {
        if (!viewKind(entry.path)) {
            try {
                const [info] = await inspectPaths([entry.path]);
                if (!info?.exists) {
                    void showMessage(t("the_path_no_longer_exists"));
                    return;
                }
            } catch {
                // If the host cannot answer, the navigation reports its own error.
            }
        }

        onOpen(entry.path, newTab);
    };

    return (
        <Page>
            {toolbarSlot && createPortal(
                <>
                    <ToolbarSeparator/>
                    <ToolbarButton disabled={entries.length === 0} onClick={() => setConfirm(true)}
                                   title={t("clear_history")} type="button">
                        <EraserIcon size={16}/>
                    </ToolbarButton>
                </>,
                toolbarSlot,
            )}

            {!loading && entries.length === 0
                ? <Empty>{t("no_history_yet")}</Empty>
                : !loading && searching && visibleEntries.length === 0
                    ? <Empty>{t("no_matching_items")}</Empty>
                    : (
                        <Content>
                            {!searching && (
                                <DateRail>
                                    {days.map((day) => (
                                        <DateButton
                                            key={day.key}
                                            $active={shownDay?.key === day.key}
                                            onClick={() => setSelectedDay(day.key)}
                                            title={dayLabel(day.at)}
                                            type="button"
                                        >
                                            <span>{dayLabel(day.at)}</span>
                                            <Count>{day.items.length}</Count>
                                        </DateButton>
                                    ))}
                                </DateRail>
                            )}

                            <Entries ref={entriesRef}>
                                {(searching ? visibleEntries : shownDay?.items ?? []).map((entry, index) => (
                                    <Row
                                        key={`${entry.path}-${entry.at}-${index}`}
                                        data-search-block=""
                                        onClick={(event) => void openEntry(entry, event.ctrlKey || event.metaKey)}
                                        title={entry.path}
                                        type="button"
                                    >
                                        <Glyph>{entry.isDirectory ? <FolderIcon size={16}/> : <FileIcon size={16}/>}</Glyph>
                                        <Name>{entry.name}</Name>
                                        <Where>{entry.path}</Where>
                                        <When>{searching
                                            ? `${formatDate(entry.at)} ${formatClock(entry.at)}`
                                            : formatClock(entry.at)}</When>
                                    </Row>
                                ))}
                            </Entries>
                        </Content>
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

/** The date rail on the left and the chosen day's entries on the right. */
const Content = styled.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;

const DateRail = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 168px;
    flex-shrink: 0;
    overflow-y: auto;
    padding: 8px 6px 18px;
    border-right: 1px solid var(--border-color);
`;

const DateButton = styled.button<{ $active: boolean }>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    padding: 8px 10px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.16)" : "transparent"};
    color: ${({$active}) => $active ? "var(--accent-primary)" : "var(--text-secondary)"};
    font: inherit;
    font-size: 12px;
    font-weight: ${({$active}) => $active ? 600 : 400};
    text-align: left;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }
`;

const Count = styled.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`;

const Entries = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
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
