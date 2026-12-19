import {useEffect, useState} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {type FrequentEntry, listFrequent, openFile} from "../../../api/files";
import {wantsNewTab} from "../../../shortcuts";
import {plural} from "../../../utils/format";
import {useSidebarPanel} from "../context";
import {SidebarPathItem} from "../items";

/** The files and folders opened most often, capped to a flyout-sized list. */
export function FrequentSidebarPanel() {
    const t = useTranslation();
    const {historyVersion, onNavigate, openPathMenu} = useSidebarPanel();
    const [entries, setEntries] = useState<FrequentEntry[] | null>(null);

    useEffect(() => {
        listFrequent().then(setEntries, () => setEntries([]));
    }, [historyVersion]);

    return (
        <>
            {(entries ?? []).slice(0, 15).map((entry) => (
                <SidebarPathItem
                    key={entry.path}
                    path={entry.path}
                    name={entry.name}
                    isDirectory={entry.isDirectory}
                    title={plural(t, entry.count, "k_1_visit_path", "count_visits_path", {path: entry.path})}
                    onActivate={(event) => entry.isDirectory
                        ? onNavigate(entry.path, wantsNewTab(event))
                        : void openFile(entry.path)}
                    onPathMenu={(event) => openPathMenu(event, entry.path, entry.isDirectory, {
                        onOpen: () => entry.isDirectory
                            ? onNavigate(entry.path, false)
                            : void openFile(entry.path),
                        onOpenInNewTab: entry.isDirectory
                            ? () => onNavigate(entry.path, true)
                            : undefined,
                    })}
                />
            ))}
        </>
    );
}
