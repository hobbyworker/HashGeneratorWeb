// The test values the algorithms' own documents publish, copied as printed: RFC 1319 (MD2) and RFC 1320 (MD4) A.5;
// the RIPEMD home page (homes.esat.kuleuven.be/~bosselae/ripemd160.html) for RIPEMD-128, -160, -256 and -320; the CRC
// RevEng catalogue's check values; and the parts of FIPS 180-4 and 202 the hand-written algorithms are made from.

import { describe, expect, it } from "vitest";
import type { AlgorithmId } from "$domain";
import { createDigester } from "$data";
import { Ripemd, type RipemdBits } from "../../src/data/algorithms/ripemd";
import { createHash } from "node:crypto";
import {
    borrowSha512,
    Sha512,
    SHA512_224_IV,
    SHA512_256_IV,
    SHA512_IV,
    SHA512_K,
} from "../../src/data/algorithms/sha512";

const text = (value: string) => new TextEncoder().encode(value);
const hex = (bytes: Uint8Array) => Buffer.from(bytes).toString("hex");
const MILLION_A = new Uint8Array(1_000_000).fill(0x61);

/** The seven or nine messages these documents use, in their order. */
const MESSAGES: readonly Uint8Array[] = [
    text(""),
    text("a"),
    text("abc"),
    text("message digest"),
    text("abcdefghijklmnopqrstuvwxyz"),
    text("abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq"),
    text("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"),
    text("1234567890".repeat(8)),
    MILLION_A,
];
/** RFC 1319 and 1320 leave out the 56-letter message and the million a's. */
const RFC_MESSAGES = [0, 1, 2, 3, 4, 6, 7].map((at) => MESSAGES[at]!);

async function hashOf(id: AlgorithmId, bytes: Uint8Array): Promise<string> {
    const digester = await createDigester(id);
    digester.update(bytes);
    return hex(digester.digest());
}

describe("RFC test suites", () => {
    it("MD2 gives RFC 1319's values", async () => {
        const values = [
            "8350e5a3e24c153df2275c9f80692773",
            "32ec01ec4a6dac72c0ab96fb34c0b5d1",
            "da853b0d3f88d99b30283a69e6ded6bb",
            "ab4f496bfb2a530b219ff33031fe06b0",
            "4e8ddff3650292ab5a4108c3aa47940b",
            "da33def2a42df13975352846c30338cd",
            "d5976f79d83d3a0dc9806c3c66f3efd8",
        ];
        for (const [at, message] of RFC_MESSAGES.entries()) expect(await hashOf("md2", message)).toBe(values[at]);
    });

    it("MD4 gives RFC 1320's values", async () => {
        const values = [
            "31d6cfe0d16ae931b73c59d7e0c089c0",
            "bde52cb31de33e46245e05fbdbd6fb24",
            "a448017aaf21d8525fc10ae87aa6729d",
            "d9130a8164549fe818874806e1c7014b",
            "d79e1c308aa5bbcdeea8ed63df412da9",
            "043f8582f241db351ce627e153e7f0e4",
            "e33b4ddc9c38f2199c3e7b164fcc0536",
        ];
        for (const [at, message] of RFC_MESSAGES.entries()) expect(await hashOf("md4", message)).toBe(values[at]);
    });
});

describe("RIPEMD's published values", () => {
    const values: Record<RipemdBits, string[]> = {
        128: [
            "cdf26213a150dc3ecb610f18f6b38b46",
            "86be7afa339d0fc7cfc785e72f578d33",
            "c14a12199c66e4ba84636b0f69144c77",
            "9e327b3d6e523062afc1132d7df9d1b8",
            "fd2aa607f71dc8f510714922b371834e",
            "a1aa0689d0fafa2ddc22e88b49133a06",
            "d1e959eb179c911faea4624c60c5c702",
            "3f45ef194732c2dbb2c4a2c769795fa3",
            "4a7f5723f954eba1216c9d8f6320431f",
        ],
        160: [
            "9c1185a5c5e9fc54612808977ee8f548b2258d31",
            "0bdc9d2d256b3ee9daae347be6f4dc835a467ffe",
            "8eb208f7e05d987a9b044a8e98c6b087f15a0bfc",
            "5d0689ef49d2fae572b881b123a85ffa21595f36",
            "f71c27109c692c1b56bbdceb5b9d2865b3708dbc",
            "12a053384a9c0c88e405a06c27dcf49ada62eb2b",
            "b0e20b6e3116640286ed3a87a5713079b21f5189",
            "9b752e45573d4b39f4dbd3323cab82bf63326bfb",
            "52783243c1697bdbe16d37f97f68f08325dc1528",
        ],
        256: [
            "02ba4c4e5f8ecd1877fc52d64d30e37a2d9774fb1e5d026380ae0168e3c5522d",
            "f9333e45d857f5d90a91bab70a1eba0cfb1be4b0783c9acfcd883a9134692925",
            "afbd6e228b9d8cbbcef5ca2d03e6dba10ac0bc7dcbe4680e1e42d2e975459b65",
            "87e971759a1ce47a514d5c914c392c9018c7c46bc14465554afcdf54a5070c0e",
            "649d3034751ea216776bf9a18acc81bc7896118a5197968782dd1fd97d8d5133",
            "3843045583aac6c8c8d9128573e7a9809afb2a0f34ccc36ea9e72f16f6368e3f",
            "5740a408ac16b720b84424ae931cbb1fe363d1d0bf4017f1a89f7ea6de77a0b8",
            "06fdcc7a409548aaf91368c06a6275b553e3f099bf0ea4edfd6778df89a890dd",
            "ac953744e10e31514c150d4d8d7b677342e33399788296e43ae4850ce4f97978",
        ],
        320: [
            "22d65d5661536cdc75c1fdf5c6de7b41b9f27325ebc61e8557177d705a0ec880151c3a32a00899b8",
            "ce78850638f92658a5a585097579926dda667a5716562cfcf6fbe77f63542f99b04705d6970dff5d",
            "de4c01b3054f8930a79d09ae738e92301e5a17085beffdc1b8d116713e74f82fa942d64cdbc4682d",
            "3a8e28502ed45d422f68844f9dd316e7b98533fa3f2a91d29f84d425c88d6b4eff727df66a7c0197",
            "cabdb1810b92470a2093aa6bce05952c28348cf43ff60841975166bb40ed234004b8824463e6b009",
            "d034a7950cf722021ba4b84df769a5de2060e259df4c9bb4a4268c0e935bbc7470a969c9d072a1ac",
            "ed544940c86d67f250d232c30b7b3e5770e0c60c8cb9a4cafe3b11388af9920e1b99230b843c86a4",
            "557888af5f6d8ed62ab66945c6d2a0a47ecd5341e915eb8fea1d0524955f825dc717e4a008ab2d42",
            "bdee37f4371e20646b8b0d862dda16292ae36f40965e8c8509e63d1dbddecc503e2b63eb9245bb66",
        ],
    };

    it.each([128, 160, 256, 320] as const)("RIPEMD-%i", (bits) => {
        for (const [at, message] of MESSAGES.entries()) {
            const digester = new Ripemd(bits);
            digester.update(message);
            expect([at, hex(digester.digest())]).toEqual([at, values[bits][at]]);
        }
    });

    it("RIPEMD-256 and -320 give the same in pieces", async () => {
        for (const id of ["ripemd256", "ripemd320"] as const) {
            const once = await hashOf(id, MILLION_A);
            const digester = await createDigester(id);
            for (let at = 0; at < MILLION_A.length; at += 777) digester.update(MILLION_A.subarray(at, at + 777));
            expect(hex(digester.digest())).toBe(once);
        }
    });
});

describe("the CRC catalogue's check values", () => {
    it.each([
        ["crc16-arc", "bb3d"],
        ["crc16-ccitt-false", "29b1"],
        ["crc16-modbus", "4b37"],
        ["crc16-xmodem", "31c3"],
        ["crc32", "cbf43926"],
        ["crc32c", "e3069283"],
        ["crc64-xz", "995dc9bbdf1939fa"],
    ] as const)("%s of 123456789 is %s", async (id, value) => {
        expect(await hashOf(id, text("123456789"))).toBe(value);
    });
});

describe("what SHA-512/224 and /256 are made from (FIPS 180-4)", () => {
    /** floor(cbrt or sqrt of `prime` × 2^64), its fractional 64 bits as two halves. */
    function root(prime: bigint, power: 2n | 3n): [number, number] {
        const scaled = prime << (64n * power);
        let low = 0n;
        let high = 1n << 70n;
        while (low < high) {
            const mid = (low + high + 1n) / 2n;
            if (mid ** power <= scaled) low = mid;
            else high = mid - 1n;
        }
        const fraction = low & ((1n << 64n) - 1n);
        return [Number(fraction >> 32n), Number(fraction & 0xffffffffn)];
    }
    const primes = (count: number) => {
        const found: bigint[] = [];
        for (let n = 2n; found.length < count; n++) if (found.every((p) => n % p !== 0n)) found.push(n);
        return found;
    };

    it("SHA-512's initial value is the square roots of the first 8 primes", () => {
        expect([...SHA512_IV]).toEqual(primes(8).flatMap((p) => root(p, 2n)));
    });

    const written = (words: Uint32Array) => [...words].map((word) => word.toString(16).padStart(8, "0")).join("");

    it("the /t initial values are SHA-512 of their names, from SHA-512's initial value ⊕ a5a5…", () => {
        const start = SHA512_IV.map((word) => word ^ 0xa5a5a5a5);
        for (const [name, iv] of [
            ["SHA-512/224", SHA512_224_IV],
            ["SHA-512/256", SHA512_256_IV],
        ] as const) {
            const digester = new Sha512(start);
            digester.update(text(name));
            expect(hex(digester.digest())).toBe(written(iv));
        }
    });

    it("SHA-512's round constants are the cube roots of the first 80 primes", () => {
        expect([...SHA512_K]).toEqual(primes(80).flatMap((p) => root(p, 3n)));
    });

    it("runs SHA-512/224 and /256 on the hashing library's SHA-512, not on the one written here", async () => {
        expect(await borrowSha512(SHA512_224_IV, 28)).not.toBeNull();
        expect(await borrowSha512(SHA512_256_IV, 32)).not.toBeNull();
    });

    it("the SHA-512 written here, left for another version of the library, gives OpenSSL's SHA-512/t", () => {
        const pattern = (length: number) => Uint8Array.from({ length }, (_, at) => (at * 31 + 7) & 0xff);
        for (const [name, iv, bytes] of [
            ["sha512-224", SHA512_224_IV, 28],
            ["sha512-256", SHA512_256_IV, 32],
        ] as const) {
            for (const length of [0, 1, 111, 112, 127, 128, 129, 1000, 65537]) {
                const digester = new Sha512(iv, bytes);
                digester.update(pattern(length));
                expect([length, hex(digester.digest())]).toEqual([
                    length,
                    createHash(name).update(pattern(length)).digest("hex"),
                ]);
            }
        }
    });
});
