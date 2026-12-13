// The algorithms explained, in the language shown: a chunk for each language, loaded the first time the explanations
// are shown — the hash generator itself never waits for them.

import type { Language } from "$presentation";
import type { Explanation } from "./explain/en";

/** Each language's explanations, as a chunk of its own. */
const LOADERS: Readonly<Record<Language, () => Promise<Explanation>>> = {
    en: () => import("./explain/en").then((module) => module.en),
    ko: () => import("./explain/ko").then((module) => module.ko),
    ja: () => import("./explain/ja").then((module) => module.ja),
    "zh-hans": () => import("./explain/zh-hans").then((module) => module.zhHans),
    "zh-hant": () => import("./explain/zh-hant").then((module) => module.zhHant),
    id: () => import("./explain/id").then((module) => module.id),
    es: () => import("./explain/es").then((module) => module.es),
    "es-419": () => import("./explain/es-419").then((module) => module.es419),
    fr: () => import("./explain/fr").then((module) => module.fr),
    pt: () => import("./explain/pt").then((module) => module.pt),
    "pt-br": () => import("./explain/pt-br").then((module) => module.ptBr),
    vi: () => import("./explain/vi").then((module) => module.vi),
    de: () => import("./explain/de").then((module) => module.de),
    it: () => import("./explain/it").then((module) => module.it),
    pl: () => import("./explain/pl").then((module) => module.pl),
    ru: () => import("./explain/ru").then((module) => module.ru),
    th: () => import("./explain/th").then((module) => module.th),
    ar: () => import("./explain/ar").then((module) => module.ar),
    nl: () => import("./explain/nl").then((module) => module.nl),
    sv: () => import("./explain/sv").then((module) => module.sv),
    tr: () => import("./explain/tr").then((module) => module.tr),
    hi: () => import("./explain/hi").then((module) => module.hi),
};

export class Explanations {
    /** The table shown; null until the first one is there. */
    table: Explanation | null = $state.raw(null);
    #shown: Language | null = null;
    #requested: Language | null = null;

    /** Shows the explanations in `language` — English if its chunk cannot be loaded. */
    async show(language: Language): Promise<void> {
        this.#requested = language;
        if (this.#shown === language) return;
        const table = await tableOf(language);
        // A newer choice may have come while this one loaded.
        if (this.#requested !== language || table === null) return;
        this.table = table;
        this.#shown = language;
    }
}

async function tableOf(language: Language): Promise<Explanation | null> {
    try {
        return await LOADERS[language]();
    } catch {
        // The chunk did not load (the network, a page that moved the files): English, or nothing yet.
        return language === "en" ? null : tableOf("en");
    }
}
