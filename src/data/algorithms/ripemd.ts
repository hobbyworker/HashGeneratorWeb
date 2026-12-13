// RIPEMD-256 and RIPEMD-320 (Dobbertin, Bosselaers, Preneel): RIPEMD-128 and RIPEMD-160 with the two lines kept apart
// and a word swapped between them after each round, for a value twice as long. The hashing library has RIPEMD-160
// only. RIPEMD-128 and RIPEMD-160 are here too — the same tables, so checking them against other implementations
// checks the tables.

import { BlockDigester } from "../digester";

/** Which word each step of the left line reads. */
const R_LEFT = Uint8Array.from([
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10,
    14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7,
    12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13,
]);
/** Which word each step of the right line reads. */
const R_RIGHT = Uint8Array.from([
    5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5,
    1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14, 12, 15, 10, 4,
    1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11,
]);
/** How far each step of the left line turns. */
const S_LEFT = Uint8Array.from([
    11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11,
    13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15,
    5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6,
]);
/** How far each step of the right line turns. */
const S_RIGHT = Uint8Array.from([
    8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9,
    7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5,
    12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11,
]);
/** The left line's constant for each round. */
const K_LEFT = Uint32Array.from([0x00000000, 0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xa953fd4e]);
/** The right line's constants: the first for five rounds, the second for four. */
const K_RIGHT_5 = Uint32Array.from([0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x7a6d76e9, 0x00000000]);
const K_RIGHT_4 = Uint32Array.from([0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x00000000]);

/** The five boolean functions, f1…f5. */
function f(j: number, x: number, y: number, z: number): number {
    switch (j) {
        case 0:
            return x ^ y ^ z;
        case 1:
            return (x & y) | (~x & z);
        case 2:
            return (x | ~y) ^ z;
        case 3:
            return (x & z) | (y & ~z);
        default:
            return x ^ (y | ~z);
    }
}

const rol = (x: number, n: number) => (x << n) | (x >>> (32 - n));

export type RipemdBits = 128 | 160 | 256 | 320;

const IV: Readonly<Record<RipemdBits, readonly number[]>> = {
    128: [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476],
    160: [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0],
    256: [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0x76543210, 0xfedcba98, 0x89abcdef, 0x01234567],
    320: [
        0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0, 0x76543210, 0xfedcba98, 0x89abcdef, 0x01234567,
        0x3c2d1e0f,
    ],
};

export class Ripemd extends BlockDigester {
    readonly #bits: RipemdBits;
    readonly #state: Uint32Array;
    readonly #x = new Int32Array(16);

    constructor(bits: RipemdBits) {
        super(64);
        this.#bits = bits;
        this.#state = Uint32Array.from(IV[bits]);
    }

    digest(): Uint8Array {
        const bits = this.length * 8;
        const tail = new Uint8Array(this.buffered < 56 ? 64 - this.buffered : 128 - this.buffered);
        tail[0] = 0x80;
        // The length in bits, a 64-bit little-endian number at the end.
        const view = new DataView(tail.buffer);
        view.setUint32(tail.length - 8, bits >>> 0, true);
        view.setUint32(tail.length - 4, Math.floor(bits / 0x100000000), true);
        this.update(tail);
        const out = new Uint8Array(this.#bits / 8);
        const words = new DataView(out.buffer);
        for (let at = 0; at < this.#state.length; at++) words.setUint32(at * 4, this.#state[at]!, true);
        return out;
    }

    protected compress(bytes: Uint8Array, at: number): void {
        const x = this.#x;
        for (let i = 0; i < 16; i++) {
            const p = at + i * 4;
            x[i] = bytes[p]! | (bytes[p + 1]! << 8) | (bytes[p + 2]! << 16) | (bytes[p + 3]! << 24);
        }
        if (this.#bits === 160 || this.#bits === 320) this.#five(x);
        else this.#four(x);
    }

    /** RIPEMD-160 and RIPEMD-320: five rounds, five words a line. */
    #five(x: Int32Array): void {
        const s = this.#state;
        const wide = this.#bits === 320;
        let al = s[0]! | 0,
            bl = s[1]! | 0,
            cl = s[2]! | 0,
            dl = s[3]! | 0,
            el = s[4]! | 0;
        let ar = wide ? s[5]! | 0 : al,
            br = wide ? s[6]! | 0 : bl,
            cr = wide ? s[7]! | 0 : cl,
            dr = wide ? s[8]! | 0 : dl,
            er = wide ? s[9]! | 0 : el;
        for (let step = 0; step < 80; step++) {
            const round = step >> 4;
            let t = (rol((al + f(round, bl, cl, dl) + x[R_LEFT[step]!]! + K_LEFT[round]!) | 0, S_LEFT[step]!) + el) | 0;
            al = el;
            el = dl;
            dl = rol(cl, 10);
            cl = bl;
            bl = t;
            t =
                (rol((ar + f(4 - round, br, cr, dr) + x[R_RIGHT[step]!]! + K_RIGHT_5[round]!) | 0, S_RIGHT[step]!) +
                    er) |
                0;
            ar = er;
            er = dr;
            dr = rol(cr, 10);
            cr = br;
            br = t;
            if (!wide || (step & 15) !== 15) continue;
            // RIPEMD-320 swaps B, D, A, C, E with the other line after rounds 1 to 5.
            switch (round) {
                case 0:
                    t = bl;
                    bl = br;
                    br = t;
                    break;
                case 1:
                    t = dl;
                    dl = dr;
                    dr = t;
                    break;
                case 2:
                    t = al;
                    al = ar;
                    ar = t;
                    break;
                case 3:
                    t = cl;
                    cl = cr;
                    cr = t;
                    break;
                default:
                    t = el;
                    el = er;
                    er = t;
            }
        }
        if (wide) {
            s[0] = s[0]! + al;
            s[1] = s[1]! + bl;
            s[2] = s[2]! + cl;
            s[3] = s[3]! + dl;
            s[4] = s[4]! + el;
            s[5] = s[5]! + ar;
            s[6] = s[6]! + br;
            s[7] = s[7]! + cr;
            s[8] = s[8]! + dr;
            s[9] = s[9]! + er;
        } else {
            const t = s[1]! + cl + dr;
            s[1] = s[2]! + dl + er;
            s[2] = s[3]! + el + ar;
            s[3] = s[4]! + al + br;
            s[4] = s[0]! + bl + cr;
            s[0] = t;
        }
    }

    /** RIPEMD-128 and RIPEMD-256: four rounds, four words a line. */
    #four(x: Int32Array): void {
        const s = this.#state;
        const wide = this.#bits === 256;
        let al = s[0]! | 0,
            bl = s[1]! | 0,
            cl = s[2]! | 0,
            dl = s[3]! | 0;
        let ar = wide ? s[4]! | 0 : al,
            br = wide ? s[5]! | 0 : bl,
            cr = wide ? s[6]! | 0 : cl,
            dr = wide ? s[7]! | 0 : dl;
        for (let step = 0; step < 64; step++) {
            const round = step >> 4;
            let t = rol((al + f(round, bl, cl, dl) + x[R_LEFT[step]!]! + K_LEFT[round]!) | 0, S_LEFT[step]!);
            al = dl;
            dl = cl;
            cl = bl;
            bl = t;
            t = rol((ar + f(3 - round, br, cr, dr) + x[R_RIGHT[step]!]! + K_RIGHT_4[round]!) | 0, S_RIGHT[step]!);
            ar = dr;
            dr = cr;
            cr = br;
            br = t;
            if (!wide || (step & 15) !== 15) continue;
            // RIPEMD-256 swaps A, B, C, D with the other line after rounds 1 to 4.
            switch (round) {
                case 0:
                    t = al;
                    al = ar;
                    ar = t;
                    break;
                case 1:
                    t = bl;
                    bl = br;
                    br = t;
                    break;
                case 2:
                    t = cl;
                    cl = cr;
                    cr = t;
                    break;
                default:
                    t = dl;
                    dl = dr;
                    dr = t;
            }
        }
        if (wide) {
            s[0] = s[0]! + al;
            s[1] = s[1]! + bl;
            s[2] = s[2]! + cl;
            s[3] = s[3]! + dl;
            s[4] = s[4]! + ar;
            s[5] = s[5]! + br;
            s[6] = s[6]! + cr;
            s[7] = s[7]! + dr;
        } else {
            const t = s[1]! + cl + dr;
            s[1] = s[2]! + dl + ar;
            s[2] = s[3]! + al + br;
            s[3] = s[0]! + bl + cr;
            s[0] = t;
        }
    }
}
