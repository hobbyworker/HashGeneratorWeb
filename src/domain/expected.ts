// A hash value someone pasted to compare — read from the forms download pages and tools print it in:
//
//   ab12…   0xAB12…                           bare, either case
//   ab 12 …   AB:12:…   AB-12-…   ab12 cd34 … a byte at a time, or in groups of 4, 8 or 16 digits
//   sha256:ab12…   SHA256 (file.iso) = ab12…  labelled (sha256sum --tag, BSD md5, OpenSSL)
//   ab12…  file.iso   ab12… *file.iso         sha256sum, md5sum
//   sha384-oqVu…                              a Subresource Integrity value — Base64 after the label
//   SHA256 hash of file: …   SHA256  AB12…  C:\…   Windows' certutil and Get-FileHash
//
// and judged against the values computed. A value is whole words: the digits inside a name (backup-2024.zip, CRC-32)
// are not one, and neither is a name that follows it.

import { ALGORITHMS, algorithm, type AlgorithmId, labelled } from "./algorithms";
import { fromBase64, fromHex } from "./notation";

export interface Expected {
    /** The value pasted. */
    readonly bytes: Uint8Array;
    /** The algorithms its label names, empty when it has none. */
    readonly labels: readonly AlgorithmId[];
}

/** The lengths, in bytes, some algorithm gives. */
const LENGTHS: ReadonlySet<number> = new Set(ALGORITHMS.map((each) => each.bits / 8));

/** A word of a pasted text. A dash or a dot does not end one: CRC-32 and file-24.04.iso are one word each. */
const WORD = /[^\s=(),;"'*]+/g;

/** The marks a word may carry at its ends — a full stop, brackets, a backtick — which are not part of it. */
const AT_THE_ENDS = /^[^0-9A-Za-z]+|[^0-9A-Za-z]+$/g;

/** A word that is hexadecimal digits and nothing else. */
const DIGITS = /^(0x)?([0-9A-Fa-f]+)$/;

/** A word that is a value a byte at a time, with colons or with dashes between. */
const BYTES = /^[0-9A-Fa-f]{2}([:-])[0-9A-Fa-f]{2}(?:\1[0-9A-Fa-f]{2})*$/;

/** The sizes, in digits, of the groups a value is written in with one space between: a byte at a time, or wider. */
const GROUP_SIZES: ReadonlySet<number> = new Set([2, 4, 8, 16]);

/** A value written in hexadecimal: its digits, where it stands, and the size of its groups if more may follow. */
interface Written {
    readonly digits: string;
    readonly start: number;
    readonly end: number;
    /** 0 when no group joins it — a byte chain, a value after 0x, a word of another length. */
    readonly group: number;
}

/**
 * The hexadecimal values `text` holds, in the order they stand. Each is a word of digits, a word of bytes with colons
 * or dashes between, or words of one size (2, 4, 8 or 16 digits) with one space between.
 */
function hexValues(text: string): string[] {
    const values: Written[] = [];
    for (const { 0: word, index } of text.matchAll(WORD)) {
        // A colon ends a label (sha256:ab12…, "Hash:") — unless the whole word is bytes with colons between.
        const whole = word.replace(AT_THE_ENDS, "");
        const parts = BYTES.test(whole) ? [word] : word.split(":");
        let at = index;
        for (const part of parts) {
            const start = at + (/^[^0-9A-Za-z]*/.exec(part)?.[0].length ?? 0);
            const bare = part.replace(AT_THE_ENDS, "");
            at += part.length + 1;
            const end = start + bare.length;
            if (BYTES.test(bare)) {
                values.push({ digits: bare.replace(/[:-]/g, ""), start, end, group: 0 });
                continue;
            }
            const digits = DIGITS.exec(bare);
            if (!digits) continue;
            const group = !digits[1] && GROUP_SIZES.has(digits[2]!.length) ? digits[2]!.length : 0;
            const last = values.at(-1);
            if (last && group && last.group === group && text.slice(last.end, start) === " ") {
                values[values.length - 1] = { digits: last.digits + digits[2]!, start: last.start, end, group };
            } else {
                values.push({ digits: digits[2]!, start, end, group });
            }
        }
    }
    return values.map((value) => value.digits);
}

/** The value in `text`, or null if there is none to compare with. */
export function readExpected(text: string): Expected | null {
    const words = text.trim().split(/[\s:=(),;"'*]+/);
    const labelWord = words.find((word) => labelled(word).length > 0);
    const labels = labelWord ? labelled(labelWord) : [];

    // Subresource Integrity: a label, a dash, Base64 as long as the label's algorithm gives.
    for (const word of words) {
        const integrity = /^([A-Za-z0-9]+)-([A-Za-z0-9+/_-]{6,}={0,2})$/.exec(word);
        const bytes = integrity ? fromBase64(integrity[2]!) : null;
        const names =
            integrity && bytes ? labelled(integrity[1]!).filter((id) => algorithm(id).bits / 8 === bytes.length) : [];
        if (bytes && names.length) return { bytes, labels: names };
    }

    // The longest hexadecimal value: eight digits or more anywhere; four or more (a CRC-16) only when it is the one such
    // value and stands alone or after a label — "cafe" in a sentence is a word.
    const values = hexValues(text).filter((digits) => digits.length >= 4);
    const longest = values.reduce((best, digits) => (digits.length > best.length ? digits : best), "");
    const alone = text.trim().replace(/[ :-]/g, "").replace(/^0x/, "") === longest;
    const short = values.length === 1 && (alone || labels.length > 0);
    if (longest.length >= 8 || short) {
        const bytes = fromHex(longest);
        if (bytes) return { bytes, labels };
    }

    // Base64 alone, at least as long as an MD5 — shorter, ordinary words read as Base64 too. A word of hexadecimal
    // digits only was read as hexadecimal above.
    for (const word of words) {
        if (word.length < 22 || /^[0-9A-Fa-f]+$/.test(word)) continue;
        const bytes = fromBase64(word);
        if (bytes && LENGTHS.has(bytes.length)) return { bytes, labels };
    }
    return null;
}

/** What comparing a pasted value with the values computed says. */
export type Verdict =
    /** It is the value of these algorithms (more than one only for short checksums that happen to agree). */
    | { readonly kind: "match"; readonly algorithms: readonly AlgorithmId[] }
    /** Algorithms of its length (or label) were computed, and none gave it. */
    | { readonly kind: "mismatch"; readonly algorithms: readonly AlgorithmId[] }
    /** No algorithm of its length (or label) was computed — these could be turned on. */
    | { readonly kind: "not-computed"; readonly algorithms: readonly AlgorithmId[] }
    /** No algorithm gives a value of its length. */
    | { readonly kind: "unknown-length"; readonly bits: number };

/** Compares `expected` with the values `computed`, algorithm by algorithm. */
export function judge(expected: Expected, computed: ReadonlyMap<AlgorithmId, Uint8Array>): Verdict {
    const matching = [...computed].filter(([, bytes]) => same(bytes, expected.bytes)).map(([id]) => id);
    if (matching.length) return { kind: "match", algorithms: matching };
    const ofLength = ALGORITHMS.filter((each) => each.bits / 8 === expected.bytes.length).map((each) => each.id);
    if (!ofLength.length) return { kind: "unknown-length", bits: expected.bytes.length * 8 };
    const named = ofLength.filter((id) => expected.labels.includes(id));
    const candidates = named.length ? named : ofLength;
    const tried = candidates.filter((id) => computed.has(id));
    return tried.length ? { kind: "mismatch", algorithms: tried } : { kind: "not-computed", algorithms: candidates };
}

function same(a: Uint8Array, b: Uint8Array): boolean {
    return a.length === b.length && a.every((byte, at) => byte === b[at]);
}
