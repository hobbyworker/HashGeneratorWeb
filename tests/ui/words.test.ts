// The word tables: every language has each key English has and no other, with the same placeholders, none empty.

import { describe, expect, it } from "vitest";
import { LANGUAGES, type Language } from "$presentation";
import { en, type Words } from "../../src/ui/words/en";

const TABLES = import.meta.glob<Record<string, Words>>("../../src/ui/words/*.ts", { eager: true });

/** The table of `language`. */
function table(language: Language): Words {
    const module = TABLES[`../../src/ui/words/${language}.ts`];
    expect(module, language).toBeDefined();
    const values = Object.values(module!);
    expect(values, language).toHaveLength(1);
    return values[0]!;
}

const placeholders = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]!).sort();

describe.each(LANGUAGES)("%s", (language) => {
    const words = table(language);

    it("has each key English has, and no other", () => {
        expect(Object.keys(words)).toEqual(Object.keys(en));
    });

    it("keeps each sentence's placeholders, and leaves none empty", () => {
        for (const key of Object.keys(en) as (keyof Words)[]) {
            expect(words[key].trim(), `${language}.${key}`).not.toBe("");
            expect(placeholders(words[key]), `${language}.${key}`).toEqual(placeholders(en[key]));
        }
    });

    it("keeps the names that are not translated", () => {
        expect(words.base64).toBe("Base64");
        expect(words.hmacSummary).toContain("HMAC");
        expect(words.noHmac).toContain("HMAC");
        expect(words.crlf).toContain("CRLF");
    });
});

describe("the tables", () => {
    it("are one for each language, and no other", () => {
        expect(
            Object.keys(TABLES)
                .map((path) => path.replace(/^.*\/|\.ts$/g, ""))
                .sort(),
        ).toEqual([...LANGUAGES].sort());
    });
});
