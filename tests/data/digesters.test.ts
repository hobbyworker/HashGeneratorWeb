// Every algorithm against a second implementation: Node's OpenSSL where it has the algorithm, else values made by
// independent ones (reference.json — Python's zlib, pycryptodome, the official BLAKE3 and xxHash bindings, crcmod, and
// OpenSSL's legacy provider for Whirlpool). Inputs run across every block boundary; the same input given in pieces must
// give the same value as given at once. A wrong value is the worst bug this tool can have.

import { createHash, createHmac as nodeHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { ALGORITHMS, type AlgorithmId } from "$domain";
import { createDigester, createHmac } from "$data";
import reference from "./reference.json";

const pattern = (length: number) => Uint8Array.from({ length }, (_, at) => (at * 31 + 7) & 0xff);
const hex = (bytes: Uint8Array) => Buffer.from(bytes).toString("hex");
const LENGTHS: readonly number[] = reference.lengths;

/** OpenSSL's name for an algorithm it has, and the length it is read out to. */
const OPENSSL: Partial<Record<AlgorithmId, [string, number?]>> = {
    md5: ["md5"],
    sha1: ["sha1"],
    sha224: ["sha224"],
    sha256: ["sha256"],
    sha384: ["sha384"],
    sha512: ["sha512"],
    "sha512-224": ["sha512-224"],
    "sha512-256": ["sha512-256"],
    "sha3-224": ["sha3-224"],
    "sha3-256": ["sha3-256"],
    "sha3-384": ["sha3-384"],
    "sha3-512": ["sha3-512"],
    shake128: ["shake128", 32],
    shake256: ["shake256", 64],
    keccak224: ["keccak-224"],
    keccak256: ["keccak-256"],
    keccak384: ["keccak-384"],
    keccak512: ["keccak-512"],
    blake2b512: ["blake2b512"],
    blake2s256: ["blake2s256"],
    ripemd160: ["ripemd160"],
    sm3: ["sm3"],
};
const FIXED = reference.plain as Partial<Record<AlgorithmId, string[]>>;

async function hashOf(id: AlgorithmId, bytes: Uint8Array, pieces: readonly number[] = []): Promise<string> {
    const digester = await createDigester(id);
    let at = 0;
    for (const size of pieces) {
        digester.update(bytes.subarray(at, Math.min(at + size, bytes.length)));
        at = Math.min(at + size, bytes.length);
    }
    digester.update(bytes.subarray(at));
    return hex(digester.digest());
}

function expected(id: AlgorithmId, length: number): string {
    const openssl = OPENSSL[id];
    if (openssl) {
        const [name, outputLength] = openssl;
        return createHash(name, outputLength ? { outputLength } : {})
            .update(pattern(length))
            .digest("hex");
    }
    const value = FIXED[id]?.[LENGTHS.indexOf(length)];
    if (!value) throw new Error(`no second implementation for ${id}`);
    return value;
}

describe.each(ALGORITHMS.filter((each) => each.id !== "ripemd256" && each.id !== "ripemd320"))(
    "$name",
    ({ id, bits }) => {
        it("agrees with a second implementation at every block boundary", async () => {
            for (const length of LENGTHS)
                expect([length, await hashOf(id, pattern(length))]).toEqual([length, expected(id, length)]);
        });

        it("gives the value of its length", async () => {
            expect((await hashOf(id, pattern(3))).length).toBe(bits / 4);
        });

        it("gives the same value given in pieces of any size", async () => {
            const bytes = pattern(1000);
            const once = await hashOf(id, bytes);
            for (const pieces of [[1, 1, 1], [7, 64, 1, 200], [63, 65], [128, 128, 128], [999], Array(1000).fill(1)]) {
                expect(await hashOf(id, bytes, pieces)).toBe(once);
            }
        });
    },
);

// Keccak's rates (72 to 168 bytes) and twice the widest: where SHA-3, Keccak and SHAKE take in a block.
describe("around each rate of Keccak", () => {
    const lengths = [71, 72, 73, 103, 104, 105, 143, 144, 145, 167, 168, 169, 335, 336, 337];
    it.each(ALGORITHMS.filter((each) => OPENSSL[each.id]))("$name agrees with OpenSSL", async ({ id }) => {
        for (const length of lengths)
            expect([length, await hashOf(id, pattern(length))]).toEqual([length, expected(id, length)]);
    });
});

describe("HMAC", () => {
    const keyed = ALGORITHMS.filter((each) => each.hmac);
    const key = new TextEncoder().encode("key");
    const longKey = Uint8Array.from({ length: 200 }, (_, at) => at);

    async function hmacOf(id: AlgorithmId, secret: Uint8Array, bytes: Uint8Array): Promise<string> {
        const digester = await createHmac(id, secret);
        digester.update(bytes.subarray(0, 5));
        digester.update(bytes.subarray(5));
        return hex(digester.digest());
    }

    it.each(keyed.filter((each) => OPENSSL[each.id]))(
        "$name agrees with OpenSSL, a key short or longer than a block",
        async ({ id }) => {
            const [name] = OPENSSL[id]!;
            for (const secret of [key, longKey, new Uint8Array(0)]) {
                for (const length of [0, 3, 1000]) {
                    const value = nodeHmac(name, secret).update(pattern(length)).digest("hex");
                    expect(await hmacOf(id, secret, pattern(length))).toBe(value);
                }
            }
        },
    );

    const fixedHmac = reference.hmac as Partial<Record<AlgorithmId, { key: string[]; "long key": string[] }>>;
    it.each(keyed.filter((each) => fixedHmac[each.id]))("$name agrees with a second implementation", async ({ id }) => {
        const values = fixedHmac[id]!;
        for (const [index, length] of [0, 3, 1000].entries()) {
            expect(await hmacOf(id, key, pattern(length))).toBe(values.key[index]);
            expect(await hmacOf(id, longKey, pattern(length))).toBe(values["long key"][index]);
        }
    });

    it("has a second implementation for every algorithm that takes a key but RIPEMD-256 and -320", () => {
        const covered = keyed.filter((each) => OPENSSL[each.id] || fixedHmac[each.id]).map((each) => each.id);
        expect(keyed.map((each) => each.id).filter((id) => !covered.includes(id))).toEqual(["ripemd256", "ripemd320"]);
    });

    // RFC 4231 test case 2, which every HMAC-SHA-256 must give.
    it("gives RFC 4231's HMAC-SHA-256", async () => {
        const message = new TextEncoder().encode("what do ya want for nothing?");
        expect(await hmacOf("sha256", new TextEncoder().encode("Jefe"), message)).toBe(
            "5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843",
        );
    });
});
