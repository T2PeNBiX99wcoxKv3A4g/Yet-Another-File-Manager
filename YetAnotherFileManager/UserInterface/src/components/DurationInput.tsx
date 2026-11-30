import {useEffect, useState} from "react";
import styled from "styled-components";
import {useTranslation} from "@photino-net-utils/bridge";
import type {LocalizationKey} from "@photino-net-utils/bridge";

/** The units the relative-time window can be typed in; the store keeps minutes. */
const Units: { id: string; label: LocalizationKey; minutes: number }[] = [
    {id: "minutes", label: "minutes", minutes: 1},
    {id: "hours", label: "hours", minutes: 60},
    {id: "days", label: "days", minutes: 1_440},
    {id: "weeks", label: "weeks", minutes: 10_080},
];

const MaxMinutes = 5_256_000;
const MinMinutes = 1;

interface DurationInputProps {
    /** The stored value, in minutes. */
    minutes: number;
    disabled?: boolean;
    onChange: (minutes: number) => void;
}

/**
 * A duration typed as a number plus a unit. A slider cannot name an arbitrary window such as one
 * week, and it makes a precise value hard to hit; this keeps both possible.
 */
export function DurationInput({minutes, disabled, onChange}: DurationInputProps) {
    const t = useTranslation();
    const [unit, setUnit] = useState(() => bestUnit(minutes));
    const [amount, setAmount] = useState(() => amountFor(minutes, bestUnit(minutes)));
    const [focused, setFocused] = useState(false);

    // While the field is being typed, leave the text alone; otherwise follow the stored value.
    useEffect(() => {
        if (focused) return;

        const next = bestUnit(minutes);
        setUnit(next);
        setAmount(amountFor(minutes, next));
    }, [minutes, focused]);

    const apply = (nextUnit: typeof Units[number], raw: string) => {
        const parsed = Number.parseInt(raw, 10);

        if (!Number.isFinite(parsed) || parsed < 1)
            return;

        const total = Math.min(MaxMinutes, Math.max(MinMinutes, parsed * nextUnit.minutes));
        onChange(total);
    };

    return (
        <Wrap>
            <Amount
                aria-label={t("switch_to_the_full_time_after")}
                disabled={disabled}
                max={Math.floor(MaxMinutes / unit.minutes)}
                min={1}
                onBlur={() => setFocused(false)}
                onChange={(event) => {
                    setAmount(event.target.value);
                    apply(unit, event.target.value);
                }}
                onFocus={() => setFocused(true)}
                type="number"
                value={amount}
            />
            <Unit
                aria-label={t("units")}
                disabled={disabled}
                onChange={(event) => {
                    const next = Units.find((item) => item.id === event.target.value) ?? Units[0];
                    const total = Math.max(1, (Number.parseInt(amount, 10) || 1) * unit.minutes);
                    const converted = String(Math.max(1, Math.round(total / next.minutes)));

                    setUnit(next);
                    setAmount(converted);
                    apply(next, converted);
                }}
                value={unit.id}
            >
                {Units.map((item) => (
                    <option key={item.id} value={item.id}>{t(item.label)}</option>
                ))}
            </Unit>
        </Wrap>
    );
}

/** The largest unit that divides the stored minutes exactly, so opening the field loses nothing. */
function bestUnit(minutes: number): typeof Units[number] {
    for (let index = Units.length - 1; index >= 0; index--)
        if (minutes % Units[index].minutes === 0)
            return Units[index];

    return Units[0];
}

function amountFor(minutes: number, unit: typeof Units[number]): string {
    return String(Math.max(1, Math.round(minutes / unit.minutes)));
}

const Wrap = styled.span`
    display: flex;
    align-items: center;
    gap: 6px;
`;

const Amount = styled.input`
    width: 72px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }
`;

const Unit = styled.select`
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    outline: none;
    cursor: pointer;

    &:focus {
        border-color: var(--border-color-focus);
    }
`;
