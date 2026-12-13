// The facts the explanations show, against the algorithms as computed: a CRC's model, run bit by bit here, gives the
// value the hashing gives; a cryptographic hash's block is the block its HMAC pads to.

import { describe, expect, it } from "vitest";
import { ALGORITHMS, factsOf, type CrcModel } from "$domain";
import { createDigester } from "$data";

/** A CRC worked out bit by bit from its model alone — slow and plain, so nothing of the fast one is shared. */
function crcOf(model: CrcModel, width: number, bytes: Uint8Array): bigint {
    const top = 1n << BigInt(width - 1);
    const mask = (1n << BigInt(width)) - 1n;
    const poly = BigInt(`0x${model.poly}`);
    const reflect = (value: bigint, bits: number) => {
        let out = 0n;
        for (let bit = 0; bit < bits; bit++) if ((value >> BigInt(bit)) & 1n) out |= 1n << BigInt(bits - 1 - bit);
        return out;
    };
    let crc = BigInt(`0x${model.init}`);
    for (const byte of bytes) {
        const taken = model.reflected ? reflect(BigInt(byte), 8) : BigInt(byte);
        crc ^= taken << BigInt(width - 8);
        for (let bit = 0; bit < 8; bit++) crc = crc & top ? ((crc << 1n) ^ poly) & mask : (crc << 1n) & mask;
    }
    if (model.reflected) crc = reflect(crc, width);
    return crc ^ BigInt(`0x${model.xorout}`);
}

const valueOf = (bytes: Uint8Array) => BigInt(`0x${Buffer.from(bytes).toString("hex")}`);
const INPUTS = [
    new TextEncoder().encode("123456789"),
    new Uint8Array(0),
    Uint8Array.from({ length: 300 }, (_, at) => (at * 31 + 7) & 0xff),
];

describe("facts against the hashing", () => {
    for (const each of ALGORITHMS.filter((one) => factsOf(one.id).crc !== null)) {
        it(`${each.name}: the model shown gives the value computed`, async () => {
            const model = factsOf(each.id).crc!;
            for (const input of INPUTS) {
                const digester = await createDigester(each.id);
                digester.update(input);
                expect(valueOf(digester.digest()), `${input.length} bytes`).toBe(crcOf(model, each.bits, input));
            }
        });
    }

    it("gives each cryptographic hash the block its HMAC pads the key to", async () => {
        for (const each of ALGORITHMS.filter((one) => one.kind === "cryptographic")) {
            const block = factsOf(each.id).block;
            expect(block, each.id).not.toBeNull();
            expect((await createDigester(each.id)).blockSize * 8, each.id).toBe(block);
        }
    });
});
