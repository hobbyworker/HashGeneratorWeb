import { describe, expect, it } from "vitest";
import { base64, fromBase64, fromHex, hex, written } from "$domain";

const bytes = (...values: number[]) => Uint8Array.from(values);

describe("written", () => {
    const value = bytes(0x00, 0x9f, 0xab, 0xff);

    it("is lower-case hexadecimal unless asked", () => {
        expect(written(value, { uppercase: false, base64: false })).toBe("009fabff");
        expect(written(value, { uppercase: true, base64: false })).toBe("009FABFF");
    });

    it("is Base64 when asked, whatever the case", () => {
        expect(written(value, { uppercase: false, base64: true })).toBe("AJ+r/w==");
        expect(written(value, { uppercase: true, base64: true })).toBe("AJ+r/w==");
    });
});

describe("base64", () => {
    // RFC 4648 section 10.
    it.each([
        ["", ""],
        ["f", "Zg=="],
        ["fo", "Zm8="],
        ["foo", "Zm9v"],
        ["foob", "Zm9vYg=="],
        ["fooba", "Zm9vYmE="],
        ["foobar", "Zm9vYmFy"],
    ])("writes %j as %j and reads it back", (text, encoded) => {
        const raw = new TextEncoder().encode(text);
        expect(base64(raw)).toBe(encoded);
        expect(fromBase64(encoded)).toEqual(raw);
    });

    it("writes every byte as Node's Buffer does", () => {
        const all = Uint8Array.from({ length: 256 }, (_, at) => at);
        expect(base64(all)).toBe(Buffer.from(all).toString("base64"));
    });

    it("reads the URL alphabet and no padding", () => {
        expect(fromBase64("AJ-r_w")).toEqual(bytes(0x00, 0x9f, 0xab, 0xff));
    });

    it("reads nothing that is not Base64", () => {
        expect(fromBase64("ab$c")).toBeNull();
        expect(fromBase64("abcde")).toBeNull();
        expect(fromBase64("ab===")).toBeNull();
    });
});

describe("hex", () => {
    it("writes and reads every byte", () => {
        const all = Uint8Array.from({ length: 256 }, (_, at) => at);
        expect(hex(all)).toBe(Buffer.from(all).toString("hex"));
        expect(fromHex(hex(all).toUpperCase())).toEqual(all);
    });

    it("puts a 0 in front of an odd count — a checksum printed as a number", () => {
        expect(fromHex("52441c2")).toEqual(bytes(0x05, 0x24, 0x41, 0xc2));
    });

    it("reads nothing that is not hexadecimal", () => {
        expect(fromHex("abcg")).toBeNull();
        expect(fromHex("")).toBeNull();
    });
});
