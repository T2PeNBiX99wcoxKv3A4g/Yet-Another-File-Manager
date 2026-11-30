import {useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {fadeInStyle, popInStyle} from "../ui/motion";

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

    useEffect(() => {
        input.current?.focus();
        input.current?.select();
    }, []);

    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                onCancel();
            }
        };

        window.addEventListener("keydown", onKey, true);
        return () => window.removeEventListener("keydown", onKey, true);
    }, [onCancel]);

    const submit = () => {
        const trimmed = value.trim();
        if (trimmed.length > 0) onConfirm(trimmed, color);
    };

    return createPortal(
        <Overlay onPointerDown={(event) => {
            if (event.target === event.currentTarget) onCancel();
        }}>
            <Card aria-modal="true" role="dialog">
                <Title>{title}</Title>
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
                    <Button onClick={onCancel} type="button">{t("cancel")}</Button>
                    <Primary disabled={value.trim().length === 0} onClick={submit} type="button">
                        {confirmLabel}
                    </Primary>
                </Actions>
            </Card>
        </Overlay>,
        document.body,
    );
}

const Overlay = styled.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${fadeInStyle}
`;

const Card = styled.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${popInStyle}
`;

const Title = styled.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`;

const Input = styled.input`
    width: 100%;
    padding: 8px 10px;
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

    &:hover {
        opacity: 1;
    }
`;

const Actions = styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`;

const Button = styled.button`
    padding: 7px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
        border-color: var(--border-color-hover);
    }
`;

const Primary = styled(Button)`
    border-color: transparent;
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);

    &:hover {
        background: rgba(var(--accent-rgb), 0.28);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;
