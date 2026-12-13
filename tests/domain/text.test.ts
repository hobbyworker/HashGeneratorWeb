import { describe, expect, it } from "vitest";
import { textBytes, textSize, utf8 } from "$domain";

const encoder = new TextEncoder();

describe("utf8", () => {
    it.each([
        ["", "empty"],
        ["abc", "ASCII"],
        ["해시 생성기", "Hangul"],
        ["é ü ß ñ", "two-byte letters"],
        ["€ ✓ ア 中", "three-byte letters"],
        ["😀 𝄞 🇰🇷", "four-byte letters (surrogate pairs)"],
        ["\u0000\u007f\u0080߿ࠀ￿", "the edges of each length"],
        ["a\ud800b", "a high surrogate alone"],
        ["a\udc00b", "a low surrogate alone"],
        ["\udbff", "a high surrogate at the end"],
        ["\udc00\ud800", "a pair the wrong way round"],
    ])("writes %j as TextEncoder does (%s)", (text) => {
        expect(utf8(text)).toEqual(encoder.encode(text));
    });

    it("writes a long mixed text as TextEncoder does", () => {
        const text = Array.from({ length: 5000 }, (_, at) => String.fromCodePoint((at * 7919) % 0x10ffff)).join("");
        expect(utf8(text)).toEqual(encoder.encode(text));
    });
});

describe("textBytes", () => {
    it("keeps the text as written — spaces at either end and an empty last line stay", () => {
        expect(textBytes("  hello \n", "lf")).toEqual(encoder.encode("  hello \n"));
        expect(textBytes("\t", "lf")).toEqual(encoder.encode("\t"));
    });

    it("writes every line break as LF", () => {
        expect(textBytes("a\r\nb\rc\nd", "lf")).toEqual(encoder.encode("a\nb\nc\nd"));
    });

    it("writes every line break as CR LF for Windows", () => {
        expect(textBytes("a\nb\r\nc\rd\n", "crlf")).toEqual(encoder.encode("a\r\nb\r\nc\r\nd\r\n"));
    });

    it("does not double a CR LF already there", () => {
        expect(textBytes("a\r\n\r\nb", "crlf")).toEqual(encoder.encode("a\r\n\r\nb"));
    });

    it("leaves a text without line breaks alone either way", () => {
        expect(textBytes("hello world", "crlf")).toEqual(textBytes("hello world", "lf"));
    });
});

describe("textSize", () => {
    it.each([
        "",
        "abc",
        "해시 생성기",
        "😀 𝄞 🇰🇷",
        "\u0000\u007f\u0080߿ࠀ￿",
        "a\ud800b",
        "a\udc00b",
        "\udbff",
        "\udc00\ud800",
        "a\r\nb\rc\nd\r",
        "\r\r\n\n\r",
        "نص عربي\r\n",
    ])("counts the bytes of %j as textBytes writes them, either way", (text) => {
        expect(textSize(text, "lf")).toBe(textBytes(text, "lf").length);
        expect(textSize(text, "crlf")).toBe(textBytes(text, "crlf").length);
    });

    it("counts a long mixed text as textBytes writes it", () => {
        const text = Array.from({ length: 5000 }, (_, at) => String.fromCodePoint((at * 7919) % 0x10ffff)).join("\n");
        expect(textSize(text, "lf")).toBe(textBytes(text, "lf").length);
        expect(textSize(text, "crlf")).toBe(textBytes(text, "crlf").length);
    });
});
