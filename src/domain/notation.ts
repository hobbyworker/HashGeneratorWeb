// How a hash value is written: hexadecimal (lower case unless asked) or Base64 — and read back from either.

export interface Notation {
    /** Hexadecimal in A–F rather than a–f. */
    readonly uppercase: boolean;
    /** Base64 (RFC 4648, padded) rather than hexadecimal. */
    readonly base64: boolean;
}

export const PLAIN_NOTATION: Notation = { uppercase: false, base64: false };

const HEX = "0123456789abcdef";
const BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/** `bytes` written as `notation` says. */
export function written(bytes: Uint8Array, notation: Notation): string {
    if (notation.base64) return base64(bytes);
    const text = hex(bytes);
    return notation.uppercase ? text.toUpperCase() : text;
}

/** `bytes` in lower-case hexadecimal. */
export function hex(bytes: Uint8Array): string {
    let text = "";
    for (const byte of bytes) text += HEX[byte >> 4]! + HEX[byte & 15]!;
    return text;
}

/** `bytes` in Base64, padded with `=`. */
export function base64(bytes: Uint8Array): string {
    let text = "";
    for (let at = 0; at < bytes.length; at += 3) {
        const a = bytes[at]!;
        const b = bytes[at + 1];
        const c = bytes[at + 2];
        text += BASE64[a >> 2]! + BASE64[((a & 3) << 4) | ((b ?? 0) >> 4)]!;
        text += b === undefined ? "=" : BASE64[((b & 15) << 2) | ((c ?? 0) >> 6)]!;
        text += c === undefined ? "=" : BASE64[c & 63]!;
    }
    return text;
}

/** The bytes a run of hexadecimal digits (either case) writes, or null if it is not one; an odd count gets a 0 in front. */
export function fromHex(text: string): Uint8Array | null {
    if (!/^[0-9a-fA-F]+$/.test(text)) return null;
    const digits = text.length % 2 ? "0" + text : text;
    const bytes = new Uint8Array(digits.length / 2);
    for (let at = 0; at < bytes.length; at++) bytes[at] = parseInt(digits.slice(at * 2, at * 2 + 2), 16);
    return bytes;
}

/**
 * The bytes a Base64 text writes — the standard alphabet or the URL one (- and _), padded or not — or null if it is
 * not Base64.
 */
export function fromBase64(text: string): Uint8Array | null {
    const body = text.replace(/=+$/, "").replace(/-/g, "+").replace(/_/g, "/");
    if (!/^[A-Za-z0-9+/]*$/.test(body) || body.length % 4 === 1 || text.length - body.length > 2) return null;
    const bytes = new Uint8Array(Math.floor((body.length * 3) / 4));
    let bits = 0;
    let count = 0;
    let at = 0;
    for (const letter of body) {
        bits = (bits << 6) | BASE64.indexOf(letter);
        count += 6;
        if (count >= 8) {
            count -= 8;
            bytes[at++] = (bits >> count) & 0xff;
        }
    }
    return bytes;
}
