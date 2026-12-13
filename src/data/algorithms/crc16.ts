// CRC-16 in the models of the CRC RevEng catalogue (reveng.sourceforge.io/crc-catalogue/16.htm). The hashing library
// has CRC-32 and CRC-64 but no CRC-16. The value is written big-endian, as the catalogue's check values are.

import type { Digester } from "../digester";

export interface Crc16Model {
    readonly poly: number;
    readonly init: number;
    /** Bits in and out taken least significant first (refin = refout in every model here). */
    readonly reflected: boolean;
    readonly xorout: number;
}

export const CRC16_ARC: Crc16Model = { poly: 0x8005, init: 0x0000, reflected: true, xorout: 0x0000 };
export const CRC16_CCITT_FALSE: Crc16Model = { poly: 0x1021, init: 0xffff, reflected: false, xorout: 0x0000 };
export const CRC16_MODBUS: Crc16Model = { poly: 0x8005, init: 0xffff, reflected: true, xorout: 0x0000 };
export const CRC16_XMODEM: Crc16Model = { poly: 0x1021, init: 0x0000, reflected: false, xorout: 0x0000 };

export class Crc16 implements Digester {
    readonly blockSize = 1;
    readonly #model: Crc16Model;
    /**
     * Eight tables of 256 (slicing-by-8): table k holds what a byte does to the register with k bytes after it, so
     * eight bytes are taken in eight lookups at once.
     */
    readonly #tables: Uint16Array;
    #crc: number;

    constructor(model: Crc16Model) {
        this.#model = model;
        this.#crc = model.reflected ? reflect16(model.init) : model.init;
        const poly = model.reflected ? reflect16(model.poly) : model.poly;
        const tables = new Uint16Array(8 * 256);
        for (let byte = 0; byte < 256; byte++) {
            let crc = model.reflected ? byte : byte << 8;
            for (let bit = 0; bit < 8; bit++) {
                if (model.reflected) crc = crc & 1 ? (crc >>> 1) ^ poly : crc >>> 1;
                else crc = crc & 0x8000 ? ((crc << 1) ^ poly) & 0xffff : (crc << 1) & 0xffff;
            }
            tables[byte] = crc;
        }
        for (let at = 256; at < tables.length; at++) {
            const before = tables[at - 256]!;
            tables[at] = model.reflected
                ? (before >>> 8) ^ tables[before & 0xff]!
                : ((before << 8) & 0xffff) ^ tables[before >>> 8]!;
        }
        this.#tables = tables;
    }

    update(bytes: Uint8Array): void {
        const t = this.#tables;
        const end = bytes.length;
        const whole = end - (end % 8);
        let crc = this.#crc;
        let at = 0;
        if (this.#model.reflected) {
            for (; at < whole; at += 8) {
                crc =
                    t[7 * 256 + ((crc ^ bytes[at]!) & 0xff)]! ^
                    t[6 * 256 + ((crc >>> 8) ^ bytes[at + 1]!)]! ^
                    t[5 * 256 + bytes[at + 2]!]! ^
                    t[4 * 256 + bytes[at + 3]!]! ^
                    t[3 * 256 + bytes[at + 4]!]! ^
                    t[2 * 256 + bytes[at + 5]!]! ^
                    t[256 + bytes[at + 6]!]! ^
                    t[bytes[at + 7]!]!;
            }
            for (; at < end; at++) crc = (crc >>> 8) ^ t[(crc ^ bytes[at]!) & 0xff]!;
        } else {
            for (; at < whole; at += 8) {
                crc =
                    t[7 * 256 + ((crc >>> 8) ^ bytes[at]!)]! ^
                    t[6 * 256 + ((crc ^ bytes[at + 1]!) & 0xff)]! ^
                    t[5 * 256 + bytes[at + 2]!]! ^
                    t[4 * 256 + bytes[at + 3]!]! ^
                    t[3 * 256 + bytes[at + 4]!]! ^
                    t[2 * 256 + bytes[at + 5]!]! ^
                    t[256 + bytes[at + 6]!]! ^
                    t[bytes[at + 7]!]!;
            }
            for (; at < end; at++) crc = ((crc << 8) & 0xffff) ^ t[((crc >>> 8) ^ bytes[at]!) & 0xff]!;
        }
        this.#crc = crc;
    }

    digest(): Uint8Array {
        // A reflected register already holds the value reflected out (refout), so only xorout is left.
        const crc = this.#crc ^ this.#model.xorout;
        return Uint8Array.from([crc >>> 8, crc & 0xff]);
    }
}

function reflect16(value: number): number {
    let out = 0;
    for (let bit = 0; bit < 16; bit++) if (value & (1 << bit)) out |= 1 << (15 - bit);
    return out;
}
