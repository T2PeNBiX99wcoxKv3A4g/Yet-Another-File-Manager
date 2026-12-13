import styled, {css} from "styled-components";

/**
 * The inputs the interface draws itself. The view menu wrote its own range input first, and the
 * settings page, the preview pane and the colour picker each kept the engine's slider instead,
 * which ignores the theme and comes out as a white track with the browser's own thumb. The text
 * fields were copied the same way, and the box a name or a path is edited in place was written
 * three times. This file is the single place those shapes are defined, so no two fields can
 * disagree about a border.
 *
 * The colours are the tokens from `globals.scss`; nothing here invents a value that a component
 * could not have used itself. The numbers came from the copies that already existed, so a site
 * that swaps its copy for one of these keeps the size it had.
 */

/**
 * Where the thumb sits on its track, so the filled part of the slider matches the value. A slider
 * whose ends have not met yet — a video before its duration is known — has no span to fill, so it
 * answers zero instead of dividing by nothing.
 */
export const rangeFill = (value: number, min: number, max: number) =>
    max <= min ? 0 : Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

/**
 * A range input drawn like the rest of the interface: a thin track that fills with the accent up
 * to the value, and a round thumb with a soft ring, instead of the engine's own slider.
 */
export const Range = styled.input<{ $fill: number }>`
    width: 100%;
    height: 14px;
    margin: 0;
    background: transparent;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;

    &::-webkit-slider-runnable-track {
        height: 4px;
        border-radius: 999px;
        background: linear-gradient(
            to right,
            var(--accent-primary) 0%,
            var(--accent-primary) ${({$fill}) => $fill}%,
            rgba(var(--accent-rgb), 0.26) ${({$fill}) => $fill}%,
            rgba(var(--accent-rgb), 0.26) 100%
        );
    }

    // Firefox has no gradient on its track, so the filled part is its own pseudo-element; without
    // these two the page showed a bare thumb with no track at all.
    &::-moz-range-track {
        height: 4px;
        border-radius: 999px;
        background: rgba(var(--accent-rgb), 0.26);
    }

    &::-moz-range-progress {
        height: 4px;
        border-radius: 999px;
        background: var(--accent-primary);
    }

    &::-webkit-slider-thumb {
        appearance: none;
        -webkit-appearance: none;
        width: 12px;
        height: 12px;
        margin-top: -4px;
        border: 0;
        border-radius: 50%;
        background: var(--accent-primary);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.18), 0 1px 3px rgba(2, 6, 23, 0.5);
        transition: box-shadow 130ms ease;
    }

    &::-moz-range-thumb {
        width: 12px;
        height: 12px;
        border: 0;
        border-radius: 50%;
        background: var(--accent-primary);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.18), 0 1px 3px rgba(2, 6, 23, 0.5);
        transition: box-shadow 130ms ease;
    }

    &:hover::-webkit-slider-thumb {
        box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.24), 0 1px 3px rgba(2, 6, 23, 0.5);
    }

    &:hover::-moz-range-thumb {
        box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.24), 0 1px 3px rgba(2, 6, 23, 0.5);
    }

    &:focus-visible {
        outline: none;

        &::-webkit-slider-thumb {
            box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.32);
        }

        &::-moz-range-thumb {
            box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.32);
        }
    }
`;

/* --------------------------------------------------------------------- fields */

/**
 * The box a line of text is typed into: the border, the radius, the input colour, the type and the
 * padding a settings row gives it. A dialog's box is 32 pixels tall and names its own padding and
 * size, because a dialog field is not meant to match a settings row.
 */
const fieldShell = css`
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }
`;

/**
 * The text, password and number field of a dialog: the shell plus the soft ring the focused box
 * is drawn with. The ring is a shadow instead of a thicker border, so the box keeps its size when
 * it takes the focus and the text inside does not shift by a pixel.
 */
export const Field = styled.input`
    ${fieldShell}

    &:focus {
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`;

/**
 * The same shell for a field that sits in a row next to its own label. It is drawn without the
 * ring, so a page full of rows does not light up in several places at once.
 */
export const InlineInput = styled.input`
    ${fieldShell}
`;

/* --------------------------------------------------------------------- editors */

/**
 * A name or a path being edited where it is shown: a frame with a borderless input and the
 * cancel and apply buttons inside it. The path bar, the rename box, a drive name on the overview
 * page and a tag on the settings page all turn into this, so an edit in place looks the same
 * wherever it opens.
 */
export const InlineEditor = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    max-width: 100%;
    padding: 1px 2px 1px 6px;
    border: 1px solid var(--border-color-focus);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);

    input {
        min-width: 4ch;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--text-primary);
        font: inherit;
        font-size: 12.5px;
    }
`;

/**
 * The cancel and apply pair that closes an inline editor. The apply button is the green one, so
 * confirming a rename or a path reads as the same action wherever the edit was opened. The size
 * is a prop because an editor inside a file row sits a little smaller than the path bar's.
 */
export const EditorButton = styled.button<{ $apply?: boolean; $size?: number }>`
    display: grid;
    place-items: center;
    width: ${({$size}) => $size ?? 22}px;
    height: ${({$size}) => $size ?? 22}px;
    flex-shrink: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: ${({$apply}) => $apply ? "rgba(34, 197, 94, 0.22)" : "rgba(148, 163, 184, 0.2)"};
        color: ${({$apply}) => $apply ? "#4ade80" : "var(--text-primary)"};
    }
`;
