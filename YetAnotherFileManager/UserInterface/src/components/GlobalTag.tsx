import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {MetaTag} from "../ui/atoms";

/** Marks a view setting that applies to every folder, not only the one on screen. */
export function GlobalTag() {
    const t = useTranslation();

    return <MetaTag title={t("always_applies_to_every_folder")}>{t("global")}</MetaTag>;
}
