import {type ReactNode, useEffect, useState} from "react";
import {
    createTranslator,
    LocaleContext,
    loadStrings,
    Native,
    TranslationContext,
    type I18nPayload,
    type LocalizationKey,
    type Translate,
} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {latestSettings, subscribeSettings} from "./api/settings";

type AnyTranslate = Translate<string>;

let seeded: I18nPayload | null = null;
let availableLocales: string[] | null = null;
/** The settings language the loaded table came from; null means English, undefined means unknown. */
let appliedLanguage: string | null | undefined = undefined;

/** Uses the table `app.bootstrap` already carried, avoiding the first `i18n.get` round trip. */
export function seedLocalization(payload: I18nPayload | null | undefined,
                                 language: string | null | undefined): void {
    if (!payload || typeof payload.locale !== "string" || !payload.strings)
        return;

    seeded = payload;
    if (Array.isArray(payload.available))
        availableLocales = payload.available;
    appliedLanguage = language === undefined ? undefined : language || null;

    if (typeof document !== "undefined")
        document.documentElement.lang = payload.locale;
}

/** The locale codes the host offers, once a table has been loaded or bootstrapped. */
export function knownLocales(): string[] | null {
    return availableLocales;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function normalizeLanguage(value: unknown): string | null {
    return typeof value === "string" && value.length > 0 ? value : null;
}

/**
 * Loads the string table from the host once and reloads it only when the language setting actually
 * changes, unlike the shared provider which refetches and rebuilds the translator on every
 * `settings.changed`.
 */
export function LocalizationProvider({children}: {children: ReactNode}) {
    const [translate, setTranslate] = useState<AnyTranslate>(
        () => createTranslator<LocalizationKey>(seeded?.strings ?? {}) as unknown as AnyTranslate);
    const [locale, setLocale] = useState(() => seeded?.locale ?? "en");

    useEffect(() => {
        let cancelled = false;
        let sequence = 0;

        const apply = (payload: I18nPayload) => {
            if (!payload || typeof payload.locale !== "string" || !payload.strings)
                return;

            seeded = payload;
            if (Array.isArray(payload.available))
                availableLocales = payload.available;

            setLocale(payload.locale);
            setTranslate(() => createTranslator<LocalizationKey>(payload.strings) as unknown as AnyTranslate);
        };

        const load = async () => {
            const request = ++sequence;

            try {
                const payload = await loadStrings();

                if (cancelled || request !== sequence)
                    return;

                apply(payload);

                if (appliedLanguage === undefined) {
                    const latest = latestSettings();
                    if (latest)
                        appliedLanguage = normalizeLanguage(latest.language);
                }
            } catch {
                // Keep the key-fallback translator.
            }
        };

        // Use the settings language as the comparison baseline, never the resolved locale table.
        if (appliedLanguage === undefined) {
            const latest = latestSettings();
            if (latest)
                appliedLanguage = normalizeLanguage(latest.language);
        }

        if (!seeded)
            void load();

        const applyLanguage = (requested: string | null) => {
            if (appliedLanguage === undefined) {
                appliedLanguage = requested;
                return;
            }

            if (requested === appliedLanguage)
                return;

            appliedLanguage = requested;
            void load();
        };

        const unsubscribeSettings = subscribeSettings(() => {
            applyLanguage(normalizeLanguage(latestSettings()?.language));
        });

        const unsubscribeNative = Native.available
            ? Native.on((message) => {
                if ((message as {type?: string}).type !== "settings.changed")
                    return;

                const data = (message as {data?: unknown}).data;
                if (isRecord(data))
                    applyLanguage(normalizeLanguage(data.language));
            })
            : () => undefined;

        return () => {
            cancelled = true;
            sequence++;
            unsubscribeSettings();
            unsubscribeNative();
        };
    }, []);

    useEffect(() => {
        document.documentElement.lang = locale;
    }, [locale]);

    return (
        <TranslationContext.Provider value={translate}>
            <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
        </TranslationContext.Provider>
    );
}
