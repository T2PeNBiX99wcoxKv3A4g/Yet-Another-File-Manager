import {useEffect, useState} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {ContextMenu, type ContextMenuItem} from "../components/ContextMenu";
import {CopyIcon, CutIcon, PasteIcon} from "../components/Icons";
import {readClipboard} from "../api/system";
import {copyText} from "../utils/clipboard";

/**
 * The right-click menu for text. Every other menu in the interface is the app's own, so a right
 * click over selected text — or inside a field that takes typing — was the one place the web view's
 * unstyled, untranslated menu still appeared. This menu has no trigger of its own: it listens on
 * the document and decides per click whether there is anything to offer, and leaves the event alone
 * when there is not.
 */

/** Inputs that hold no text, where cutting and pasting would have nothing to act on. */
const NonTextInputs = new Set([
    "button", "checkbox", "color", "file", "hidden", "image", "radio", "range", "reset", "submit",
]);

interface TextMenuState {
    x: number;
    y: number;
    /** The field the click landed in, or null when the menu only has text to take. */
    field: HTMLElement | null;
    /** What the copy entry writes: the field's own selection, or the page's. */
    text: string;
    /** Whether that text is selected inside `field`, which is what makes a cut possible. */
    cuttable: boolean;
}

/** Whether one element is a field that takes text. */
function isTextField(element: Element | null): element is HTMLElement {
    if (!element) return false;
    if (element instanceof HTMLInputElement) return !NonTextInputs.has(element.type);
    if (element instanceof HTMLTextAreaElement) return true;
    return element instanceof HTMLElement && element.isContentEditable;
}

/**
 * The field a right click landed in. A checkbox or a slider is an input too, but it holds no text,
 * so it counts as no field at all. Walking up from the target is what finds the field behind its
 * own padding or the wrapper a control is built from.
 */
function findEditable(target: EventTarget | null): HTMLElement | null {
    for (let node = target instanceof Element ? target : null; node; node = node.parentElement)
        if (isTextField(node)) return node;

    return null;
}

/**
 * The text selected in a field. A selection inside an input belongs to that input and not to the
 * page, so `window.getSelection()` answers nothing for it; a contenteditable has no selection of
 * its own, and a page selection that sits elsewhere is not text of this field.
 */
function selectedIn(field: HTMLElement): string {
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        const start = field.selectionStart ?? 0;
        return field.value.slice(start, field.selectionEnd ?? start);
    }

    const selection = window.getSelection();
    return selection && field.contains(selection.anchorNode) ? selection.toString() : "";
}

/**
 * Removes the field's selection, the deleting half of a cut. The menu click took the focus away and
 * an editing command acts on the focused element, so the field is focused again first; the command
 * also reports the change as a real input event, which is what keeps React's value in step.
 */
function removeSelection(field: HTMLElement): void {
    field.focus();
    document.execCommand("delete");
}

/**
 * Puts text at the caret, replacing whatever the field had selected, the way a native paste would.
 * The field is focused again because the menu click moved the focus to the menu itself.
 */
function insertText(field: HTMLElement, text: string): void {
    field.focus();
    document.execCommand("insertText", false, text);
}

/**
 * The menu itself, mounted once by the app. Closing is not its business: `ContextMenu` closes every
 * portalled menu through the shared `useDismissable` rule, so this component only owns the state of
 * whether it is open.
 */
export function TextMenu() {
    const t = useTranslation();
    const [menu, setMenu] = useState<TextMenuState | null>(null);

    useEffect(() => {
        const onContextMenu = (event: MouseEvent) => {
            // The file list, the cards and the tabs open their own menu and mark the event as
            // handled; a second menu on the same click would replace it or open over it.
            if (event.defaultPrevented) return;

            // A click in the margin of a focused field keeps that field as the one to paste into,
            // which is how the shortcut-driven menus already behave.
            const field = findEditable(event.target) ?? findEditable(document.activeElement);
            const selected = field ? selectedIn(field) : "";
            const page = window.getSelection()?.toString() ?? "";
            const text = selected.length > 0 ? selected : page;

            // Nothing to copy and nowhere to paste, so the event is left alone: the web view's own
            // menu is a better answer than an empty one of ours.
            if (!field && text.trim().length === 0) return;

            event.preventDefault();
            setMenu({x: event.clientX, y: event.clientY, field, text, cuttable: selected.length > 0});
        };

        document.addEventListener("contextmenu", onContextMenu);
        return () => document.removeEventListener("contextmenu", onContextMenu);
    }, []);

    if (!menu) return null;

    const field = menu.field;
    const copyable = menu.text.trim().length > 0;

    const cut = () => {
        void copyText(menu.text);
        if (field) removeSelection(field);
    };

    // A refused or an empty clipboard leaves the field untouched: nothing can be said about a paste
    // that did not happen, so it stays as silent as the copy above. The text is read through the
    // host, because the web view refuses a clipboard read without a permission the app never asks.
    const paste = () => void readClipboard().then((text) => {
        if (field && text) insertText(field, text);
    });

    // A field offers all three, with the two that need a selection disabled without one; anywhere
    // else there is only the selected text to take.
    const items: ContextMenuItem[] = field
        ? [
            {label: t("cut"), icon: <CutIcon size={14}/>, disabled: !menu.cuttable, onSelect: cut},
            {
                label: t("copy"),
                icon: <CopyIcon size={14}/>,
                disabled: !copyable,
                onSelect: () => void copyText(menu.text),
            },
            {label: t("paste"), icon: <PasteIcon size={14}/>, onSelect: paste},
        ]
        : [{
            label: t("copy"),
            icon: <CopyIcon size={14}/>,
            onSelect: () => void copyText(menu.text),
        }];

    return <ContextMenu items={items} onClose={() => setMenu(null)} x={menu.x} y={menu.y}/>;
}
