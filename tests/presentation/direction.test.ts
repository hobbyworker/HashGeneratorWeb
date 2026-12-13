import { describe, expect, it } from "vitest";
import { textDirection } from "$presentation";

describe("textDirection", () => {
    it("tells an empty box nothing: it follows the page around it", () => {
        expect(textDirection("")).toBeNull();
    });

    it.each([
        ["Latin", "The quick brown fox"],
        ["Korean", "해시 생성기"],
        ["Japanese and Chinese", "ハッシュ値 哈希值"],
        ["Thai and Hindi", "แฮช हैश"],
        ["Greek and Cyrillic", "κατακερματισμός хеш"],
        ["an emoji", "🙂 ok"],
        ["digits and punctuation alone", "0123456789 +-*/ (){}[] .,;:"],
        ["spaces and line breaks alone", " \t\n\r\n "],
        ["a left-to-right mark", "abc\u200Edef"],
        ["many lines", "a\nb\n\n1\n한\n"],
    ])("draws %s left to right without asking", (_what, text) => {
        expect(textDirection(text)).toBe("ltr");
    });

    it.each([
        ["Arabic", "مرحبا"],
        ["Hebrew", "שלום"],
        ["Persian among Latin", "abc سلام def"],
        ["Syriac", "ܫܠܡܐ"],
        ["Thaana", "ދިވެހި"],
        ["N'Ko", "ߒߞߏ"],
        ["Arabic-Indic digits alone", "٠١٢٣"],
        ["an Arabic presentation form", "ﺍ"],
        ["a Hebrew presentation form", "שׁ"],
        ["Adlam, beyond the first plane", "\u{1E900}"],
        ["Phoenician, beyond the first plane", "\u{10900}"],
        ["a right-to-left mark", "abc\u200Fdef"],
        ["a right-to-left override", "abc\u202Edef"],
        ["a right-to-left isolate", "abc\u2067def\u2069"],
        ["one such letter at the end of a long text", `${"line\n".repeat(5000)}א`],
    ])("leaves %s to the browser", (_what, text) => {
        expect(textDirection(text)).toBe("auto");
    });
});
