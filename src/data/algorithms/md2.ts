// MD2 (RFC 1319). Long broken and slow; here because old files still name it.

import { BlockDigester } from "../digester";

/**
 * The substitution, a permutation of 0–255 made from the digits of pi (RFC 1319 section 3.2, PI_SUBST). Held, like the
 * state, in 32-bit integers: the engine reads and writes them faster than bytes, and MD2's 864 lookups a block come one
 * after another.
 */
const S = Int32Array.from([
    41, 46, 67, 201, 162, 216, 124, 1, 61, 54, 84, 161, 236, 240, 6, 19, 98, 167, 5, 243, 192, 199, 115, 140, 152, 147,
    43, 217, 188, 76, 130, 202, 30, 155, 87, 60, 253, 212, 224, 22, 103, 66, 111, 24, 138, 23, 229, 18, 190, 78, 196,
    214, 218, 158, 222, 73, 160, 251, 245, 142, 187, 47, 238, 122, 169, 104, 121, 145, 21, 178, 7, 63, 148, 194, 16,
    137, 11, 34, 95, 33, 128, 127, 93, 154, 90, 144, 50, 39, 53, 62, 204, 231, 191, 247, 151, 3, 255, 25, 48, 179, 72,
    165, 181, 209, 215, 94, 146, 42, 172, 86, 170, 198, 79, 184, 56, 210, 150, 164, 125, 182, 118, 252, 107, 226, 156,
    116, 4, 241, 69, 157, 112, 89, 100, 113, 135, 32, 134, 91, 207, 101, 230, 45, 168, 2, 27, 96, 37, 173, 174, 176,
    185, 246, 28, 70, 97, 105, 52, 64, 126, 15, 85, 71, 163, 35, 221, 81, 175, 58, 195, 92, 249, 206, 186, 197, 234, 38,
    44, 83, 13, 110, 133, 40, 132, 9, 211, 223, 205, 244, 65, 129, 77, 82, 106, 220, 55, 200, 108, 193, 171, 250, 36,
    225, 123, 8, 12, 189, 177, 74, 120, 136, 149, 139, 227, 99, 232, 109, 233, 203, 213, 254, 59, 0, 29, 57, 242, 239,
    183, 14, 102, 88, 208, 228, 166, 119, 114, 248, 235, 117, 75, 10, 49, 68, 80, 180, 143, 237, 31, 26, 219, 153, 141,
    51, 159, 17, 131, 20,
]);

export class Md2 extends BlockDigester {
    readonly #state = new Int32Array(48);
    readonly #checksum = new Uint8Array(16);

    constructor() {
        super(16);
    }

    digest(): Uint8Array {
        const pad = 16 - this.buffered;
        this.update(new Uint8Array(pad).fill(pad));
        // The checksum goes in as one more block. Working it also changes the checksum, which no longer matters.
        this.update(this.#checksum.slice());
        return Uint8Array.from(this.#state.subarray(0, 16));
    }

    protected compress(bytes: Uint8Array, at: number): void {
        const state = this.#state;
        const checksum = this.#checksum;
        // RFC 1319's text says C[j] = S[c xor L]; its code, its test suite and its erratum say C[j] ^= S[c xor L].
        let last = checksum[15]!;
        for (let j = 0; j < 16; j++) {
            const byte = bytes[at + j]!;
            checksum[j] = checksum[j]! ^ S[byte ^ last]!;
            last = checksum[j]!;
            state[16 + j] = byte;
            state[32 + j] = byte ^ state[j]!;
        }
        let t = 0;
        for (let round = 0; round < 18; round++) {
            for (let k = 0; k < 48; k++) t = state[k] = state[k]! ^ S[t]!;
            t = (t + round) & 0xff;
        }
    }
}
