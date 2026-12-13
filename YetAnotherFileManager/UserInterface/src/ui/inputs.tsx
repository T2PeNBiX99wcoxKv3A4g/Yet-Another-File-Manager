import styled from "styled-components";

/**
 * The inputs the interface draws itself. The view menu wrote its own range input first, and the
 * settings page, the preview pane and the colour picker each kept the engine's slider instead,
 * which ignores the theme and comes out as a white track with the browser's own thumb. This file
 * is the single place a range input is defined, so no slider can disagree with its neighbour.
 *
 * The colours are the tokens from `globals.scss`; nothing here invents a value that a component
 * could not have used itself.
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

    &:hover::-webkit-slider-thumb {
        box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.24), 0 1px 3px rgba(2, 6, 23, 0.5);
    }

    &:focus-visible {
        outline: none;

        &::-webkit-slider-thumb {
            box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.32);
        }
    }
`;
