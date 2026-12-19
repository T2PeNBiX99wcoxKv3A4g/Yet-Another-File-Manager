import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {clearFrequent, clearRecent} from "../../api/files";
import type {Panel} from "../../panels/types";
import {useOverviewPanel} from "./context";
import {Ghost} from "./styles";

export function RecentActions() {
    const t = useTranslation();
    const {onRecentCleared} = useOverviewPanel();

    return (
        <Ghost onClick={() => void clearRecent().then(onRecentCleared)}
               title={t("clear")} type="button">
            {t("clear")}
        </Ghost>
    );
}

export function FrequentActions() {
    const t = useTranslation();
    const {onHistoryChanged} = useOverviewPanel();

    return (
        <Ghost
            onClick={() => void clearFrequent().then(() => onHistoryChanged?.())}
            title={t("clear_the_frequent_list")}
            type="button"
        >
            {t("clear")}
        </Ghost>
    );
}

export function FolderActions({panel}: {panel: Panel}) {
    const t = useTranslation();
    const {homePath, onOpen} = useOverviewPanel();

    return (
        <Ghost onClick={() => onOpen(panel.path ?? homePath)}
               title={t("open_folder")} type="button">
            {t("open")}
        </Ghost>
    );
}
