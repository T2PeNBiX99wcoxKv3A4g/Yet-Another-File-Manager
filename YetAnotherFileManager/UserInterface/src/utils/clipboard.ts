/**
 * Puts text on the system clipboard. The web view can refuse the write — a page without the
 * permission, or a window the user never touched — and there is nothing sensible to tell them
 * about a copy that did not happen, so the refusal is swallowed here instead of turning every
 * caller into its own try/catch.
 */
export async function copyText(text: string): Promise<void> {
    await navigator.clipboard.writeText(text).catch(() => undefined);
}
