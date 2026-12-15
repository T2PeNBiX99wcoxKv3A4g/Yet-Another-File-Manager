import {useEffect, useLayoutEffect, useRef, type RefObject} from "react";
import {MediaFade, type FadeScheduler} from "../utils/mediaFade";
import {applyMediaVolume, clampVolume} from "../utils/mediaPlayback";

/**
 * Fades an <audio>/<video> element's effective volume while leaving the remembered setting alone.
 * Pausing ramps to 0 first and only then calls pause(), restoring the remembered volume while
 * paused; playing ramps up from 0 after playback actually starts. Any new request replaces the
 * previous pending completion so rapid toggles never leave a stale pause behind.
 */
export class MediaElementFade {
    private readonly fade: MediaFade;
    private element: HTMLMediaElement | null = null;
    private target = 1;
    private pausing = false;
    private sounding = false;
    private playToken = 0;

    constructor(scheduler?: FadeScheduler) {
        this.fade = new MediaFade((level) => {
            if (this.element)
                this.element.volume = level;
        }, 0, scheduler ? {scheduler} : undefined);
    }

    /** True while a requested pause is fading out and has not paused the element yet. */
    isPausing(): boolean {
        return this.pausing;
    }

    /**
     * Attaches the current element and remembered target. A different element starts idle at the
     * target, or fades in when it is already playing (browser autoplay).
     */
    attach(element: HTMLMediaElement | null, volume: number): void {
        const target = clampVolume(volume);

        if (this.element !== element) {
            this.fade.cancel();
            this.pausing = false;
            this.sounding = false;
            this.playToken++;
            this.element = element;
            this.target = target;

            if (!element)
                return;

            if (!element.paused && !element.ended) {
                this.startPlayback(element);
                return;
            }

            this.settle(element);
            return;
        }

        this.setTarget(target);
    }

    /** Updates the remembered target; playing media fades to it, idle media applies it at once. */
    setTarget(volume: number): void {
        const target = clampVolume(volume);
        if (target === this.target)
            return;

        this.target = target;
        const element = this.element;
        if (!element || this.pausing)
            return;

        if (element.paused || element.ended) {
            this.settle(element);
            return;
        }

        if (!this.sounding) {
            // play() was requested but playback has not started yet: prepare for the new target.
            if (target <= 0) {
                this.fade.snap(0);
                applyMediaVolume(element, 0);
            } else {
                element.muted = false;
                this.fade.snap(0);
            }
            return;
        }

        this.fadePlayingTo(element, target);
    }

    /** Starts or resumes playback, fading in from the current level. */
    play(element: HTMLMediaElement, onRejected?: () => void): void {
        if (this.element !== element)
            return;

        if (this.pausing && !element.paused) {
            // Resume during the fade-out: the element never paused, so turn the ramp around.
            this.pausing = false;
            this.sounding = true;
            this.fadePlayingTo(element, this.target);
            return;
        }

        if (!element.paused && !element.ended) {
            this.startPlayback(element);
            return;
        }

        const token = ++this.playToken;
        this.pausing = false;
        this.sounding = false;
        this.fade.cancel();

        if (this.target > 0) {
            element.muted = false;
            this.fade.snap(0);
        } else {
            this.fade.snap(0);
            applyMediaVolume(element, 0);
        }

        let result: Promise<void>;
        try {
            result = element.play();
        } catch {
            this.failPlay(element, token, onRejected);
            return;
        }

        result.then(() => {
            if (this.element !== element || token !== this.playToken)
                return;

            if (!element.paused)
                this.startPlayback(element);
        }, () => {
            this.failPlay(element, token, onRejected);
        });
    }

    /** Fades the element out to 0 and pauses it once the ramp completes. */
    pause(element: HTMLMediaElement): void {
        if (this.element !== element)
            return;

        if (element.paused || element.ended) {
            this.playToken++;
            this.pausing = false;
            this.sounding = false;
            this.settle(element);
            return;
        }

        if (this.pausing)
            return;

        this.playToken++;
        this.pausing = true;

        if (this.sounding && this.fade.currentLevel > 0) {
            this.fade.fadeTo(0, {onComplete: () => this.finishPause(element)});
            return;
        }

        this.finishPause(element);
    }

    /** Handles the element's play event, including native autoplay. */
    handlePlay(element: HTMLMediaElement): void {
        if (this.element !== element || element.paused)
            return;

        if (this.pausing) {
            this.pausing = false;
            this.sounding = true;
            this.fadePlayingTo(element, this.target);
            return;
        }

        this.startPlayback(element);
    }

    /** Handles the element's pause event, cancelling any fade and restoring the idle volume. */
    handlePause(element: HTMLMediaElement): void {
        if (this.element !== element)
            return;

        this.playToken++;
        this.pausing = false;
        this.sounding = false;
        this.settle(element);
    }

    /** Handles natural end: cancels timers and restores the remembered volume for the next replay. */
    handleEnded(element: HTMLMediaElement): void {
        if (this.element !== element)
            return;

        this.playToken++;
        this.pausing = false;
        this.sounding = false;
        this.settle(element);
    }

    /** Cancels timers/callbacks on unmount or when the element is replaced. */
    dispose(): void {
        this.fade.cancel();
        this.playToken++;
        this.pausing = false;
        this.sounding = false;
        this.element = null;
    }

    private startPlayback(element: HTMLMediaElement): void {
        this.pausing = false;
        if (this.sounding)
            return;

        this.sounding = true;
        if (this.target <= 0) {
            this.fade.snap(0);
            applyMediaVolume(element, 0);
            return;
        }

        element.muted = false;
        this.fade.snap(0);
        this.fade.fadeTo(this.target, {onComplete: () => this.finishFade(element)});
    }

    private fadePlayingTo(element: HTMLMediaElement, target: number): void {
        if (target > 0)
            element.muted = false;
        this.fade.fadeTo(target, {onComplete: () => this.finishFade(element)});
    }

    private finishFade(element: HTMLMediaElement): void {
        if (this.element !== element || this.pausing || !this.sounding || element.paused)
            return;

        applyMediaVolume(element, this.target);
    }

    private finishPause(element: HTMLMediaElement): void {
        if (this.element !== element || !this.pausing)
            return;

        this.pausing = false;
        this.sounding = false;
        if (!element.paused)
            element.pause();
        this.settle(element);
    }

    private settle(element: HTMLMediaElement): void {
        this.pausing = false;
        this.sounding = false;
        this.fade.snap(this.target);
        applyMediaVolume(element, this.target);
    }

    private failPlay(element: HTMLMediaElement, token: number, onRejected?: () => void): void {
        if (this.element !== element || token !== this.playToken)
            return;

        this.pausing = false;
        this.sounding = false;
        this.fade.cancel();
        this.settle(element);
        onRejected?.();
    }
}

/** Binds a MediaElementFade to a media element ref and keeps its target in sync with React state. */
export function useMediaElementFade(
    elementRef: RefObject<HTMLMediaElement | null>,
    volume: number,
    resetKey: unknown,
    active = true
): MediaElementFade {
    const controllerRef = useRef<MediaElementFade | null>(null);
    controllerRef.current ??= new MediaElementFade();
    const controller = controllerRef.current;

    useLayoutEffect(() => {
        controller.attach(active ? elementRef.current : null, volume);
    }, [controller, elementRef, volume, resetKey, active]);

    useEffect(() => () => controller.dispose(), [controller]);

    return controller;
}
