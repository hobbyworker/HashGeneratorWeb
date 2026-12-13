import { createMD5 } from "hash-wasm";
import { describe, expect, it } from "vitest";

// The hashing library runs where the tests do, with no browser: its WebAssembly is compiled from the module itself.
describe("hash-wasm", () => {
    it("hashes in Node", async () => {
        const md5 = await createMD5();
        expect(md5.init().update(new TextEncoder().encode("abc")).digest()).toBe("900150983cd24fb0d6963f7d28e17f72");
    });
});
