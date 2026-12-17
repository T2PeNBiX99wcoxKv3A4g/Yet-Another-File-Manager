/**
 * Where each tab was scrolled to. A tab's page is unmounted when another tab is shown, so the web
 * view forgets every scroll position in it; this remembers the scrollers that actually moved and
 * puts them back when the tab returns.
 */

interface Offsets {
    top: number;
    left: number;
}

/** The scrollers of each tab, addressed by their place in the page instead of by element. */
const memory = new Map<string, Map<string, Offsets>>();

/** Bumped when a key is forgotten, so a restore still retrying stops touching the new page. */
const generations = new Map<string, number>();

/**
 * The key one tab's position at one location is remembered under. Keeping the location in the
 * key means an old folder's offset can never be restored onto the folder the tab moved to.
 */
export function tabScrollKey(tabId: string, location: string): string {
    return `${tabId}\u0000${location}`;
}

/**
 * A stable address for one scroller: its tag and child index on every level below the root. The
 * same page mounts with the same structure, so the address still finds it after a remount.
 */
function pathOf(root: HTMLElement, node: Element): string {
    const parts: string[] = [];
    let current: Element | null = node;

    while (current && current !== root) {
        const parent: Element | null = current.parentElement;
        if (!parent) return "";

        parts.push(`${current.tagName}:${Array.prototype.indexOf.call(parent.children, current)}`);
        current = parent;
    }

    return parts.reverse().join("/");
}

function find(root: HTMLElement, path: string): HTMLElement | null {
    if (path.length === 0) return null;

    let current: Element | undefined = root;

    for (const part of path.split("/")) {
        const [tag, index] = part.split(":");
        const next: Element | undefined = current?.children[Number(index)];

        if (!next || next.tagName !== tag) return null;
        current = next;
    }

    return current instanceof HTMLElement ? current : null;
}

/** Records one scroll event; only the scroller that actually moved is written. */
export function rememberScrolled(root: HTMLElement, target: EventTarget | null, key: string) {
    if (!(target instanceof HTMLElement) || !root.contains(target)) return;

    const path = pathOf(root, target);
    if (path.length === 0) return;

    let entries = memory.get(key);
    if (!entries) {
        entries = new Map();
        memory.set(key, entries);
    }

    // Back at the origin: nothing to put back when the tab returns.
    if (target.scrollTop === 0 && target.scrollLeft === 0) {
        entries.delete(path);
        if (entries.size === 0) memory.delete(key);
        return;
    }

    entries.set(path, {top: target.scrollTop, left: target.scrollLeft});
}

/**
 * Drops a tab's positions, such as when the tab moved to another folder. Passing a tab id also
 * drops every location key remembered under it.
 */
export function forgetScroll(key: string) {
    const prefix = `${key}\u0000`;

    for (const stored of memory.keys())
        if (stored === key || stored.startsWith(prefix)) {
            memory.delete(stored);
            generations.set(stored, (generations.get(stored) ?? 0) + 1);
        }

    generations.set(key, (generations.get(key) ?? 0) + 1);
}

/**
 * Puts a tab's scroll positions back. A page that mounts late (a lazy page, a listing that is still
 * arriving) grows after the first attempt, so it is retried for a few seconds. The first wheel,
 * click or key cancels the retries so they never fight the user.
 */
export function restoreScroll(root: HTMLElement, key: string): () => void {
    const stored = memory.get(key);
    if (!stored || stored.size === 0) return () => undefined;

    // A copy: the scroll events this restore causes are recorded back into the live snapshot, and
    // a position clamped by a still-growing page must not become the new target.
    const entries = new Map(stored);
    const generation = generations.get(key) ?? 0;
    const timers = new Set<number>();
    const until = Date.now() + 15_000;
    let cancelled = false;

    const stop = () => {
        cancelled = true;

        for (const timer of timers)
            window.clearTimeout(timer);

        timers.clear();
        root.removeEventListener("wheel", stop, true);
        root.removeEventListener("pointerdown", stop, true);
        root.removeEventListener("touchstart", stop, true);
        root.removeEventListener("keydown", stop, true);
    };

    const apply = () => {
        if (cancelled) return;

        // The tab forgot this location (it moved to another folder) while a restore was still
        // retrying; touching the new page now would scroll it to a row it does not have.
        if ((generations.get(key) ?? 0) !== generation) {
            stop();
            return;
        }

        let waiting = false;

        for (const [path, offsets] of entries) {
            const node = find(root, path);

            if (!node) {
                waiting = true;
                continue;
            }

            const reachable = Math.max(0, node.scrollHeight - node.clientHeight);
            const top = Math.min(offsets.top, reachable);

            // A tab coming back has to be where it was the moment it appears; the global smooth
            // rule would otherwise glide it up from the top through its own rows.
            if (Math.abs(node.scrollTop - top) > 1 || (offsets.left > 0 && Math.abs(node.scrollLeft - offsets.left) > 1))
                node.scrollTo({top, left: offsets.left, behavior: "instant"});

            // The content is still shorter than where the tab was (a listing arriving): the rest
            // of the position does not exist yet, so look again after it has grown.
            if (reachable < offsets.top) waiting = true;
        }

        if (waiting && Date.now() < until) {
            const timer = window.setTimeout(() => {
                timers.delete(timer);
                apply();
            }, 250);

            timers.add(timer);
        }
    };

    root.addEventListener("wheel", stop, {capture: true, passive: true});
    root.addEventListener("pointerdown", stop, {capture: true, passive: true});
    root.addEventListener("touchstart", stop, {capture: true, passive: true});
    root.addEventListener("keydown", stop, true);

    apply();

    return stop;
}
