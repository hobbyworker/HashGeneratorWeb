// Which language the hash generator speaks: one of the blog's — the language the page around it says it is in, and only
// when no element says one, the browser's; else English. Codes come in three systems — the blog's paths (`zh-hans`,
// `pt-br`, `es-419`), pages' `lang` (`pt-BR`, `zh-Hant-TW`), and Intl's (`zh-Hans`) — and each turn between them is one
// function here.

/** The languages, as the blog's paths write them. */
export const LANGUAGES = [
    "en",
    "ko",
    "ja",
    "zh-hans",
    "zh-hant",
    "id",
    "es",
    "es-419",
    "fr",
    "pt",
    "pt-br",
    "vi",
    "de",
    "it",
    "pl",
    "ru",
    "th",
    "ar",
    "nl",
    "sv",
    "tr",
    "hi",
] as const;

export type Language = (typeof LANGUAGES)[number];

/** What the page says of its language. */
export interface PageReading {
    /** The `lang` of the element or its nearest ancestor with one, as written; "" says it is unknown. Null: none. */
    readonly declared: string | null;
    /** The browser's languages, most wanted first. */
    readonly browser: readonly string[];
}

/** The regions CLDR puts under Latin American Spanish (es-419). */
const LATIN_AMERICA: ReadonlySet<string> = new Set([
    "419",
    "ar",
    "bo",
    "br",
    "bz",
    "cl",
    "co",
    "cr",
    "cu",
    "do",
    "ec",
    "gt",
    "hn",
    "mx",
    "ni",
    "pa",
    "pe",
    "pr",
    "py",
    "sv",
    "us",
    "uy",
    "ve",
]);

/** The language to speak on a page that reads so. */
export function pickLanguage(reading: PageReading): Language {
    if (reading.declared !== null) return languageOf(reading.declared) ?? "en";
    for (const code of reading.browser) {
        const language = languageOf(code);
        if (language) return language;
    }
    return "en";
}

/** One of the languages for a code as pages and browsers write it — `ko`, `ko-KR`, `zh-Hant-TW`, `pt_BR` — or null. */
export function languageOf(code: string): Language | null {
    const [base = "", ...rest] = code.trim().toLowerCase().replace(/_/g, "-").split("-");
    const script = rest.find((subtag) => subtag.length === 4);
    const region = rest.find((subtag) => subtag.length === 2 || /^\d{3}$/.test(subtag));
    switch (base) {
        case "zh":
            if (script) return script === "hant" ? "zh-hant" : "zh-hans";
            return region === "tw" || region === "hk" || region === "mo" ? "zh-hant" : "zh-hans";
        case "es":
            return region && LATIN_AMERICA.has(region) ? "es-419" : "es";
        case "pt":
            return region === "br" ? "pt-br" : "pt";
        case "in":
            return "id";
        default:
            return LANGUAGES.find((language) => language === base) ?? null;
    }
}

/** Whether `language` is written right to left. */
export function isRightToLeft(language: Language): boolean {
    return language === "ar";
}

/** `language` as Intl and the glossary write it, its digits 0–9 in every language. */
export function intlLocale(language: Language): string {
    const tag =
        language === "zh-hans"
            ? "zh-Hans"
            : language === "zh-hant"
              ? "zh-Hant"
              : language === "pt-br"
                ? "pt-BR"
                : language === "pt"
                  ? "pt-PT"
                  : language;
    return `${tag}-u-nu-latn`;
}
