// What the explanations say of each algorithm that is the same in every language: its family, how it is built, the size
// of its blocks and state, its rounds, when it was published and which standard holds it. The words around these are the
// interface's; the numbers are here, once, and tested against the algorithms as computed.

import { ALGORITHMS, type AlgorithmId } from "./algorithms";

/** Algorithms explained together: they are calculated the same way, with other sizes or constants. */
export type FamilyId =
    | "md2"
    | "md4"
    | "md5"
    | "sha1"
    | "sha2"
    | "sha3"
    | "keccak"
    | "blake2"
    | "blake3"
    | "ripemd"
    | "whirlpool"
    | "sm3"
    | "crc"
    | "adler32"
    | "xxhash";

/**
 * How an algorithm is built:
 * - iterated — blocks one after another into a compression function, with a checksum block at the end (MD2);
 * - merkle-damgard — the same, the input's length written in the last block;
 * - haifa — the same, with a count of the bytes so far and a mark on the last block (BLAKE2);
 * - sponge — blocks taken into part of a large state, a permutation between, the value squeezed out of it;
 * - tree — pieces hashed apart and their values joined in pairs up to one (BLAKE3);
 * - crc — the input divided by a polynomial, the remainder the value;
 * - sums — two running sums (Adler-32);
 * - lanes — the input dealt round several accumulators, then joined and mixed (xxHash).
 */
export type Structure = "iterated" | "merkle-damgard" | "haifa" | "sponge" | "tree" | "crc" | "sums" | "lanes";

/** A CRC's model, as the CRC RevEng catalogue writes it: hex digits, as many as the width takes. */
export interface CrcModel {
    readonly poly: string;
    readonly init: string;
    /** Bits taken least significant first, in and out. */
    readonly reflected: boolean;
    readonly xorout: string;
}

export interface Facts {
    readonly family: FamilyId;
    readonly structure: Structure;
    /** Bits taken at a time — a sponge's rate, xxHash's stripe; null for what takes a byte at a time. */
    readonly block: number | null;
    /** Rounds; with `steps`, rounds of that many steps each. Null where there are none to count. */
    readonly rounds: number | null;
    readonly steps: number | null;
    /** The state carried from block to block: `words` words of `word` bits. */
    readonly words: number;
    readonly word: number;
    /** A sponge's rate and capacity, in bits: the rate is the block, the capacity the part no input touches. */
    readonly capacity: number | null;
    readonly crc: CrcModel | null;
    /**
     * The year the version computed here was published in its final form — the standard, not its draft; Keccak's third
     * version, Whirlpool's third, XXH3 once its values were frozen. Null where no one year can be named.
     */
    readonly year: number | null;
    /** The document that specifies it now — a standard, or an RFC that may be informational; null where none does. */
    readonly standard: string | null;
}

const base = {
    rounds: null,
    steps: null,
    capacity: null,
    crc: null,
    year: null,
    standard: null,
} as const;

const sha3 = (family: "sha3" | "keccak", rate: number, year: number, standard: string | null): Facts => ({
    ...base,
    family,
    structure: "sponge",
    block: rate,
    rounds: 24,
    words: 25,
    word: 64,
    capacity: 1600 - rate,
    year,
    standard,
});

const crc = (width: number, model: CrcModel, year: number | null, standard: string | null): Facts => ({
    ...base,
    family: "crc",
    structure: "crc",
    block: null,
    words: 1,
    word: width,
    crc: model,
    year,
    standard,
});

const md = (
    family: FamilyId,
    block: number,
    rounds: number,
    steps: number | null,
    words: number,
    word: number,
    year: number,
    standard: string | null,
): Facts => ({ ...base, family, structure: "merkle-damgard", block, rounds, steps, words, word, year, standard });

/** Every algorithm's facts. */
export const FACTS: Readonly<Record<AlgorithmId, Facts>> = {
    md2: {
        ...base,
        family: "md2",
        structure: "iterated",
        block: 128,
        rounds: 18,
        words: 16,
        word: 8,
        year: 1989,
        standard: "RFC 1319",
    },
    md4: md("md4", 512, 3, 16, 4, 32, 1990, "RFC 1320"),
    md5: md("md5", 512, 4, 16, 4, 32, 1992, "RFC 1321"),
    sha1: md("sha1", 512, 4, 20, 5, 32, 1995, "FIPS 180-4"),
    sha224: md("sha2", 512, 64, null, 8, 32, 2004, "FIPS 180-4"),
    sha256: md("sha2", 512, 64, null, 8, 32, 2002, "FIPS 180-4"),
    sha384: md("sha2", 1024, 80, null, 8, 64, 2002, "FIPS 180-4"),
    sha512: md("sha2", 1024, 80, null, 8, 64, 2002, "FIPS 180-4"),
    "sha512-224": md("sha2", 1024, 80, null, 8, 64, 2012, "FIPS 180-4"),
    "sha512-256": md("sha2", 1024, 80, null, 8, 64, 2012, "FIPS 180-4"),
    "sha3-224": sha3("sha3", 1152, 2015, "FIPS 202"),
    "sha3-256": sha3("sha3", 1088, 2015, "FIPS 202"),
    "sha3-384": sha3("sha3", 832, 2015, "FIPS 202"),
    "sha3-512": sha3("sha3", 576, 2015, "FIPS 202"),
    shake128: sha3("sha3", 1344, 2015, "FIPS 202"),
    shake256: sha3("sha3", 1088, 2015, "FIPS 202"),
    keccak224: sha3("keccak", 1152, 2011, null),
    keccak256: sha3("keccak", 1088, 2011, null),
    keccak384: sha3("keccak", 832, 2011, null),
    keccak512: sha3("keccak", 576, 2011, null),
    blake2b512: {
        ...base,
        family: "blake2",
        structure: "haifa",
        block: 1024,
        rounds: 12,
        words: 8,
        word: 64,
        year: 2012,
        standard: "RFC 7693",
    },
    blake2s256: {
        ...base,
        family: "blake2",
        structure: "haifa",
        block: 512,
        rounds: 10,
        words: 8,
        word: 32,
        year: 2012,
        standard: "RFC 7693",
    },
    blake3: { ...base, family: "blake3", structure: "tree", block: 512, rounds: 7, words: 8, word: 32, year: 2020 },
    ripemd160: md("ripemd", 512, 5, 16, 5, 32, 1996, "ISO/IEC 10118-3"),
    ripemd256: md("ripemd", 512, 4, 16, 8, 32, 1996, null),
    ripemd320: md("ripemd", 512, 5, 16, 10, 32, 1996, null),
    whirlpool: md("whirlpool", 512, 10, null, 8, 64, 2003, "ISO/IEC 10118-3"),
    sm3: md("sm3", 512, 64, null, 8, 32, 2010, "GB/T 32905-2016"),
    "crc16-arc": crc(16, { poly: "8005", init: "0000", reflected: true, xorout: "0000" }, null, null),
    "crc16-ccitt-false": crc(16, { poly: "1021", init: "FFFF", reflected: false, xorout: "0000" }, null, null),
    "crc16-modbus": crc(16, { poly: "8005", init: "FFFF", reflected: true, xorout: "0000" }, null, null),
    "crc16-xmodem": crc(16, { poly: "1021", init: "0000", reflected: false, xorout: "0000" }, null, "ITU-T V.41"),
    crc32: crc(32, { poly: "04C11DB7", init: "FFFFFFFF", reflected: true, xorout: "FFFFFFFF" }, null, "ISO/IEC 13239"),
    crc32c: crc(32, { poly: "1EDC6F41", init: "FFFFFFFF", reflected: true, xorout: "FFFFFFFF" }, 1993, "RFC 7143"),
    "crc64-xz": crc(
        64,
        { poly: "42F0E1EBA9EA3693", init: "FFFFFFFFFFFFFFFF", reflected: true, xorout: "FFFFFFFFFFFFFFFF" },
        null,
        // The polynomial of ECMA-182, reflected — but not ECMA-182's model, which is not reflected: the .xz format alone
        // defines this one.
        null,
    ),
    adler32: {
        ...base,
        family: "adler32",
        structure: "sums",
        block: null,
        words: 2,
        word: 16,
        year: 1995,
        standard: "RFC 1950",
    },
    xxh32: { ...base, family: "xxhash", structure: "lanes", block: 128, words: 4, word: 32, year: 2012 },
    xxh64: { ...base, family: "xxhash", structure: "lanes", block: 256, words: 4, word: 64, year: 2014 },
    "xxh3-64": { ...base, family: "xxhash", structure: "lanes", block: 512, words: 8, word: 64, year: 2020 },
    "xxh3-128": { ...base, family: "xxhash", structure: "lanes", block: 512, words: 8, word: 64, year: 2020 },
};

/** Each family's name — the same in every language — in the order the families first come among the algorithms. */
export const FAMILY_NAMES: Readonly<Record<FamilyId, string>> = {
    md2: "MD2",
    md4: "MD4",
    md5: "MD5",
    sha1: "SHA-1",
    sha2: "SHA-2",
    sha3: "SHA-3",
    keccak: "Keccak",
    blake2: "BLAKE2",
    blake3: "BLAKE3",
    ripemd: "RIPEMD",
    whirlpool: "Whirlpool",
    sm3: "SM3",
    crc: "CRC",
    adler32: "Adler-32",
    xxhash: "xxHash",
};

/** The facts of `id`. */
export function factsOf(id: AlgorithmId): Facts {
    return FACTS[id];
}

/** The algorithms of `family`, in the order shown. */
export function membersOf(family: FamilyId): readonly AlgorithmId[] {
    return ALGORITHMS.filter((each) => FACTS[each.id].family === family).map((each) => each.id);
}
