// The algorithms the generator knows: their names as their standards write them, how long a value they give, and what a
// value of theirs may be labelled with when someone pastes it. The order here is the order they are shown in.
//
// An id is kept on the device (the algorithms someone turned on), so an id once out is never changed.

export type AlgorithmId =
    | "md2"
    | "md4"
    | "md5"
    | "sha1"
    | "sha224"
    | "sha256"
    | "sha384"
    | "sha512"
    | "sha512-224"
    | "sha512-256"
    | "sha3-224"
    | "sha3-256"
    | "sha3-384"
    | "sha3-512"
    | "shake128"
    | "shake256"
    | "keccak224"
    | "keccak256"
    | "keccak384"
    | "keccak512"
    | "blake2b512"
    | "blake2s256"
    | "blake3"
    | "ripemd160"
    | "ripemd256"
    | "ripemd320"
    | "whirlpool"
    | "sm3"
    | "crc16-arc"
    | "crc16-ccitt-false"
    | "crc16-modbus"
    | "crc16-xmodem"
    | "crc32"
    | "crc32c"
    | "crc64-xz"
    | "adler32"
    | "xxh32"
    | "xxh64"
    | "xxh3-64"
    | "xxh3-128";

/**
 * What an algorithm is for: a cryptographic hash (a value no one can forge), a checksum (catches accidents, not
 * forgery) or a fast hash (for tables and deduplication — not cryptographic either).
 */
export type AlgorithmKind = "cryptographic" | "checksum" | "fast";

export interface Algorithm {
    readonly id: AlgorithmId;
    /** Its name as its standard writes it — the same in every language. */
    readonly name: string;
    readonly kind: AlgorithmKind;
    /** How long a value it gives. */
    readonly bits: number;
    /** Whether it takes a key as HMAC: the cryptographic hashes but SHAKE, whose output has no fixed length to key. */
    readonly hmac: boolean;
    /** Whether collisions have been found for it (or are within reach) — fine to check a download, not to sign. */
    readonly broken: boolean;
    /** What a pasted value may be labelled with, in the form `labelKey` gives: `sha256` for SHA256, sha-256, SHA2-256. */
    readonly labels: readonly string[];
}

const crypto = (
    id: AlgorithmId,
    name: string,
    bits: number,
    labels: readonly string[],
    broken = false,
    hmac = true,
): Algorithm => ({ id, name, kind: "cryptographic", bits, hmac, broken, labels });
const plain = (id: AlgorithmId, name: string, kind: AlgorithmKind, bits: number, labels: readonly string[]) => ({
    id,
    name,
    kind,
    bits,
    hmac: false,
    broken: false,
    labels,
});

/** Every algorithm, in the order shown. */
export const ALGORITHMS: readonly Algorithm[] = [
    crypto("md2", "MD2", 128, ["md2"], true),
    crypto("md4", "MD4", 128, ["md4"], true),
    crypto("md5", "MD5", 128, ["md5"], true),
    crypto("sha1", "SHA-1", 160, ["sha1"], true),
    crypto("sha224", "SHA-224", 224, ["sha224", "sha2224"]),
    crypto("sha256", "SHA-256", 256, ["sha256", "sha2256"]),
    crypto("sha384", "SHA-384", 384, ["sha384", "sha2384"]),
    crypto("sha512", "SHA-512", 512, ["sha512", "sha2512"]),
    crypto("sha512-224", "SHA-512/224", 224, ["sha512224", "sha2512224"]),
    crypto("sha512-256", "SHA-512/256", 256, ["sha512256", "sha2512256"]),
    crypto("sha3-224", "SHA3-224", 224, ["sha3224"]),
    crypto("sha3-256", "SHA3-256", 256, ["sha3256"]),
    crypto("sha3-384", "SHA3-384", 384, ["sha3384"]),
    crypto("sha3-512", "SHA3-512", 512, ["sha3512"]),
    crypto("shake128", "SHAKE128", 256, ["shake128"], false, false),
    crypto("shake256", "SHAKE256", 512, ["shake256"], false, false),
    crypto("keccak224", "Keccak-224", 224, ["keccak224"]),
    crypto("keccak256", "Keccak-256", 256, ["keccak256"]),
    crypto("keccak384", "Keccak-384", 384, ["keccak384"]),
    crypto("keccak512", "Keccak-512", 512, ["keccak512"]),
    crypto("blake2b512", "BLAKE2b-512", 512, ["blake2b512", "blake2b"]),
    crypto("blake2s256", "BLAKE2s-256", 256, ["blake2s256", "blake2s"]),
    crypto("blake3", "BLAKE3", 256, ["blake3"]),
    crypto("ripemd160", "RIPEMD-160", 160, ["ripemd160", "rmd160"]),
    crypto("ripemd256", "RIPEMD-256", 256, ["ripemd256", "rmd256"]),
    crypto("ripemd320", "RIPEMD-320", 320, ["ripemd320", "rmd320"]),
    crypto("whirlpool", "Whirlpool", 512, ["whirlpool"]),
    crypto("sm3", "SM3", 256, ["sm3"]),
    plain("crc16-arc", "CRC-16/ARC", "checksum", 16, ["crc16arc", "crc16", "crc16ibm"]),
    plain("crc16-ccitt-false", "CRC-16/CCITT-FALSE", "checksum", 16, ["crc16ccittfalse", "crc16ibm3740", "crc16"]),
    plain("crc16-modbus", "CRC-16/MODBUS", "checksum", 16, ["crc16modbus", "crc16"]),
    plain("crc16-xmodem", "CRC-16/XMODEM", "checksum", 16, ["crc16xmodem", "crc16"]),
    plain("crc32", "CRC-32", "checksum", 32, ["crc32"]),
    plain("crc32c", "CRC-32C", "checksum", 32, ["crc32c"]),
    plain("crc64-xz", "CRC-64/XZ", "checksum", 64, ["crc64xz", "crc64", "crc64ecma"]),
    plain("adler32", "Adler-32", "checksum", 32, ["adler32", "adler"]),
    plain("xxh32", "xxHash32", "fast", 32, ["xxh32", "xxhash32"]),
    plain("xxh64", "xxHash64", "fast", 64, ["xxh64", "xxhash64", "xxhash"]),
    plain("xxh3-64", "XXH3-64", "fast", 64, ["xxh364", "xxh3", "xxhash3"]),
    plain("xxh3-128", "XXH3-128", "fast", 128, ["xxh3128", "xxh128", "xxhash128"]),
];

/** The algorithms turned on until someone chooses: the four most download pages print. */
export const DEFAULT_ALGORITHMS: readonly AlgorithmId[] = ["md5", "sha1", "sha256", "sha512"];

/** The algorithm with `id`. */
export function algorithm(id: AlgorithmId): Algorithm {
    const found = ALGORITHMS.find((each) => each.id === id);
    if (!found) throw new Error(`no algorithm ${id}`);
    return found;
}

/** Whether `text` is the id of an algorithm — for ids read back from outside (storage). */
export function isAlgorithmId(text: string): text is AlgorithmId {
    return ALGORITHMS.some((each) => each.id === text);
}

/** `ids` in the order the algorithms are shown, each once, unknown ones left out. */
export function inOrder(ids: Iterable<string>): AlgorithmId[] {
    const wanted = new Set(ids);
    return ALGORITHMS.filter((each) => wanted.has(each.id)).map((each) => each.id);
}

/** A label as `Algorithm.labels` holds it: lower case, letters and digits only (SHA-512/256 → sha512256). */
export function labelKey(label: string): string {
    return label.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** The algorithms a label names — several for one that does not say which (CRC16). */
export function labelled(label: string): AlgorithmId[] {
    const key = labelKey(label);
    return key ? ALGORITHMS.filter((each) => each.labels.includes(key)).map((each) => each.id) : [];
}
