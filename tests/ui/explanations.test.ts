// The explanations' tables: every language has one, in English's shape — each key, each list as long, the same
// placeholders, nothing empty — and a note on each algorithm that shares its family with others.

import { describe, expect, it } from "vitest";
import { ALGORITHMS, FAMILY_NAMES, factsOf, membersOf, type FamilyId } from "$domain";
import { LANGUAGES } from "$presentation";
import { en, type Explanation } from "../../src/ui/explain/en";

const TABLES = import.meta.glob<Record<string, Explanation>>("../../src/ui/explain/*.ts", { eager: true });
const WRITTEN = Object.entries(TABLES).map(([path, module]) => {
    const values = Object.values(module).filter((value) => typeof value === "object");
    expect(values, path).toHaveLength(1);
    return [path.replace(/^.*\/|\.ts$/g, ""), values[0]!] as const;
});

const placeholders = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]!).sort();

/** Each text of `table` by its path (`families.sha2.steps.0.title`). */
function texts(table: unknown, path = ""): Map<string, string> {
    const found = new Map<string, string>();
    if (typeof table === "string") found.set(path, table);
    else if (table !== null && typeof table === "object")
        for (const [key, value] of Object.entries(table))
            for (const [at, text] of texts(value, path === "" ? key : `${path}.${key}`)) found.set(at, text);
    return found;
}

const ENGLISH = texts(en);

it("has a table for each language, and for no other", () => {
    expect(WRITTEN.map(([language]) => language).sort()).toEqual([...LANGUAGES].sort());
});

it("says something of its own in each language", () => {
    // A table copied from English whole would pass every check of shape. Who designed a family is names alone,
    // written the same everywhere.
    for (const [language, table] of WRITTEN) {
        if (language === "en") continue;
        const sentences = [...texts(table)].filter(
            ([path, text]) => !path.endsWith(".by") && text.split(" ").length >= 6,
        );
        const same = sentences.filter(([path, text]) => text === ENGLISH.get(path));
        expect(
            same.map(([path]) => path),
            language,
        ).toEqual([]);
    }
});

describe.each(WRITTEN)("%s", (_language, table) => {
    const own = texts(table);

    it("has each text English has, and no other", () => {
        expect([...own.keys()]).toEqual([...ENGLISH.keys()]);
    });

    it("keeps English's placeholders in each, and leaves none empty", () => {
        for (const [path, text] of own) {
            expect(text.trim(), path).not.toBe("");
            expect(placeholders(text), path).toEqual(placeholders(ENGLISH.get(path)!));
        }
    });
});

describe("what is explained", () => {
    it("explains every family, and notes each algorithm that shares its family", () => {
        expect(Object.keys(en.families)).toEqual(Object.keys(FAMILY_NAMES));
        const shared = ALGORITHMS.map((each) => each.id).filter(
            (id) => membersOf(factsOf(id).family as FamilyId).length > 1,
        );
        expect(Object.keys(en.notes).sort()).toEqual([...shared].sort());
    });

    it("names every structure the facts use", () => {
        const used = new Set(ALGORITHMS.map((each) => factsOf(each.id).structure));
        expect(Object.keys(en.structures).sort()).toEqual([...used].sort());
    });
});
