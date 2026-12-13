// SHA-512/224 and /256 borrow the hashing library's SHA-512 by writing their initial values where it keeps its words.
// A library whose saved state is laid out otherwise must not be written into: the SHA-512 written here takes over, and
// the values stay right.

import { createHash } from "node:crypto";
import { expect, it, vi } from "vitest";
import { createDigester } from "$data";
import { borrowSha512, SHA512_256_IV } from "../../src/data/algorithms/sha512";

vi.mock("hash-wasm", async (original) => {
    const library = await original<typeof import("hash-wasm")>();
    return {
        ...library,
        // A SHA-512 like the library's that saves its state in another order: SHA-512's initial value is not where
        // the borrowing looks.
        createSHA512: async () => {
            const hasher = await library.createSHA512();
            const save = hasher.save.bind(hasher);
            hasher.save = () => save().reverse();
            return hasher;
        },
    };
});

it("does not borrow from a library that keeps its words elsewhere", async () => {
    expect(await borrowSha512(SHA512_256_IV, 32)).toBeNull();
});

it("gives the right value without it", async () => {
    const digester = await createDigester("sha512-256");
    digester.update(new TextEncoder().encode("abc"));
    expect(Buffer.from(digester.digest()).toString("hex")).toBe(createHash("sha512-256").update("abc").digest("hex"));
});
