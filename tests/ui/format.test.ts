import { describe, expect, it } from "vitest";
import { fileSize, fill, isolated, listOf } from "$ui";

describe("fill", () => {
    it("fills each placeholder by name, and leaves one without a value", () => {
        expect(fill("{count} algorithms", { count: 4 })).toBe("4 algorithms");
        expect(fill("{a} and {b}, {a}", { a: "x", b: "y" })).toBe("x and y, x");
        expect(fill("{bits}-bit")).toBe("{bits}-bit");
    });
});

describe("fileSize", () => {
    it("writes a size in the unit that fits, a thousand to the next", () => {
        expect(fileSize(0, "en-u-nu-latn")).toBe("0 bytes");
        expect(fileSize(1, "en-u-nu-latn")).toBe("1 byte");
        expect(fileSize(999, "en-u-nu-latn")).toBe("999 bytes");
        expect(fileSize(1000, "en-u-nu-latn")).toBe("1 kB");
        expect(fileSize(1536, "en-u-nu-latn")).toBe("1.5 kB");
        expect(fileSize(4_200_000_000, "en-u-nu-latn")).toBe("4.2 GB");
        expect(fileSize(123_456_789, "en-u-nu-latn")).toBe("123 MB");
        expect(fileSize(5e15, "en-u-nu-latn")).toBe("5,000 TB");
    });

    it("writes it in the language, with digits 0–9", () => {
        expect(fileSize(4_200_000_000, "de-u-nu-latn")).toBe("4,2\u00a0GB");
        expect(fileSize(4_200_000_000, "ar-u-nu-latn")).toMatch(/4[.,٫]2/);
    });
});

describe("listOf", () => {
    it("joins names with and, or", () => {
        expect(listOf(["CRC-32", "Adler-32", "xxHash32"], "en", "or")).toBe("CRC-32, Adler-32, or xxHash32");
        expect(listOf(["MD5"], "en", "and")).toBe("MD5");
        expect(listOf(["A", "B"], "ko", "and")).toBe("A 및 B");
    });
});

describe("isolated", () => {
    it("isolates a value only in a sentence written right to left", () => {
        expect(isolated("SHA-256", false)).toBe("SHA-256");
        expect(isolated("SHA-256", true)).toBe("\u2068SHA-256\u2069");
    });
});
