import type {LocalizationKey} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import styled from "styled-components";
import {ArrowUpIcon} from "./Icons";
import {SelectMenu} from "./SelectMenu";
import {ViewColumns} from "../ui/viewColumns";

export interface GridSortOption {
    id: string;
    label: LocalizationKey;
}

/** Everything a folder grid can sort by; the list offers the same fields through its headers. */
export const GridSortOptions: GridSortOption[] = [
    {id: "name", label: "name"},
    ...ViewColumns.map((column) => ({id: column.id, label: column.label})),
];

/**
 * The sort field and direction of a grid. A list changes both through its column headers;
 * a grid has no headers, so its sticky top bar carries the same choice in one place.
 */
export function GridSortControls({sort, descending, options, onChange, onToggle}: {
    sort: string;
    descending: boolean;
    options: GridSortOption[];
    onChange: (sort: string) => void;
    onToggle: () => void;
}) {
    const t = useTranslation();

    return (
        <SortControls onClick={(event) => event.stopPropagation()}>
            <SortLabel>{t("sort_by")}</SortLabel>
            <SelectMenu
                onChange={(value) => {
                    if (value !== sort)
                        onChange(value);
                }}
                options={options.map((option) => ({value: option.id, label: t(option.label)}))}
                value={sort}
                width={148}
            />
            <DirectionButton
                aria-label={t(descending ? "descending" : "ascending")}
                onClick={onToggle}
                title={t(descending ? "descending" : "ascending")}
                type="button"
            >
                <ArrowUpIcon size={12} style={{transform: descending ? "rotate(180deg)" : undefined}}/>
                {t(descending ? "descending" : "ascending")}
            </DirectionButton>
        </SortControls>
    );
}

const SortControls = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 6px;
    margin-left: auto;
    min-width: 0;
`;

const SortLabel = styled.span`
    color: var(--text-muted);
    font-size: 11px;
`;

const DirectionButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 32px;
    padding: 0 9px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        transition: transform 140ms ease;
    }

    &:hover {
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`;
