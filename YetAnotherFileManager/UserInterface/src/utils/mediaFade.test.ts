import {describe, expect, it} from "vitest";
import {MEDIA_FADE_MS, MediaFade, type FadeScheduler} from "./mediaFade";
import {MediaElementFade} from "../ui/fadedMedia";

class FakeScheduler implements FadeScheduler {
    time = 0;
    private nextId = 1;
    private readonly callbacks = new Map<number, () => void>();

    now(): number {
        return this.time;
    }

    request(callback: () => void): number {
        const id = this.nextId++;
        this.callbacks.set(id, callback);
        return id;
    }

    cancel(handle: number): void {
        this.callbacks.delete(handle);
    }

    advance(ms: number): void {
        this.time += ms;
        const pending = [...this.callbacks.values()];
        this.callbacks.clear();
        for (const callback of pending)
            callback();
    }
}

class FakeMedia {
    volume = 1;
    muted = false;
    paused = true;
    ended = false;
    currentTime = 0;
    duration = 10;
    seeking = false;
    playCalls = 0;
    pauseCalls = 0;
    rejectPlay = false;

    play(): Promise<void> {
        this.playCalls++;
        if (this.rejectPlay) {
            this.paused = true;
            return Promise.reject(new Error("blocked"));
        }
        this.paused = false;
        return Promise.resolve();
    }

    pause(): void {
        this.pauseCalls++;
        this.paused = true;
    }

    asElement(): HTMLMediaElement {
        return this as unknown as HTMLMediaElement;
    }
}

describe("preview media fade", () => {
    it("uses an audible short fade duration, not literal microseconds", () => {
        expect(MEDIA_FADE_MS).toBe(160);
        expect(MEDIA_FADE_MS).toBeGreaterThanOrEqual(100);
        expect(MEDIA_FADE_MS).toBeLessThanOrEqual(250);
    });

    it("ramps linearly, clamps values and applies the exact final level once", () => {
        const scheduler = new FakeScheduler();
        const levels: number[] = [];
        let completed = 0;
        const fade = new MediaFade((level) => levels.push(level), 0, {scheduler});

        fade.fadeTo(0.8, {onComplete: () => completed++});
        expect(fade.running).toBe(true);
        expect(fade.currentLevel).toBe(0);

        scheduler.advance(MEDIA_FADE_MS / 2);
        expect(fade.currentLevel).toBeCloseTo(0.4);
        expect(completed).toBe(0);

        scheduler.advance(MEDIA_FADE_MS / 2);
        expect(fade.currentLevel).toBe(0.8);
        expect(fade.running).toBe(false);
        expect(completed).toBe(1);
        expect(levels.at(-1)).toBe(0.8);

        fade.snap(5);
        expect(fade.currentLevel).toBe(1);
        fade.snap(Number.NaN);
        expect(fade.currentLevel).toBe(0);
    });

    it("cancels a pending pause completion when resuming mid-fade from the current level", () => {
        const scheduler = new FakeScheduler();
        const levels: number[] = [];
        let paused = 0;
        let resumed = 0;
        const fade = new MediaFade((level) => levels.push(level), 0.8, {scheduler});

        fade.fadeTo(0, {onComplete: () => paused++});
        scheduler.advance(MEDIA_FADE_MS / 2);
        expect(fade.currentLevel).toBeCloseTo(0.4);

        fade.fadeTo(0.8, {onComplete: () => resumed++});
        expect(paused).toBe(0);
        scheduler.advance(MEDIA_FADE_MS / 2);
        expect(fade.currentLevel).toBeCloseTo(0.6);

        scheduler.advance(MEDIA_FADE_MS / 2);
        expect(fade.currentLevel).toBe(0.8);
        expect(resumed).toBe(1);
        expect(paused).toBe(0);
        expect(levels.at(-1)).toBe(0.8);
    });

    it("snap and cancel stop timers and never run stale completions", () => {
        const scheduler = new FakeScheduler();
        const fade = new MediaFade(() => undefined, 0, {scheduler});
        let completed = 0;

        fade.fadeTo(1, {onComplete: () => completed++});
        scheduler.advance(MEDIA_FADE_MS / 4);
        fade.cancel();
        expect(fade.currentLevel).toBeCloseTo(0.25);
        expect(fade.running).toBe(false);
        scheduler.advance(MEDIA_FADE_MS);
        expect(completed).toBe(0);
        expect(fade.currentLevel).toBeCloseTo(0.25);

        fade.fadeTo(1, {onComplete: () => completed++});
        scheduler.advance(MEDIA_FADE_MS / 4);
        fade.snap(0.1);
        scheduler.advance(MEDIA_FADE_MS);
        expect(completed).toBe(0);
        expect(fade.currentLevel).toBe(0.1);
    });

    it("settles rapid repeated targets on the latest request", () => {
        const scheduler = new FakeScheduler();
        const fade = new MediaFade(() => undefined, 0, {scheduler});
        const calls: string[] = [];

        fade.fadeTo(1, {onComplete: () => calls.push("play-1")});
        scheduler.advance(40);
        fade.fadeTo(0, {onComplete: () => calls.push("pause")});
        scheduler.advance(40);
        fade.fadeTo(0.5, {onComplete: () => calls.push("play-2")});
        fade.fadeTo(1, {onComplete: () => calls.push("play-3")});
        scheduler.advance(MEDIA_FADE_MS);

        expect(calls).toEqual(["play-3"]);
        expect(fade.currentLevel).toBe(1);
    });

    it("snaps immediately when the target already matches or duration is zero", () => {
        const scheduler = new FakeScheduler();
        const levels: number[] = [];
        let completed = 0;
        const fade = new MediaFade((level) => levels.push(level), 0.5, {scheduler});

        fade.fadeTo(0.5, {onComplete: () => completed++});
        expect(completed).toBe(1);
        expect(fade.running).toBe(false);
        expect(levels.at(-1)).toBe(0.5);

        fade.fadeTo(1, {durationMs: 0, onComplete: () => completed++});
        expect(completed).toBe(2);
        expect(fade.currentLevel).toBe(1);
        expect(fade.running).toBe(false);
    });
});

describe("media element fade controller", () => {
    it("fades out before pausing and restores the remembered volume while idle", () => {
        const scheduler = new FakeScheduler();
        const media = new FakeMedia();
        const controller = new MediaElementFade(scheduler);
        const element = media.asElement();

        controller.attach(element, 0.8);
        expect(media.volume).toBe(0.8);
        expect(media.muted).toBe(false);

        controller.play(element);
        return Promise.resolve().then(() => {
            expect(media.paused).toBe(false);
            expect(media.volume).toBe(0);
            scheduler.advance(MEDIA_FADE_MS);
            expect(media.volume).toBe(0.8);

            controller.pause(element);
            expect(controller.isPausing()).toBe(true);
            scheduler.advance(MEDIA_FADE_MS / 2);
            expect(media.paused).toBe(false);
            expect(media.pauseCalls).toBe(0);
            expect(media.volume).toBeCloseTo(0.4);

            scheduler.advance(MEDIA_FADE_MS / 2);
            expect(media.pauseCalls).toBe(1);
            expect(media.paused).toBe(true);
            expect(media.volume).toBe(0.8);
            expect(media.muted).toBe(false);
            expect(controller.isPausing()).toBe(false);
        });
    });

    it("cancels a pending pause when played during fade-out", () => {
        const scheduler = new FakeScheduler();
        const media = new FakeMedia();
        const controller = new MediaElementFade(scheduler);
        const element = media.asElement();

        controller.attach(element, 0.8);
        controller.play(element);
        return Promise.resolve().then(() => {
            scheduler.advance(MEDIA_FADE_MS);
            controller.pause(element);
            scheduler.advance(MEDIA_FADE_MS / 2);

            controller.play(element);
            expect(controller.isPausing()).toBe(false);
            scheduler.advance(MEDIA_FADE_MS / 2);
            expect(media.pauseCalls).toBe(0);
            expect(media.paused).toBe(false);
            expect(media.volume).toBeCloseTo(0.6);

            scheduler.advance(MEDIA_FADE_MS / 2);
            expect(media.volume).toBe(0.8);
            expect(media.pauseCalls).toBe(0);
        });
    });

    it("retargets smoothly when volume or mute changes mid-fade", () => {
        const scheduler = new FakeScheduler();
        const media = new FakeMedia();
        const controller = new MediaElementFade(scheduler);
        const element = media.asElement();

        controller.attach(element, 0.8);
        controller.play(element);
        return Promise.resolve().then(() => {
            scheduler.advance(MEDIA_FADE_MS / 4);
            expect(media.volume).toBeCloseTo(0.2);
            controller.setTarget(0.4);
            scheduler.advance(MEDIA_FADE_MS / 2);
            expect(media.volume).toBeCloseTo(0.3);
            scheduler.advance(MEDIA_FADE_MS / 2);
            expect(media.volume).toBe(0.4);

            controller.setTarget(0);
            scheduler.advance(MEDIA_FADE_MS / 2);
            expect(media.muted).toBe(false);
            expect(media.volume).toBeCloseTo(0.2);
            controller.setTarget(0.7);
            controller.setTarget(0.5);
            scheduler.advance(MEDIA_FADE_MS);
            expect(media.volume).toBe(0.5);
            expect(media.muted).toBe(false);
            expect(media.paused).toBe(false);
        });
    });

    it("restores the target and reports rejection when play() fails", () => {
        const scheduler = new FakeScheduler();
        const media = new FakeMedia();
        media.rejectPlay = true;
        const controller = new MediaElementFade(scheduler);
        const element = media.asElement();
        let rejected = 0;

        controller.attach(element, 0.65);
        controller.play(element, () => rejected++);
        return Promise.resolve().then(() => {
            expect(rejected).toBe(1);
            expect(media.volume).toBe(0.65);
            expect(media.muted).toBe(false);
            expect(media.paused).toBe(true);
            expect(controller.isPausing()).toBe(false);
        });
    });

    it("ignores stale pause callbacks after detach or dispose", () => {
        const scheduler = new FakeScheduler();
        const media = new FakeMedia();
        const controller = new MediaElementFade(scheduler);
        const element = media.asElement();

        controller.attach(element, 0.8);
        controller.play(element);
        return Promise.resolve().then(() => {
            scheduler.advance(MEDIA_FADE_MS);
            controller.pause(element);
            scheduler.advance(MEDIA_FADE_MS / 2);
            controller.dispose();
            scheduler.advance(MEDIA_FADE_MS);
            expect(media.pauseCalls).toBe(0);
            expect(media.paused).toBe(false);
        });
    });
});
