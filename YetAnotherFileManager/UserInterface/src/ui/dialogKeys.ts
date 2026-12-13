import {type RefObject, useEffect, useRef} from "react";

interface DialogKeysOptions {
    /** Everything that leaves the dialog alone: Escape, and the click on the page behind it. */
    onCancel: () => void;
    /**
     * Enter, for the dialogs that accept it wherever the focus happens to be. A dialog that leaves
     * it out keeps Enter for its own fields and for the button the user tabbed to.
     */
    onConfirm?: () => void;
    /** The control the dialog opens on, so the first keystroke lands where the dialog expects it. */
    initialFocus: RefObject<HTMLElement | null>;
    /** A dialog that stays mounted while it is closed passes its open state here. */
    open?: boolean;
    /**
     * Whether every key but Tab is swallowed. A dialog with a field of its own that takes Enter
     * passes `false`, so the field still sees the key and only Escape is taken over.
     */
    stopOtherKeys?: boolean;
}

/**
 * The keyboard behaviour every dialog repeats: put the focus where the dialog opens, close on
 * Escape, and keep the window's shortcuts (Delete, Ctrl+A, typing to search) from firing behind a
 * dialog the user is looking at.
 *
 * The callbacks are held in refs because most dialogs build them inline: without that, a dialog
 * would re-register its listener and move the focus back on every keystroke.
 */
export function useDialogKeys({
                                  onCancel, onConfirm, initialFocus, open = true, stopOtherKeys = true,
                              }: DialogKeysOptions): void {
    const cancel = useRef(onCancel);
    cancel.current = onCancel;

    const confirm = useRef(onConfirm);
    confirm.current = onConfirm;

    const acceptsEnter = onConfirm !== undefined;

    useEffect(() => {
        if (!open)
            return;

        initialFocus.current?.focus();

        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                cancel.current();
                return;
            }

            if (event.key === "Enter" && acceptsEnter) {
                // The key is answered here, so the click a button would make from it must not fire twice.
                event.preventDefault();
                event.stopPropagation();
                confirm.current?.();
                return;
            }

            if (stopOtherKeys && event.key !== "Tab")
                event.stopPropagation();
        };

        window.addEventListener("keydown", onKey, true);
        return () => window.removeEventListener("keydown", onKey, true);
    }, [open, initialFocus, acceptsEnter, stopOtherKeys]);
}
