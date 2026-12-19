import type {Panel as PanelShape} from "./types";
import type {PanelKind} from "./registry";

/** A stored overview panel, narrowed to the kinds the registry defines. */
export type Panel = PanelShape<PanelKind>;
