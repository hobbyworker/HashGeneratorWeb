// SHA-512/224 and SHA-512/256 (FIPS 180-4): SHA-512 with initial values of their own, cut short. The hashing library
// has SHA-512 but not these: its SHA-512 is started from their initial values instead (borrowSha512), and the SHA-512
// written here is what is left if that cannot be done. A 64-bit word is two 32-bit halves, high then low.

import { createSHA512 } from "hash-wasm";
import { BlockDigester, type Digester } from "../digester";

/** The round constants: the first 64 bits of the fractional parts of the cube roots of the first 80 primes. */
export const SHA512_K = Uint32Array.from([
    0x428a2f98, 0xd728ae22, 0x71374491, 0x23ef65cd, 0xb5c0fbcf, 0xec4d3b2f, 0xe9b5dba5, 0x8189dbbc, 0x3956c25b,
    0xf348b538, 0x59f111f1, 0xb605d019, 0x923f82a4, 0xaf194f9b, 0xab1c5ed5, 0xda6d8118, 0xd807aa98, 0xa3030242,
    0x12835b01, 0x45706fbe, 0x243185be, 0x4ee4b28c, 0x550c7dc3, 0xd5ffb4e2, 0x72be5d74, 0xf27b896f, 0x80deb1fe,
    0x3b1696b1, 0x9bdc06a7, 0x25c71235, 0xc19bf174, 0xcf692694, 0xe49b69c1, 0x9ef14ad2, 0xefbe4786, 0x384f25e3,
    0x0fc19dc6, 0x8b8cd5b5, 0x240ca1cc, 0x77ac9c65, 0x2de92c6f, 0x592b0275, 0x4a7484aa, 0x6ea6e483, 0x5cb0a9dc,
    0xbd41fbd4, 0x76f988da, 0x831153b5, 0x983e5152, 0xee66dfab, 0xa831c66d, 0x2db43210, 0xb00327c8, 0x98fb213f,
    0xbf597fc7, 0xbeef0ee4, 0xc6e00bf3, 0x3da88fc2, 0xd5a79147, 0x930aa725, 0x06ca6351, 0xe003826f, 0x14292967,
    0x0a0e6e70, 0x27b70a85, 0x46d22ffc, 0x2e1b2138, 0x5c26c926, 0x4d2c6dfc, 0x5ac42aed, 0x53380d13, 0x9d95b3df,
    0x650a7354, 0x8baf63de, 0x766a0abb, 0x3c77b2a8, 0x81c2c92e, 0x47edaee6, 0x92722c85, 0x1482353b, 0xa2bfe8a1,
    0x4cf10364, 0xa81a664b, 0xbc423001, 0xc24b8b70, 0xd0f89791, 0xc76c51a3, 0x0654be30, 0xd192e819, 0xd6ef5218,
    0xd6990624, 0x5565a910, 0xf40e3585, 0x5771202a, 0x106aa070, 0x32bbd1b8, 0x19a4c116, 0xb8d2d0c8, 0x1e376c08,
    0x5141ab53, 0x2748774c, 0xdf8eeb99, 0x34b0bcb5, 0xe19b48a8, 0x391c0cb3, 0xc5c95a63, 0x4ed8aa4a, 0xe3418acb,
    0x5b9cca4f, 0x7763e373, 0x682e6ff3, 0xd6b2b8a3, 0x748f82ee, 0x5defb2fc, 0x78a5636f, 0x43172f60, 0x84c87814,
    0xa1f0ab72, 0x8cc70208, 0x1a6439ec, 0x90befffa, 0x23631e28, 0xa4506ceb, 0xde82bde9, 0xbef9a3f7, 0xb2c67915,
    0xc67178f2, 0xe372532b, 0xca273ece, 0xea26619c, 0xd186b8c7, 0x21c0c207, 0xeada7dd6, 0xcde0eb1e, 0xf57d4f7f,
    0xee6ed178, 0x06f067aa, 0x72176fba, 0x0a637dc5, 0xa2c898a6, 0x113f9804, 0xbef90dae, 0x1b710b35, 0x131c471b,
    0x28db77f5, 0x23047d84, 0x32caab7b, 0x40c72493, 0x3c9ebe0a, 0x15c9bebc, 0x431d67c4, 0x9c100d4c, 0x4cc5d4be,
    0xcb3e42b6, 0x597f299c, 0xfc657e2a, 0x5fcb6fab, 0x3ad6faec, 0x6c44198c, 0x4a475817,
]);

/** SHA-512's initial value (FIPS 180-4 5.3.5) — what the initial values of SHA-512/t are made from. */
export const SHA512_IV = Uint32Array.from([
    0x6a09e667, 0xf3bcc908, 0xbb67ae85, 0x84caa73b, 0x3c6ef372, 0xfe94f82b, 0xa54ff53a, 0x5f1d36f1, 0x510e527f,
    0xade682d1, 0x9b05688c, 0x2b3e6c1f, 0x1f83d9ab, 0xfb41bd6b, 0x5be0cd19, 0x137e2179,
]);

/** SHA-512/224's initial value (FIPS 180-4 5.3.6.1). */
export const SHA512_224_IV = Uint32Array.from([
    0x8c3d37c8, 0x19544da2, 0x73e19966, 0x89dcd4d6, 0x1dfab7ae, 0x32ff9c82, 0x679dd514, 0x582f9fcf, 0x0f6d2b69,
    0x7bd44da8, 0x77e36f73, 0x04c48942, 0x3f9d85a8, 0x6a1d36c8, 0x1112e6ad, 0x91d692a1,
]);

/** SHA-512/256's initial value (FIPS 180-4 5.3.6.2). */
export const SHA512_256_IV = Uint32Array.from([
    0x22312194, 0xfc2bf72c, 0x9f555fa3, 0xc84c64c2, 0x2393b86b, 0x6f53b151, 0x96387719, 0x5940eabd, 0x96283ee2,
    0xa88effe3, 0xbe5e1e25, 0x53863992, 0x2b0199fc, 0x2c85b8aa, 0x0eb72ddc, 0x81c52ca2,
]);

/**
 * Where the eight words sit in what the hashing library's SHA-512 saves (hash-wasm 4.13.0): after the 4-byte mark of
 * its build, the 128-byte block being filled and the 8-byte count — each word little-endian.
 */
const WORDS_AT = 4 + 128 + 8;

/**
 * The hashing library's SHA-512 started from `iv` instead of its own, its value cut to `bytes` — or null when what it
 * saves is not laid out as WORDS_AT says (another version of the library), checked by finding SHA-512's own initial
 * value there.
 */
export async function borrowSha512(iv: Uint32Array, bytes: number): Promise<Digester | null> {
    const hasher = (await createSHA512()).init();
    const state = hasher.save();
    const view = new DataView(state.buffer, state.byteOffset, state.byteLength);
    if (state.length < WORDS_AT + 64) return null;
    for (let word = 0; word < 8; word++) {
        const at = WORDS_AT + word * 8;
        if (
            view.getUint32(at, true) !== SHA512_IV[word * 2 + 1] ||
            view.getUint32(at + 4, true) !== SHA512_IV[word * 2]
        )
            return null;
        view.setUint32(at, iv[word * 2 + 1]!, true);
        view.setUint32(at + 4, iv[word * 2]!, true);
    }
    hasher.load(state);
    return {
        blockSize: hasher.blockSize,
        update: (piece) => void hasher.update(piece),
        digest: () => hasher.digest("binary").slice(0, bytes),
    };
}

/** SHA-512 from `iv`, its value cut to `bytes`. */
export class Sha512 extends BlockDigester {
    readonly #state: Uint32Array;
    readonly #bytes: number;
    readonly #words = new Uint32Array(160);

    constructor(iv: Uint32Array = SHA512_IV, bytes = 64) {
        super(128);
        this.#state = iv.slice();
        this.#bytes = bytes;
    }

    digest(): Uint8Array {
        const bits = this.length * 8;
        const tail = new Uint8Array(this.buffered < 112 ? 128 - this.buffered : 256 - this.buffered);
        tail[0] = 0x80;
        // The length in bits, a 128-bit big-endian number at the end; past 2^53 bits no file goes.
        const view = new DataView(tail.buffer);
        view.setUint32(tail.length - 8, Math.floor(bits / 0x100000000));
        view.setUint32(tail.length - 4, bits >>> 0);
        this.update(tail);
        const out = new Uint8Array(64);
        const words = new DataView(out.buffer);
        for (let at = 0; at < 16; at++) words.setUint32(at * 4, this.#state[at]!);
        return out.slice(0, this.#bytes);
    }

    protected compress(bytes: Uint8Array, at: number): void {
        const w = this.#words;
        for (let i = 0; i < 32; i++) {
            const p = at + i * 4;
            w[i] = (bytes[p]! << 24) | (bytes[p + 1]! << 16) | (bytes[p + 2]! << 8) | bytes[p + 3]!;
        }
        for (let i = 32; i < 160; i += 2) {
            // σ0(w[t-15]) = rotr 1 ^ rotr 8 ^ shr 7
            let h = w[i - 30]!;
            let l = w[i - 29]!;
            const s0h = ((h >>> 1) | (l << 31)) ^ ((h >>> 8) | (l << 24)) ^ (h >>> 7);
            const s0l = ((l >>> 1) | (h << 31)) ^ ((l >>> 8) | (h << 24)) ^ ((l >>> 7) | (h << 25));
            // σ1(w[t-2]) = rotr 19 ^ rotr 61 ^ shr 6
            h = w[i - 4]!;
            l = w[i - 3]!;
            const s1h = ((h >>> 19) | (l << 13)) ^ ((l >>> 29) | (h << 3)) ^ (h >>> 6);
            const s1l = ((l >>> 19) | (h << 13)) ^ ((h >>> 29) | (l << 3)) ^ ((l >>> 6) | (h << 26));
            // w[t] = σ1 + w[t-7] + σ0 + w[t-16]
            let lo = (s1l >>> 0) + w[i - 13]! + (s0l >>> 0) + w[i - 31]!;
            let hi = (s1h >>> 0) + w[i - 14]! + (s0h >>> 0) + w[i - 32]!;
            hi += Math.floor(lo / 0x100000000);
            w[i] = hi;
            w[i + 1] = lo;
        }

        const s = this.#state;
        let ah = s[0]!,
            al = s[1]!,
            bh = s[2]!,
            bl = s[3]!,
            ch = s[4]!,
            cl = s[5]!,
            dh = s[6]!,
            dl = s[7]!;
        let eh = s[8]!,
            el = s[9]!,
            fh = s[10]!,
            fl = s[11]!,
            gh = s[12]!,
            gl = s[13]!,
            hh = s[14]!,
            hl = s[15]!;
        for (let i = 0; i < 160; i += 2) {
            // Σ1(e) = rotr 14 ^ rotr 18 ^ rotr 41
            const S1h = ((eh >>> 14) | (el << 18)) ^ ((eh >>> 18) | (el << 14)) ^ ((el >>> 9) | (eh << 23));
            const S1l = ((el >>> 14) | (eh << 18)) ^ ((el >>> 18) | (eh << 14)) ^ ((eh >>> 9) | (el << 23));
            // Ch(e, f, g)
            const chh = (eh & fh) ^ (~eh & gh);
            const chl = (el & fl) ^ (~el & gl);
            // T1 = h + Σ1 + Ch + K[t] + w[t]
            let t1l = hl + (S1l >>> 0) + (chl >>> 0) + SHA512_K[i + 1]! + w[i + 1]!;
            let t1h = hh + (S1h >>> 0) + (chh >>> 0) + SHA512_K[i]! + w[i]! + Math.floor(t1l / 0x100000000);
            t1l >>>= 0;
            // Σ0(a) = rotr 28 ^ rotr 34 ^ rotr 39
            const S0h = ((ah >>> 28) | (al << 4)) ^ ((al >>> 2) | (ah << 30)) ^ ((al >>> 7) | (ah << 25));
            const S0l = ((al >>> 28) | (ah << 4)) ^ ((ah >>> 2) | (al << 30)) ^ ((ah >>> 7) | (al << 25));
            // Maj(a, b, c)
            const majh = (ah & bh) ^ (ah & ch) ^ (bh & ch);
            const majl = (al & bl) ^ (al & cl) ^ (bl & cl);
            // T2 = Σ0 + Maj
            const t2l = (S0l >>> 0) + (majl >>> 0);
            const t2h = (S0h >>> 0) + (majh >>> 0) + Math.floor(t2l / 0x100000000);

            hh = gh;
            hl = gl;
            gh = fh;
            gl = fl;
            fh = eh;
            fl = el;
            el = dl + t1l;
            eh = (dh + t1h + Math.floor(el / 0x100000000)) >>> 0;
            el >>>= 0;
            dh = ch;
            dl = cl;
            ch = bh;
            cl = bl;
            bh = ah;
            bl = al;
            al = t1l + (t2l >>> 0);
            ah = (t1h + t2h + Math.floor(al / 0x100000000)) >>> 0;
            al >>>= 0;
        }
        add(s, 0, ah, al);
        add(s, 2, bh, bl);
        add(s, 4, ch, cl);
        add(s, 6, dh, dl);
        add(s, 8, eh, el);
        add(s, 10, fh, fl);
        add(s, 12, gh, gl);
        add(s, 14, hh, hl);
    }
}

/** Adds the 64-bit word `high`:`low` to the one at `at` in `words`. */
function add(words: Uint32Array, at: number, high: number, low: number): void {
    const sum = words[at + 1]! + low;
    words[at] = words[at]! + high + Math.floor(sum / 0x100000000);
    words[at + 1] = sum;
}
