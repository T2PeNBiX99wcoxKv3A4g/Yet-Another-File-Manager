import {useIconFile} from "../api/icons";
import {getPanelDefinition} from "./registry";
import {PanelIcons} from "./icons";
import type {Panel} from "./types";

/** A panel's icon, which the sidebar shows too. */
export function PanelGlyph({panel, size = 16}: {
    panel: Pick<Panel, "icon"> & {kind: string};
    size?: number;
}) {
    const custom = panel.icon?.startsWith("file:") ? panel.icon.slice(5) : null;
    const image = useIconFile(custom);

    if (image) return <img alt="" src={image} style={{width: size, height: size, objectFit: "contain"}}/>;

    const builtin = panel.icon ? PanelIcons[panel.icon] : undefined;
    if (builtin) return <>{builtin(size)}</>;

    const Icon = getPanelDefinition(panel.kind).icon;
    return <Icon size={size}/>;
}
