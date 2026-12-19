import styled from "styled-components";
import {AutoIcon} from "../components/Icons";

/** The name bars of the list mock: a list's names never stop at the same place, so neither do they. */
const ListNameWidths = [13, 10, 12];

/** Six tiles is the smallest block that still reads as a grid rather than as a row. */
const GridTileCount = 6;

export interface LayoutPreviewProps {
    /** The layout to draw: rows for the list, a tile block for the grid, or Auto's sparkle. */
    mode: "auto" | "list" | "grid";
    /** Whether this is the choice in force, which moves the ink from the muted text to the accent. */
    active: boolean;
}

/**
 * A miniature of the layout a list or grid choice stands for, so the switch shows the result
 * instead of naming it.
 *
 * It follows the recipe of the settings page's colour previews: a small tinted card, with every
 * shape inside painted in `currentColor` so a single ink on the card carries the whole mock. That
 * ink is the muted text while the choice is merely available and the accent once it is the one in
 * force, which is the same pair of colours the rest of the menu moves between.
 */
export function LayoutPreview({mode, active}: LayoutPreviewProps) {
    return (
        <Card $on={active}>
            {mode === "auto"
                ? <AutoGlyph><AutoIcon size={14}/></AutoGlyph>
                : mode === "list"
                    ? <Rows>
                        {ListNameWidths.map((width, row) => (
                            <Row key={row}>
                                <Name style={{width}}/>
                                <Value/>
                            </Row>
                        ))}
                    </Rows>
                    : <Tiles>{Array.from({length: GridTileCount}, (_, tile) => <Tile key={tile}/>)}</Tiles>}
        </Card>
    );
}

const AutoGlyph = styled.span`
    display: grid;
    place-items: center;
    color: currentColor;
`;

/** The card the mock sits in: a tiny rounded pane, tinted by the ink it is drawn with. */
const Card = styled.span<{ $on: boolean }>`
    display: grid;
    grid-template: 1fr / 1fr;
    width: 34px;
    height: 24px;
    flex-shrink: 0;
    padding: 4px;
    overflow: hidden;
    border: 1px solid ${({$on}) => $on ? "rgba(var(--accent-rgb), 0.55)" : "var(--border-color)"};
    border-radius: 5px;
    background: ${({$on}) => $on ? "rgba(var(--accent-rgb), 0.14)" : "transparent"};
    color: ${({$on}) => $on ? "var(--accent-primary)" : "var(--text-muted)"};
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;
`;

const Rows = styled.span`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
`;

/** One file: the name bar, and the narrower value bar the list draws beside it. */
const Row = styled.span`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2px;
    height: 2px;
`;

const Name = styled.i`
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.85;
`;

const Value = styled.i`
    width: 6px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.45;
`;

const Tiles = styled.span`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 1fr;
    gap: 2px;
`;

const Tile = styled.i`
    border-radius: 1.5px;
    background: currentColor;
    opacity: 0.75;
`;
