import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { type AlgorithmId, judge, readExpected } from "$domain";

const digest = (algorithm: string, text = "abc") => new Uint8Array(createHash(algorithm).update(text).digest());
const sha256 = digest("sha256");
const sha256hex = Buffer.from(sha256).toString("hex");
const md5hex = Buffer.from(digest("md5")).toString("hex");

describe("readExpected", () => {
    it.each([
        [sha256hex, "bare"],
        [sha256hex.toUpperCase(), "upper case"],
        [`  ${sha256hex}\n`, "with spaces and a line break around it"],
        [sha256hex.match(/../g)!.join(" "), "a byte at a time, spaced (certutil)"],
        [sha256hex.toUpperCase().match(/../g)!.join(":"), "a byte at a time, with colons"],
        [`${sha256hex}  ubuntu-24.04.iso`, "as sha256sum prints it"],
        [`${sha256hex} *ubuntu-24.04.iso`, "as sha256sum prints it for a binary file"],
        [`Hash: ${sha256hex} (file 1 of 2)`, "inside a sentence"],
    ])("reads a value %#: %s", (text) => {
        expect(readExpected(text)).toEqual({ bytes: sha256, labels: [] });
    });

    it.each([
        [`sha256:${sha256hex}`, "with a prefix"],
        [`SHA256 (ubuntu-24.04.iso) = ${sha256hex}`, "as BSD's sha256 and sha256sum --tag print it"],
        [`SHA2-256(ubuntu-24.04.iso)= ${sha256hex}`, "as OpenSSL prints it"],
        [
            `SHA256 hash of ubuntu.iso:\r\n${sha256hex.match(/../g)!.join(" ")}\r\nCertUtil: done.`,
            "as certutil prints it",
        ],
        [`Algorithm Hash Path\n--------- ---- ----\nSHA256 ${sha256hex.toUpperCase()} C:\\a.iso`, "as Get-FileHash"],
        [`sha-256: ${sha256hex}`, "with a dash in the label"],
    ])("reads a labelled value %#: %s", (text) => {
        expect(readExpected(text)).toEqual({ bytes: sha256, labels: ["sha256"] });
    });

    it.each([
        [sha256hex.match(/.{4}/g)!.join(" "), "in groups of four digits"],
        [sha256hex.toUpperCase().match(/.{8}/g)!.join(" "), "in groups of eight digits"],
        [sha256hex.match(/.{16}/g)!.join(" "), "in groups of sixteen digits"],
        [sha256hex.toUpperCase().match(/../g)!.join("-"), "a byte at a time, with dashes"],
        [`The value is ${sha256hex}.`, "before a full stop"],
        [`\`${sha256hex}\``, "between backticks"],
        [`| ${sha256hex} |`, "in a table's cell"],
        [`{"hash":"${sha256hex}"}`, "in JSON"],
        [`0x${sha256hex}`, "after 0x"],
        [`${sha256hex} 20241213-backup.zip`, "before a name that begins with a date"],
        [`${sha256hex} abc.txt`, "before a name that begins with hexadecimal digits"],
        [`${sha256hex} 10.zip`, "before a name that begins with a number"],
        [`${sha256hex} deadbeef`, "before a shorter word of hexadecimal digits"],
        [`size 10 ${sha256hex}`, "after a number"],
        [`${md5hex} ${sha256hex}`, "after another value, one space between — the longer one"],
        [`(file-12-34-56-78.iso) = ${sha256hex}`, "after a name with bytes in it"],
        [`${sha256hex}  -`, "as sha256sum prints it for what it was piped"],
    ])("reads a value %#: %s", (text) => {
        expect(readExpected(text)).toEqual({ bytes: sha256, labels: [] });
    });

    it.each([
        ["CRC-32 352441c2", [0x35, 0x24, 0x41, 0xc2], ["crc32"]],
        ["CRC-32C 364b3fb7", [0x36, 0x4b, 0x3f, 0xb7], ["crc32c"]],
        ["Adler-32 024d0127", [0x02, 0x4d, 0x01, 0x27], ["adler32"]],
        ["CRC-64 2cd8094a1a277627", [0x2c, 0xd8, 0x09, 0x4a, 0x1a, 0x27, 0x76, 0x27], ["crc64-xz"]],
        ["CRC-32 35 24 41 c2", [0x35, 0x24, 0x41, 0xc2], ["crc32"]],
        ["CRC-32 = 35-24-41-C2", [0x35, 0x24, 0x41, 0xc2], ["crc32"]],
    ] as const)("does not take the digits of a label for the value: %s", (text, bytes, labels) => {
        expect(readExpected(text)).toEqual({ bytes: Uint8Array.from(bytes), labels });
    });

    it("reads a CRC-16 after a label with digits of its own", () => {
        const read = readExpected("CRC-16 BB3D");
        expect(read?.bytes).toEqual(Uint8Array.from([0xbb, 0x3d]));
        expect(read?.labels).toHaveLength(4);
    });

    it("does not join values of different sizes, nor ones further apart than one space", () => {
        expect(readExpected("abcd1234  ef567890")?.bytes).toEqual(Uint8Array.from([0xab, 0xcd, 0x12, 0x34]));
        expect(readExpected("abcd1234\nef567890")?.bytes).toEqual(Uint8Array.from([0xab, 0xcd, 0x12, 0x34]));
        expect(readExpected("abcd1234 ef56")?.bytes).toEqual(Uint8Array.from([0xab, 0xcd, 0x12, 0x34]));
        expect(readExpected("ab:cd-12:34 0011223344")?.bytes).toEqual(Uint8Array.from([0, 0x11, 0x22, 0x33, 0x44]));
    });

    it("does not read the digits inside a name", () => {
        expect(readExpected("20241213-backup.zip")).toBeNull();
        expect(readExpected("SHA256 (ubuntu-24.04.5678.iso)")).toBeNull();
        expect(readExpected("https://example.com/files/deadbeefcafe0123.iso")).toBeNull();
    });

    it("reads a Subresource Integrity value", () => {
        const value = digest("sha384", "alert('Hello, world.');");
        const text = `sha384-${Buffer.from(value).toString("base64")}`;
        expect(readExpected(text)).toEqual({ bytes: value, labels: ["sha384"] });
    });

    it("reads Base64 alone when its length is some algorithm's", () => {
        expect(readExpected(Buffer.from(sha256).toString("base64"))).toEqual({ bytes: sha256, labels: [] });
    });

    it("reads 0x in front of a checksum", () => {
        expect(readExpected("0x352441C2")).toEqual({ bytes: Uint8Array.from([0x35, 0x24, 0x41, 0xc2]), labels: [] });
    });

    it("reads a CRC-16 when it is all there is, and its label names every CRC-16", () => {
        expect(readExpected("bb3d")).toEqual({ bytes: Uint8Array.from([0xbb, 0x3d]), labels: [] });
        expect(readExpected("CRC16: BB3D")?.labels).toEqual([
            "crc16-arc",
            "crc16-ccitt-false",
            "crc16-modbus",
            "crc16-xmodem",
        ]);
    });

    it("does not take four hexadecimal digits inside other words for a value", () => {
        expect(readExpected("see the cafe at 12 beef street")).toBeNull();
    });

    it("takes the longest run when there are several", () => {
        expect(readExpected(`md5 ${md5hex}\nsha256 ${sha256hex}`)?.bytes).toEqual(sha256);
    });

    it("does not read a hexadecimal word inside a longer word", () => {
        expect(readExpected("deadbeefcafe0123xyz")).toBeNull();
    });

    it.each(["", "   ", "hello world", "sha256:", "not a hash at all, sorry"])("reads nothing in %j", (text) => {
        expect(readExpected(text)).toBeNull();
    });
});

describe("judge", () => {
    const computed = (...ids: AlgorithmId[]) =>
        new Map(ids.map((id) => [id, id === "sha256" ? sha256 : digest(id === "sha1" ? "sha1" : "md5")]));

    it("finds the algorithm whose value it is", () => {
        expect(judge({ bytes: sha256, labels: [] }, computed("md5", "sha256"))).toEqual({
            kind: "match",
            algorithms: ["sha256"],
        });
    });

    it("finds it even when the label names another algorithm", () => {
        expect(judge({ bytes: sha256, labels: ["sha3-256"] }, computed("sha256"))).toEqual({
            kind: "match",
            algorithms: ["sha256"],
        });
    });

    it("names the computed algorithms of its length when none gives it", () => {
        const other = new Uint8Array(32).fill(7);
        expect(judge({ bytes: other, labels: [] }, computed("md5", "sha256"))).toEqual({
            kind: "mismatch",
            algorithms: ["sha256"],
        });
    });

    it("names the algorithms its label and length fit that were not computed", () => {
        const other = new Uint8Array(48).fill(7);
        expect(judge({ bytes: other, labels: ["sha384"] }, computed("sha256"))).toEqual({
            kind: "not-computed",
            algorithms: ["sha384"],
        });
        expect(judge({ bytes: other, labels: [] }, computed("sha256"))).toEqual({
            kind: "not-computed",
            algorithms: ["sha384", "sha3-384", "keccak384"],
        });
    });

    it("leaves out a label that does not fit the length", () => {
        const other = new Uint8Array(20).fill(7);
        expect(judge({ bytes: other, labels: ["sha256"] }, computed("sha256"))).toEqual({
            kind: "not-computed",
            algorithms: ["sha1", "ripemd160"],
        });
    });

    it("says so when no algorithm gives a value that long", () => {
        expect(judge({ bytes: new Uint8Array(10), labels: [] }, computed("sha256"))).toEqual({
            kind: "unknown-length",
            bits: 80,
        });
    });
});
