// The facts the explanations show: one for every algorithm, the same in a family where a family shares them, and sizes
// that agree with the values the algorithms give.

import { describe, expect, it } from "vitest";
import { ALGORITHMS, FACTS, FAMILY_NAMES, factsOf, membersOf, type FamilyId } from "$domain";

describe("facts", () => {
    it("has every algorithm, and no other", () => {
        expect(Object.keys(FACTS).sort()).toEqual(ALGORITHMS.map((each) => each.id).sort());
    });

    it("puts every algorithm in a named family, the families in the order their first algorithm is shown", () => {
        const order = [...new Set(ALGORITHMS.map((each) => factsOf(each.id).family))];
        expect(order).toEqual(Object.keys(FAMILY_NAMES));
        for (const family of order) expect(membersOf(family).length).toBeGreaterThan(0);
        expect(membersOf("sha2")).toEqual(["sha224", "sha256", "sha384", "sha512", "sha512-224", "sha512-256"]);
        expect(membersOf("crc")).toEqual([
            "crc16-arc",
            "crc16-ccitt-false",
            "crc16-modbus",
            "crc16-xmodem",
            "crc32",
            "crc32c",
            "crc64-xz",
        ]);
    });

    it("builds each family one way", () => {
        for (const family of Object.keys(FAMILY_NAMES) as FamilyId[]) {
            const structures = new Set(membersOf(family).map((id) => factsOf(id).structure));
            expect(structures.size, family).toBe(1);
        }
    });

    it("gives the sponges a 1600-bit state, the capacity twice the security, the rate the block", () => {
        const security: Partial<Record<string, number>> = { shake128: 128, shake256: 256 };
        for (const each of ALGORITHMS) {
            const facts = factsOf(each.id);
            if (facts.structure !== "sponge") {
                expect(facts.capacity, each.id).toBeNull();
                continue;
            }
            expect(facts.words * facts.word).toBe(1600);
            expect(facts.block! + facts.capacity!).toBe(1600);
            expect(facts.capacity, each.id).toBe(2 * (security[each.id] ?? each.bits));
        }
    });

    it("gives a CRC a model as wide as its value, and nothing else one", () => {
        for (const each of ALGORITHMS) {
            const facts = factsOf(each.id);
            if (facts.structure !== "crc") {
                expect(facts.crc, each.id).toBeNull();
                continue;
            }
            expect(facts.word).toBe(each.bits);
            for (const value of [facts.crc!.poly, facts.crc!.init, facts.crc!.xorout])
                expect(value, each.id).toMatch(new RegExp(`^[0-9A-F]{${each.bits / 4}}$`));
        }
    });

    it("carries a state at least as long as the value, and blocks in whole bytes", () => {
        for (const each of ALGORITHMS) {
            const facts = factsOf(each.id);
            // xxHash's 128-bit value comes from a state of 512 bits; SHA-224 and the truncated SHA-512s keep more than they give.
            expect(facts.words * facts.word, each.id).toBeGreaterThanOrEqual(each.bits);
            if (facts.block !== null) expect(facts.block % 8, each.id).toBe(0);
            if (facts.steps !== null) expect(facts.rounds, each.id).not.toBeNull();
        }
    });

    it("names a year only between the first hash and now", () => {
        for (const each of ALGORITHMS) {
            const year = factsOf(each.id).year;
            if (year !== null) expect(year).toBeGreaterThanOrEqual(1961);
            if (year !== null) expect(year).toBeLessThanOrEqual(2026);
        }
    });
});
