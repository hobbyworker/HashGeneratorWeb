// How a text becomes the bytes that are hashed — the one place that decides it. A text is hashed as UTF-8, exactly as
// written: spaces at either end and an empty last line stay. Only its line breaks are chosen — every line break (CR LF,
// CR or LF) becomes LF, or CR LF for a value made on Windows.

export type LineEnding = "lf" | "crlf";

/** The bytes `text` is hashed as, each line break written as `ending`. */
export function textBytes(text: string, ending: LineEnding): Uint8Array {
    return utf8(text.replace(/\r\n|\r|\n/g, ending === "crlf" ? "\r\n" : "\n"));
}

/** How many bytes `textBytes(text, ending)` gives — counted, not written out. */
export function textSize(text: string, ending: LineEnding): number {
    let size = 0;
    for (let index = 0; index < text.length; index++) {
        const code = text.charCodeAt(index);
        if (code < 0x80) {
            if (code === 0x0d) {
                if (text.charCodeAt(index + 1) === 0x0a) index++;
                size += ending === "crlf" ? 2 : 1;
            } else size += code === 0x0a && ending === "crlf" ? 2 : 1;
        } else if (code < 0x800) size += 2;
        else if (code >= 0xd800 && code <= 0xdbff) {
            const next = text.charCodeAt(index + 1);
            if (next >= 0xdc00 && next <= 0xdfff) {
                size += 4;
                index++;
            } else size += 3;
        } else size += 3;
    }
    return size;
}

/** `text` in UTF-8, as a browser's TextEncoder writes it: half of a surrogate pair alone becomes U+FFFD. */
export function utf8(text: string): Uint8Array {
    const out = new Uint8Array(text.length * 3);
    let at = 0;
    for (let index = 0; index < text.length; index++) {
        let code = text.charCodeAt(index);
        if (code >= 0xd800 && code <= 0xdfff) {
            const next = text.charCodeAt(index + 1);
            if (code <= 0xdbff && next >= 0xdc00 && next <= 0xdfff) {
                code = 0x10000 + ((code - 0xd800) << 10) + (next - 0xdc00);
                index++;
            } else code = 0xfffd;
        }
        if (code < 0x80) out[at++] = code;
        else if (code < 0x800) {
            out[at++] = 0xc0 | (code >> 6);
            out[at++] = 0x80 | (code & 0x3f);
        } else if (code < 0x10000) {
            out[at++] = 0xe0 | (code >> 12);
            out[at++] = 0x80 | ((code >> 6) & 0x3f);
            out[at++] = 0x80 | (code & 0x3f);
        } else {
            out[at++] = 0xf0 | (code >> 18);
            out[at++] = 0x80 | ((code >> 12) & 0x3f);
            out[at++] = 0x80 | ((code >> 6) & 0x3f);
            out[at++] = 0x80 | (code & 0x3f);
        }
    }
    return out.slice(0, at);
}
