// Each algorithm's digester — the hashing library's where it has the algorithm, one written here where it doesn't — and
// HMAC over any of them.

import {
    createAdler32,
    createBLAKE2b,
    createBLAKE2s,
    createBLAKE3,
    createCRC32,
    createCRC64,
    createKeccak,
    createMD4,
    createMD5,
    createRIPEMD160,
    createSHA1,
    createSHA224,
    createSHA256,
    createSHA3,
    createSHA384,
    createSHA512,
    createSM3,
    createWhirlpool,
    createXXHash128,
    createXXHash3,
    createXXHash32,
    createXXHash64,
    type IHasher,
} from "hash-wasm";
import type { AlgorithmId } from "$domain";
import { Crc16, CRC16_ARC, CRC16_CCITT_FALSE, CRC16_MODBUS, CRC16_XMODEM } from "./algorithms/crc16";
import { Md2 } from "./algorithms/md2";
import { Ripemd } from "./algorithms/ripemd";
import { borrowSha512, Sha512, SHA512_224_IV, SHA512_256_IV } from "./algorithms/sha512";
import { Shake } from "./algorithms/shake";
import type { Digester } from "./digester";

/** CRC-32C's polynomial, reflected, as the hashing library takes it. */
const CASTAGNOLI = 0x82f63b78;

/** A fresh digester for `id`. */
export async function createDigester(id: AlgorithmId): Promise<Digester> {
    switch (id) {
        case "md2":
            return new Md2();
        case "md4":
            return wasm(createMD4());
        case "md5":
            return wasm(createMD5());
        case "sha1":
            return wasm(createSHA1());
        case "sha224":
            return wasm(createSHA224());
        case "sha256":
            return wasm(createSHA256());
        case "sha384":
            return wasm(createSHA384());
        case "sha512":
            return wasm(createSHA512());
        case "sha512-224":
            return (await borrowSha512(SHA512_224_IV, 28)) ?? new Sha512(SHA512_224_IV, 28);
        case "sha512-256":
            return (await borrowSha512(SHA512_256_IV, 32)) ?? new Sha512(SHA512_256_IV, 32);
        case "sha3-224":
            return wasm(createSHA3(224));
        case "sha3-256":
            return wasm(createSHA3(256));
        case "sha3-384":
            return wasm(createSHA3(384));
        case "sha3-512":
            return wasm(createSHA3(512));
        case "shake128":
            return new Shake(128, 256);
        case "shake256":
            return new Shake(256, 512);
        case "keccak224":
            return wasm(createKeccak(224));
        case "keccak256":
            return wasm(createKeccak(256));
        case "keccak384":
            return wasm(createKeccak(384));
        case "keccak512":
            return wasm(createKeccak(512));
        case "blake2b512":
            return wasm(createBLAKE2b(512));
        case "blake2s256":
            return wasm(createBLAKE2s(256));
        case "blake3":
            return wasm(createBLAKE3(256));
        case "ripemd160":
            return wasm(createRIPEMD160());
        case "ripemd256":
            return new Ripemd(256);
        case "ripemd320":
            return new Ripemd(320);
        case "whirlpool":
            return wasm(createWhirlpool());
        case "sm3":
            return wasm(createSM3());
        case "crc16-arc":
            return new Crc16(CRC16_ARC);
        case "crc16-ccitt-false":
            return new Crc16(CRC16_CCITT_FALSE);
        case "crc16-modbus":
            return new Crc16(CRC16_MODBUS);
        case "crc16-xmodem":
            return new Crc16(CRC16_XMODEM);
        case "crc32":
            return wasm(createCRC32());
        case "crc32c":
            return wasm(createCRC32(CASTAGNOLI));
        case "crc64-xz":
            return wasm(createCRC64());
        case "adler32":
            return wasm(createAdler32());
        case "xxh32":
            return wasm(createXXHash32());
        case "xxh64":
            return wasm(createXXHash64());
        case "xxh3-64":
            return wasm(createXXHash3());
        case "xxh3-128":
            return wasm(createXXHash128());
    }
}

/**
 * HMAC (RFC 2104) of `id` with `key`: H((K ⊕ opad) ‖ H((K ⊕ ipad) ‖ message)), K being the key — or its hash when it is
 * longer than a block — padded with zeros to a block.
 */
export async function createHmac(id: AlgorithmId, key: Uint8Array): Promise<Digester> {
    const [inner, outer] = await Promise.all([createDigester(id), createDigester(id)]);
    const size = inner.blockSize;
    let block = key;
    if (key.length > size) {
        const shortener = await createDigester(id);
        shortener.update(key);
        block = shortener.digest();
    }
    const padded = new Uint8Array(size);
    padded.set(block);
    inner.update(padded.map((byte) => byte ^ 0x36));
    outer.update(padded.map((byte) => byte ^ 0x5c));
    return {
        blockSize: size,
        update: (bytes) => inner.update(bytes),
        digest: () => {
            outer.update(inner.digest());
            return outer.digest();
        },
    };
}

async function wasm(created: Promise<IHasher>): Promise<Digester> {
    const hasher = (await created).init();
    return {
        blockSize: hasher.blockSize,
        update: (bytes) => void hasher.update(bytes),
        digest: () => hasher.digest("binary"),
    };
}
