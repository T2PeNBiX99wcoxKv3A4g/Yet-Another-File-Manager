import {useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {GhostButton, PrimaryButton} from "../ui/buttons";
import {DialogActions, DialogCard, DialogOverlay, DialogTitle} from "../ui/dialog";
import {Field} from "../ui/inputs";
import {useDialogKeys} from "../ui/dialogKeys";

interface ColorOption {
    value: string;
    label: string;
}

interface TextPromptDialogProps {
    title: string;
    initial: string;
    confirmLabel: string;
    /** Colours the dialog offers; a prompt without any asks for text only. */
    colors?: ColorOption[];
    initialColor?: string;
    onCancel: () => void;
    onConfirm: (value: string, color?: string) => void;
}

/**
 * The window's themed replacement for `window.prompt`: one line of text, Enter to accept and
 * Escape to leave it alone. A group prompt also picks the group's colour.
 */
export function TextPromptDialog({title, initial, confirmLabel, colors, initialColor, onCancel, onConfirm}: TextPromptDialogProps) {
    const t = useTranslation();
    const [value, setValue] = useState(initial);
    const [color, setColor] = useState(initialColor ?? colors?.[0]?.value);
    const input = useRef<HTMLInputElement | null>(null);

    // The field takes Enter itself, so the dialog only claims Escape and leaves the rest to it.
    useDialogKeys({onCancel, initialFocus: input, stopOtherKeys: false});

    // The text the prompt opens with is selected, so typing replaces it instead of appending to it.
    useEffect(() => {
        input.current?.select();
    }, []);

    const submit = () => {
        const trimmed = value.trim();
        if (trimmed.length > 0) onConfirm(trimmed, color);
    };

    return createPortal(
        <DialogOverlay $zIndex={3000} onPointerDown={(event) => {
            if (event.target === event.currentTarget) onCancel();
        }}>
            <Card aria-modal="true" role="dialog">
                <Title as="h3">{title}</Title>
                <Input
                    aria-label={title}
                    onChange={(event) => setValue(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key !== "Enter") return;

                        event.preventDefault();
                        submit();
                    }}
                    ref={input}
                    value={value}
                />
                {colors && colors.length > 0 && (
                    <Swatches>
                        {colors.map((option) => (
                            <Swatch
                                aria-label={option.label}
                                aria-pressed={option.value === color}
                                $active={option.value === color}
                                $color={option.value}
                                key={option.value}
                                onClick={() => setColor(option.value)}
                                title={option.label}
                                type="button"
                            />
                        ))}
                    </Swatches>
                )}
                <Actions>
                    <GhostButton onClick={onCancel} type="button">{t("cancel")}</GhostButton>
                    <Primary disabled={value.trim().length === 0} onClick={submit} type="button">
                        {confirmLabel}
                    </Primary>
                </Actions>
            </Card>
        </DialogOverlay>,
        document.body,
    );
}

const Card = styled(DialogCard)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`;

/** The prompt's own heading is one step smaller than the shell's and carries its own spacing. */
const Title = styled(DialogTitle)`
    margin-bottom: 14px;
    font-size: 13px;
`;

const Input = styled(Field)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`;

const Swatches = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`;

const Swatch = styled.button<{ $active: boolean; $color: string }>`
    width: 22px;
    height: 22px;
    padding: 0;
    border: 2px solid ${({$active}) => $active ? "var(--text-primary)" : "transparent"};
    border-radius: 50%;
    background: ${({$color}) => $color};
    box-shadow: ${({$active}) => $active ? "0 0 0 2px var(--bg-elevated)" : "none"};
    opacity: ${({$active}) => $active ? 1 : 0.72};
    cursor: pointer;
    transition: opacity 120ms ease;

    &:hover {
        opacity: 1;
    }
`;

const Actions = styled(DialogActions)`
    margin-top: 18px;
`;

const Primary = styled(PrimaryButton)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;
