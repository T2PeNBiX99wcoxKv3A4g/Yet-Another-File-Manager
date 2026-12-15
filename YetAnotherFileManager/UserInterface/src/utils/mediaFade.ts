/**
 * Shared timing for preview audio fades. A literal few hundred microseconds is inaudible, so the
 * pause/resume transition uses a normal short fade of 160 ms on every playback path.
 */
export const MEDIA_FADE_MS = 160;

export interface FadeScheduler {
    now(): number;
    request(callback: () => void): number;
    cancel(handle: number): void;
}

export const defaultFadeScheduler: FadeScheduler = {
    now: () => performance.now(),
    request: (callback) => requestAnimationFrame(callback),
    cancel: (handle) => cancelAnimationFrame(handle),
};

export interface FadeToOptions {
    durationMs?: number;
    onComplete?: () => void;
}

function clampLevel(level: number): number {
    return Number.isFinite(level) ? Math.min(1, Math.max(0, level)) : 0;
}

/**
 * A cancellable linear volume ramp shared by media elements and WebAudio gains. The current level
 * is always kept so a fade interrupted by a resume or a volume change can turn around from where
 * it actually is instead of restarting from an endpoint. A new fade replaces the previous pending
 * completion, which is what makes rapid play/pause clicks settle on the latest request.
 */
export class MediaFade {
    private readonly apply: (level: number) => void;
    private readonly scheduler: FadeScheduler;
    private readonly durationMs: number;
    private level: number;
    private target: number;
    private from = 0;
    private startedAt = 0;
    private activeDuration = 0;
    private handle: number | null = null;
    private completion: (() => void) | null = null;
    private generation = 0;

    constructor(
        apply: (level: number) => void,
        initialLevel = 0,
        options: {durationMs?: number; scheduler?: FadeScheduler} = {}
    ) {
        this.apply = apply;
        this.scheduler = options.scheduler ?? defaultFadeScheduler;
        this.durationMs = options.durationMs ?? MEDIA_FADE_MS;
        this.level = clampLevel(initialLevel);
        this.target = this.level;
    }

    /** The level currently applied, between 0 and 1. */
    get currentLevel(): number {
        return this.level;
    }

    /** The level the current or last fade is heading to. */
    get targetLevel(): number {
        return this.target;
    }

    get running(): boolean {
        return this.handle !== null;
    }

    /** Stops any fade and jumps straight to level without running a pending completion. */
    snap(level: number): void {
        this.stopTimer();
        this.completion = null;
        const next = clampLevel(level);
        this.target = next;
        this.level = next;
        this.apply(next);
    }

    /** Stops a running fade at its current level and cancels any pending completion. */
    cancel(): void {
        this.stopTimer();
        this.completion = null;
        this.target = this.level;
    }

    /** Ramps from the current level to target; a zero duration or matching level snaps at once. */
    fadeTo(target: number, options: FadeToOptions = {}): void {
        const next = clampLevel(target);
        const duration = options.durationMs ?? this.durationMs;
        const complete = options.onComplete ?? null;
        this.stopTimer();

        if (next === this.level || duration <= 0) {
            this.completion = null;
            this.target = next;
            this.level = next;
            this.apply(next);
            complete?.();
            return;
        }

        this.target = next;
        this.from = this.level;
        this.startedAt = this.scheduler.now();
        this.activeDuration = duration;
        this.completion = complete;
        this.schedule(this.generation);
    }

    private schedule(generation: number): void {
        this.handle = this.scheduler.request(() => {
            if (generation !== this.generation)
                return;

            this.handle = null;
            this.step(generation);
        });
    }

    private step(generation: number): void {
        if (generation !== this.generation)
            return;

        const elapsed = this.scheduler.now() - this.startedAt;
        const progress = Math.min(1, Math.max(0, elapsed / this.activeDuration));
        const level = this.from + (this.target - this.from) * progress;

        if (progress >= 1) {
            this.level = this.target;
            this.apply(this.level);
            const complete = this.completion;
            this.completion = null;
            complete?.();
            return;
        }

        if (level !== this.level) {
            this.level = level;
            this.apply(level);
        }

        this.schedule(generation);
    }

    private stopTimer(): void {
        this.generation++;
        if (this.handle !== null) {
            this.scheduler.cancel(this.handle);
            this.handle = null;
        }
    }
}
