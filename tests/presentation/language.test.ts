import { describe, expect, it } from "vitest";
import { intlLocale, isRightToLeft, LANGUAGES, languageOf, pickLanguage } from "$presentation";

describe("pickLanguage", () => {
    it("speaks the language the page says, even when the browser prefers another", () => {
        expect(pickLanguage({ declared: "ko", browser: ["ja"] })).toBe("ko");
    });

    it("speaks English on a page whose language it does not speak or that says it is unknown", () => {
        expect(pickLanguage({ declared: "uk", browser: ["ko"] })).toBe("en");
        expect(pickLanguage({ declared: "", browser: ["ko"] })).toBe("en");
    });

    it("takes the browser's first language it speaks only when nothing on the page says one", () => {
        expect(pickLanguage({ declared: null, browser: ["uk", "pt-BR", "en"] })).toBe("pt-br");
        expect(pickLanguage({ declared: null, browser: ["uk"] })).toBe("en");
        expect(pickLanguage({ declared: null, browser: [] })).toBe("en");
    });
});

describe("languageOf", () => {
    it.each([
        ["en", "en"],
        ["en-GB", "en"],
        ["ko-KR", "ko"],
        ["JA", "ja"],
        [" fr-CA ", "fr"],
        // The blog's paths, and its pages' lang.
        ["zh-hans", "zh-hans"],
        ["zh-hant", "zh-hant"],
        ["pt-br", "pt-br"],
        ["pt-BR", "pt-br"],
        ["pt_BR", "pt-br"],
        ["pt-PT", "pt"],
        ["pt", "pt"],
        ["es-419", "es-419"],
        ["es", "es"],
        ["es-ES", "es"],
        // Chinese: the script decides, else the region.
        ["zh", "zh-hans"],
        ["zh-CN", "zh-hans"],
        ["zh-SG", "zh-hans"],
        ["zh-TW", "zh-hant"],
        ["zh-HK", "zh-hant"],
        ["zh-MO", "zh-hant"],
        ["zh-Hant", "zh-hant"],
        ["zh-Hans-TW", "zh-hans"],
        ["zh-Hant-CN", "zh-hant"],
        // Spanish of the regions CLDR puts under Latin America.
        ["es-MX", "es-419"],
        ["es-US", "es-419"],
        ["es-AR", "es-419"],
        ["es-CO", "es-419"],
        ["es-GQ", "es"],
        // The old code for Indonesian.
        ["in", "id"],
        ["in-ID", "id"],
        ["ar-EG", "ar"],
        ["hi-IN", "hi"],
    ])("%s → %s", (code, language) => {
        expect(languageOf(code)).toBe(language);
    });

    it("gives null for a language it does not speak", () => {
        expect(languageOf("uk")).toBeNull();
        expect(languageOf("")).toBeNull();
        expect(languageOf("x-klingon")).toBeNull();
    });

    it("reads every language back as itself", () => {
        for (const language of LANGUAGES) expect(languageOf(language)).toBe(language);
    });
});

describe("intlLocale", () => {
    it("writes the code Intl knows, with Western digits", () => {
        expect(intlLocale("zh-hans")).toBe("zh-Hans-u-nu-latn");
        expect(intlLocale("zh-hant")).toBe("zh-Hant-u-nu-latn");
        expect(intlLocale("pt-br")).toBe("pt-BR-u-nu-latn");
        expect(intlLocale("pt")).toBe("pt-PT-u-nu-latn");
        expect(intlLocale("es-419")).toBe("es-419-u-nu-latn");
        expect(intlLocale("ar")).toBe("ar-u-nu-latn");
    });

    it("gives a locale Intl takes for every language, with digits 0–9", () => {
        for (const language of LANGUAGES) {
            const locale = intlLocale(language);
            expect(Intl.NumberFormat.supportedLocalesOf([locale])).toHaveLength(1);
            expect(new Intl.NumberFormat(locale).format(1234567890)).toMatch(/^[0-9.,\s  '’]+$/);
        }
    });
});

describe("isRightToLeft", () => {
    it("is Arabic alone", () => {
        expect(LANGUAGES.filter(isRightToLeft)).toEqual(["ar"]);
    });
});
