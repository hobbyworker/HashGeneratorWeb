import { describe, expect, it } from "vitest";
import { ALGORITHMS, type AlgorithmKind } from "$domain";
import { KINDS } from "$presentation";

describe("KINDS", () => {
    it("lists each kind once, in the order the algorithms come in", () => {
        expect(KINDS).toEqual(["cryptographic", "checksum", "fast"] satisfies AlgorithmKind[]);
        expect(new Set(KINDS).size).toBe(KINDS.length);
    });

    it("leaves no algorithm without a group", () => {
        for (const each of ALGORITHMS) expect(KINDS, each.id).toContain(each.kind);
    });

    it("keeps each group's algorithms together in the list they are chosen from", () => {
        const order = ALGORITHMS.map((each) => KINDS.indexOf(each.kind));
        expect(order).toEqual([...order].sort((a, b) => a - b));
    });
});
