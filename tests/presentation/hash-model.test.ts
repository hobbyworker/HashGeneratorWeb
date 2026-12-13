import { describe, expect, it } from "vitest";
import { ALGORITHMS, DEFAULT_PREFERENCES, hex, type AlgorithmId, type HashRequest, type Preferences } from "$domain";
import { BOX_HOLDS_UP_TO, fitsTheBox, HashModel, sizeClass } from "$presentation";
import { fake, flush, setUp, type FakeFile } from "../support/fakes";

const valueOf = (id: AlgorithmId, salt = 0): string => hex(fake(id, salt));
const bytesOf = (request: HashRequest<FakeFile>): string =>
    request.source.kind === "bytes" ? new TextDecoder().decode(request.source.bytes) : request.source.file.name;
const states = (model: HashModel<FakeFile>): string[] => model.view.rows.map((row) => `${row.id}:${row.state}`);

describe("HashModel — what is hashed", () => {
    it("starts with nothing to hash, the kept algorithms, and every algorithm to choose from", () => {
        const { model, hasher } = setUp();
        expect(model.view.phase).toBe("empty");
        expect(model.view.input).toBe("text");
        expect(states(model)).toEqual(["md5:none", "sha1:none", "sha256:none", "sha512:none"]);
        expect(model.view.choices.map((each) => each.id)).toEqual(ALGORITHMS.map((each) => each.id));
        expect(model.view.choices.filter((each) => each.on).map((each) => each.id)).toEqual([
            "md5",
            "sha1",
            "sha256",
            "sha512",
        ]);
        expect(model.view.check).toBeNull();
        expect(model.view.canCopyAll).toBe(false);
        expect(hasher.started).toHaveLength(0);
    });

    it("reads what was kept", () => {
        const kept: Preferences = {
            algorithms: ["sha3-256", "blake3"],
            notation: { uppercase: true, base64: false },
            lineEnding: "crlf",
        };
        const { model } = setUp(kept);
        expect(model.view.rows.map((row) => row.id)).toEqual(["sha3-256", "blake3"]);
        expect(model.view.notation).toEqual({ uppercase: true, base64: false });
        expect(model.view.lineEnding).toBe("crlf");
    });

    it("hashes a text with the algorithms on, and shows the values", async () => {
        const { model, hasher } = setUp();
        model.setText("abc");
        expect(model.view.phase).toBe("hashing");
        expect(states(model)).toEqual(["md5:pending", "sha1:pending", "sha256:pending", "sha512:pending"]);
        expect(hasher.last.request.algorithms).toEqual(["md5", "sha1", "sha256", "sha512"]);
        expect(hasher.last.request.key).toBeNull();
        expect(bytesOf(hasher.last.request)).toBe("abc");
        await hasher.done();
        expect(model.view.phase).toBe("done");
        expect(model.view.rows.map((row) => row.value)).toEqual([
            valueOf("md5"),
            valueOf("sha1"),
            valueOf("sha256"),
            valueOf("sha512"),
        ]);
        expect(model.view.canCopyAll).toBe(true);
    });

    it("hashes nothing for an empty text, and stops what was under way", async () => {
        const { model, hasher } = setUp();
        model.setText("a");
        const first = hasher.last;
        model.setText("");
        expect(first.cancelled).toBe(true);
        expect(model.view.phase).toBe("empty");
        expect(states(model)).toEqual(["md5:none", "sha1:none", "sha256:none", "sha512:none"]);
        await flush();
        expect(model.view.phase).toBe("empty");
        expect(hasher.started).toHaveLength(1);
    });

    it("hashes a space — only an empty text is nothing", () => {
        const { model, hasher } = setUp();
        model.setText(" ");
        expect(hasher.started).toHaveLength(1);
    });

    it("lets go of a job a newer one overtook", async () => {
        const { model, hasher } = setUp();
        model.setText("a");
        const first = hasher.last;
        model.setText("ab");
        expect(first.cancelled).toBe(true);
        // The older job's values come late: they are not shown.
        first.finish({ kind: "done", digests: new Map([["md5", fake("md5", 9)]]) });
        await flush();
        expect(model.view.phase).toBe("hashing");
        await hasher.done(1);
        expect(model.view.rows[0]!.value).toBe(valueOf("md5", 1));
    });

    it("keeps the values before on screen a moment while new ones come, but does not copy them", async () => {
        const { model, hasher, timers, clipboard } = setUp();
        model.setText("a");
        await hasher.done(1);
        model.setText("ab");
        expect(states(model)).toEqual(["md5:stale", "sha1:stale", "sha256:stale", "sha512:stale"]);
        expect(model.view.rows[0]!.value).toBe(valueOf("md5", 1));
        expect(model.view.canCopyAll).toBe(false);
        model.copy("md5");
        model.copyAll();
        expect(clipboard.texts).toEqual([]);
        timers.advance(149);
        expect(model.view.rows[0]!.state).toBe("stale");
        timers.advance(1);
        expect(states(model)).toEqual(["md5:pending", "sha1:pending", "sha256:pending", "sha512:pending"]);
        expect(model.view.rows[0]!.value).toBe("");
        await hasher.done(2);
        expect(model.view.rows[0]!.value).toBe(valueOf("md5", 2));
    });

    it("takes the new values in place of the old at once when they come within the moment", async () => {
        const { model, hasher } = setUp();
        model.setText("a");
        await hasher.done(1);
        model.setText("ab");
        await hasher.done(2);
        expect(states(model)).toEqual(["md5:value", "sha1:value", "sha256:value", "sha512:value"]);
        expect(model.view.rows[0]!.value).toBe(valueOf("md5", 2));
    });

    it("hashes a file in place of the text, and goes back to the text when it is taken away", async () => {
        const { model, hasher } = setUp();
        model.setText("abc");
        await hasher.done(1);
        const file = { name: "disk.iso", size: 5 };
        model.chooseFile(file);
        expect(model.view.input).toBe("file");
        expect(model.view.file).toEqual({ name: "disk.iso", size: 5 });
        expect(model.view.text).toBe("abc");
        expect(hasher.last.request.source).toEqual({ kind: "file", file });
        await hasher.done(2);
        expect(model.view.rows[0]!.value).toBe(valueOf("md5", 2));
        model.clearFile();
        expect(model.view.input).toBe("text");
        expect(model.view.file).toBeNull();
        expect(bytesOf(hasher.last.request)).toBe("abc");
    });

    it("a text typed takes the place of the file", () => {
        const { model, hasher } = setUp();
        model.chooseFile({ name: "a.bin", size: 1 });
        model.setText("x");
        expect(model.view.input).toBe("text");
        expect(bytesOf(hasher.last.request)).toBe("x");
    });

    it("ends a text's lines as chosen, and keeps the choice", async () => {
        const { model, hasher, store, events } = setUp();
        model.setText("a\nb");
        await hasher.done();
        expect(bytesOf(hasher.last.request)).toBe("a\nb");
        model.setLineEnding("crlf");
        expect(bytesOf(hasher.last.request)).toBe("a\r\nb");
        expect(hasher.started).toHaveLength(2);
        expect(store.kept?.lineEnding).toBe("crlf");
        expect(events).toContainEqual({ type: "option", option: "crlf", checked: "true" });
    });

    it("holds a text too long for the text box aside, by its size as hashed — and hashes it all the same", () => {
        const { model, hasher } = setUp();
        const short = "é".repeat(BOX_HOLDS_UP_TO);
        model.setText(short);
        expect(model.view.longText).toBeNull();
        const long = `${short}\n`;
        model.setText(long);
        expect(model.view.input).toBe("text");
        expect(model.view.longText).toEqual({ size: 2 * BOX_HOLDS_UP_TO + 1 });
        expect(bytesOf(hasher.last.request)).toBe(long);
        model.setLineEnding("crlf");
        expect(model.view.longText).toEqual({ size: 2 * BOX_HOLDS_UP_TO + 2 });
        model.setText("");
        expect(model.view.longText).toBeNull();
    });

    it("fits a text in the box up to its limit", () => {
        expect(fitsTheBox("")).toBe(true);
        expect(fitsTheBox("a".repeat(BOX_HOLDS_UP_TO))).toBe(true);
        expect(fitsTheBox("a".repeat(BOX_HOLDS_UP_TO + 1))).toBe(false);
    });

    it("does not hash a file again for the line ending — a file is hashed as it is", async () => {
        const { model, hasher } = setUp();
        model.chooseFile({ name: "a.txt", size: 3 });
        await hasher.done();
        model.setLineEnding("crlf");
        expect(hasher.started).toHaveLength(1);
        expect(model.view.lineEnding).toBe("crlf");
        expect(model.view.phase).toBe("done");
    });
});

describe("HashModel — how values are written", () => {
    it("writes values in capitals or Base64 without hashing again, and keeps the choice", async () => {
        const { model, hasher, store, events } = setUp();
        model.setText("abc");
        await hasher.done(0x0a);
        const md5 = fake("md5", 0x0a);
        model.setUppercase(true);
        expect(model.view.rows[0]!.value).toBe(hex(md5).toUpperCase());
        model.setBase64(true);
        expect(model.view.rows[0]!.value).toBe(Buffer.from(md5).toString("base64"));
        expect(hasher.started).toHaveLength(1);
        expect(store.kept?.notation).toEqual({ uppercase: true, base64: true });
        expect(events).toEqual([
            { type: "option", option: "uppercase", checked: "true" },
            { type: "option", option: "base64", checked: "true" },
        ]);
    });
});

describe("HashModel — what the options apply to", () => {
    it("writes capitals only in hexadecimal: Base64 has its own letters", () => {
        const { model } = setUp();
        expect(model.view.canUppercase).toBe(true);
        model.setBase64(true);
        expect(model.view.canUppercase).toBe(false);
        model.setBase64(false);
        expect(model.view.canUppercase).toBe(true);
    });

    it("ends lines as chosen only in a text: a file is hashed as it is", () => {
        const { model } = setUp();
        expect(model.view.lineEndingApplies).toBe(true);
        model.chooseFile({ name: "a.txt", size: 3 });
        expect(model.view.lineEndingApplies).toBe(false);
        model.clearFile();
        expect(model.view.lineEndingApplies).toBe(true);
    });
});

describe("HashModel — algorithms", () => {
    it("hashes only the algorithm turned on, and keeps the choice in order", async () => {
        const { model, hasher, store, events } = setUp();
        model.setText("abc");
        await hasher.done();
        model.toggle("crc32", true);
        expect(hasher.last.request.algorithms).toEqual(["crc32"]);
        expect(states(model)).toEqual(["md5:value", "sha1:value", "sha256:value", "sha512:value", "crc32:pending"]);
        await hasher.done();
        expect(model.view.rows.at(-1)!.value).toBe(valueOf("crc32"));
        model.toggle("sha3-256", true);
        expect(store.kept?.algorithms).toEqual(["md5", "sha1", "sha256", "sha512", "sha3-256", "crc32"]);
        expect(events).toContainEqual({ type: "algorithm", algorithm: "crc32", action: "on", count: 5 });
    });

    it("hashes nothing for an algorithm turned off — the row goes", async () => {
        const { model, hasher, events } = setUp();
        model.setText("abc");
        await hasher.done();
        model.toggle("sha1", false);
        expect(hasher.started).toHaveLength(1);
        expect(model.view.rows.map((row) => row.id)).toEqual(["md5", "sha256", "sha512"]);
        expect(events).toContainEqual({ type: "algorithm", algorithm: "sha1", action: "off", count: 3 });
        // On again: its value is still known.
        model.toggle("sha1", true);
        expect(hasher.started).toHaveLength(1);
        expect(model.view.rows[1]!.state).toBe("value");
    });

    it("starts over with everything missing when one is turned on during the hashing", () => {
        const { model, hasher } = setUp();
        model.chooseFile({ name: "big.iso", size: 10 });
        const first = hasher.last;
        model.toggle("blake3", true);
        expect(first.cancelled).toBe(true);
        expect(hasher.last.request.algorithms).toEqual(["md5", "sha1", "sha256", "sha512", "blake3"]);
    });

    it("does not start over for one turned off and on again during the hashing", () => {
        const { model, hasher } = setUp();
        model.chooseFile({ name: "big.iso", size: 10 });
        model.toggle("sha1", false);
        model.toggle("sha1", true);
        expect(hasher.started).toHaveLength(1);
    });

    it("never turns the last one off", () => {
        const { model, events } = setUp({ ...DEFAULT_PREFERENCES, algorithms: ["sha256"] });
        expect(model.view.choices.find((each) => each.id === "sha256")?.last).toBe(true);
        model.toggle("sha256", false);
        expect(model.view.rows.map((row) => row.id)).toEqual(["sha256"]);
        expect(events).toEqual([]);
    });

    it("counts the algorithms left off, to turn on", () => {
        const { model } = setUp();
        expect(model.view.more).toBe(ALGORITHMS.length - 4);
        model.toggle("blake3", true);
        expect(model.view.more).toBe(ALGORITHMS.length - 5);
        const { model: all } = setUp({ ...DEFAULT_PREFERENCES, algorithms: ALGORITHMS.map((each) => each.id) });
        expect(all.view.more).toBe(0);
    });

    it("goes back to the algorithms on at first", async () => {
        const { model, hasher, store } = setUp({ ...DEFAULT_PREFERENCES, algorithms: ["crc32"] });
        model.setText("abc");
        await hasher.done();
        model.resetAlgorithms();
        expect(store.kept?.algorithms).toEqual(["md5", "sha1", "sha256", "sha512"]);
        expect(hasher.last.request.algorithms).toEqual(["md5", "sha1", "sha256", "sha512"]);
    });

    it("does not hash for algorithms turned on while nothing is hashed, or after a stop", () => {
        const { model, hasher } = setUp();
        model.toggle("md4", true);
        expect(hasher.started).toHaveLength(0);
        model.chooseFile({ name: "a", size: 1 });
        model.cancel();
        model.toggle("md2", true);
        expect(hasher.started).toHaveLength(1);
        expect(states(model)).toContain("md2:none");
    });

    it("follows algorithms and options saved in another tab", async () => {
        const { model, hasher, store } = setUp();
        model.setText("a\nb");
        await hasher.done();
        store.listener!({ ...DEFAULT_PREFERENCES, algorithms: ["md5", "crc32"] });
        expect(model.view.rows.map((row) => row.id)).toEqual(["md5", "crc32"]);
        expect(hasher.last.request.algorithms).toEqual(["crc32"]);
        await hasher.done();
        store.listener!({ ...DEFAULT_PREFERENCES, algorithms: ["md5", "crc32"], lineEnding: "crlf" });
        expect(bytesOf(hasher.last.request)).toBe("a\r\nb");
        expect(hasher.last.request.algorithms).toEqual(["md5", "crc32"]);
        // Nothing kept there any more — the defaults.
        store.listener!(null);
        expect(model.view.rows.map((row) => row.id)).toEqual(["md5", "sha1", "sha256", "sha512"]);
    });
});

describe("HashModel — HMAC", () => {
    it("hashes with the key, only the algorithms that have an HMAC", async () => {
        const { model, hasher } = setUp({ ...DEFAULT_PREFERENCES, algorithms: ["sha256", "crc32", "xxh64"] });
        model.setText("abc");
        await hasher.done(1);
        model.setKey("secret");
        expect(hasher.last.request.algorithms).toEqual(["sha256"]);
        expect(hasher.last.request.key).toEqual(new TextEncoder().encode("secret"));
        expect(states(model)).toEqual(["sha256:stale", "crc32:no-hmac", "xxh64:no-hmac"]);
        await hasher.done(2);
        expect(states(model)).toEqual(["sha256:value", "crc32:no-hmac", "xxh64:no-hmac"]);
        expect(model.view.rows[0]!.value).toBe(valueOf("sha256", 2));
        expect(model.view.key).toBe("secret");
        // Without the key, plain hashes again.
        model.setKey("");
        expect(hasher.last.request.key).toBeNull();
        expect(hasher.last.request.algorithms).toEqual(["sha256", "crc32", "xxh64"]);
    });

    it("is done at once when no algorithm on has an HMAC", () => {
        const { model, hasher } = setUp({ ...DEFAULT_PREFERENCES, algorithms: ["crc32"] });
        model.setKey("k");
        model.setText("abc");
        expect(hasher.started).toHaveLength(0);
        expect(model.view.phase).toBe("done");
        expect(states(model)).toEqual(["crc32:no-hmac"]);
    });

    it("marks the algorithms without an HMAC to choose from only while a key is given", () => {
        const { model } = setUp();
        const without = () => model.view.choices.filter((choice) => choice.noHmac).map((choice) => choice.id);
        expect(without()).toEqual([]);
        model.setKey("k");
        expect(without()).toEqual(ALGORITHMS.filter((each) => !each.hmac).map((each) => each.id));
        expect(without()).toContain("crc32");
        expect(without()).not.toContain("sha256");
        model.setKey("");
        expect(without()).toEqual([]);
    });

    it("never keeps the key", () => {
        const { model, store } = setUp();
        model.setKey("secret");
        model.setUppercase(true);
        expect(JSON.stringify(store.kept)).not.toContain("secret");
    });
});

describe("HashModel — progress, stopping, failing", () => {
    it("shows how far a big input has come, in whole percents", () => {
        const { model, hasher } = setUp();
        const seen: (number | null)[] = [];
        model.subscribe((view) => seen.push(view.progress));
        model.chooseFile({ name: "big.iso", size: 100 * 1024 * 1024 });
        const total = 100 * 1024 * 1024;
        hasher.last.progress(0, total);
        hasher.last.progress(4 * 1024 * 1024, total);
        hasher.last.progress(4 * 1024 * 1024 + 1, total);
        hasher.last.progress(50 * 1024 * 1024, total);
        expect(model.view.progress).toBe(50);
        expect(seen).toEqual([null, null, 0, 4, 50]);
    });

    it("does not show progress for something hashed in a moment", () => {
        const { model, hasher } = setUp();
        model.chooseFile({ name: "small.txt", size: 1000 });
        hasher.last.progress(500, 1000);
        expect(model.view.progress).toBeNull();
    });

    it("stops, says so, and hashes again on asking", async () => {
        const { model, hasher, events } = setUp();
        model.chooseFile({ name: "big.iso", size: 10 });
        const first = hasher.last;
        model.cancel();
        expect(first.cancelled).toBe(true);
        expect(model.view.phase).toBe("cancelled");
        expect(states(model)).toEqual(["md5:none", "sha1:none", "sha256:none", "sha512:none"]);
        expect(events).toEqual([{ type: "cancel", method: "file" }]);
        await flush();
        expect(model.view.phase).toBe("cancelled");
        model.retry();
        expect(hasher.started).toHaveLength(2);
        await hasher.done();
        expect(model.view.phase).toBe("done");
    });

    it("can be stopped only while a big input is hashed, and tried again only after a stop or a failure", async () => {
        const { model, hasher } = setUp();
        const can = () => [model.view.canCancel, model.view.canRetry];
        expect(can()).toEqual([false, false]);
        // Hashed in a moment: nothing to stop.
        model.setText("abc");
        expect(can()).toEqual([false, false]);
        await hasher.done();
        expect(can()).toEqual([false, false]);
        const total = 100 * 1024 * 1024;
        model.chooseFile({ name: "big.iso", size: total });
        expect(can()).toEqual([false, false]);
        hasher.last.progress(50 * 1024 * 1024, total);
        expect(can()).toEqual([true, false]);
        model.cancel();
        expect(can()).toEqual([false, true]);
        model.retry();
        expect(can()).toEqual([false, false]);
        hasher.last.finish({ kind: "failed", reason: "unreadable" });
        await flush();
        expect(can()).toEqual([false, true]);
    });

    it("has nothing to stop when nothing is hashed", () => {
        const { model, events } = setUp();
        model.cancel();
        expect(events).toEqual([]);
        expect(model.view.phase).toBe("empty");
    });

    it("says why the hashing failed, and tries again on asking", async () => {
        const { model, hasher } = setUp();
        model.chooseFile({ name: "gone.iso", size: 10 });
        hasher.last.finish({ kind: "failed", reason: "unreadable" });
        await flush();
        expect(model.view.phase).toBe("failed");
        expect(model.view.failure).toBe("unreadable");
        expect(states(model)).toEqual(["md5:none", "sha1:none", "sha256:none", "sha512:none"]);
        model.retry();
        expect(model.view.failure).toBeNull();
        expect(model.view.phase).toBe("hashing");
    });

    it("shows a stop from the hasher's side as stopped", async () => {
        const { model, hasher } = setUp();
        model.setText("abc");
        hasher.last.finish({ kind: "cancelled" });
        await flush();
        expect(model.view.phase).toBe("cancelled");
    });

    it("stops everything when let go", async () => {
        const { model, hasher, store, timers } = setUp();
        const seen: string[] = [];
        model.subscribe((view) => seen.push(view.phase));
        model.setText("abc");
        model.dispose();
        expect(hasher.last.cancelled).toBe(true);
        expect(hasher.closed).toBe(true);
        expect(store.listener).toBeNull();
        await hasher.done();
        timers.advance(10_000);
        expect(seen).toEqual(["empty", "hashing"]);
    });
});

describe("HashModel — copying", () => {
    it("copies a value as written, inside the press, and says so a moment", async () => {
        const { model, hasher, clipboard, timers, events } = setUp();
        model.setText("abc");
        await hasher.done();
        model.setUppercase(true);
        model.copy("sha1");
        expect(clipboard.texts).toEqual([valueOf("sha1").toUpperCase()]);
        await flush();
        expect(model.view.rows[1]!.copied).toBe(true);
        expect(events).toContainEqual({ type: "copy", algorithm: "sha1" });
        timers.advance(2000);
        expect(model.view.rows[1]!.copied).toBe(false);
    });

    it("copies every value, a line each", async () => {
        const { model, hasher, clipboard, events } = setUp({
            ...DEFAULT_PREFERENCES,
            algorithms: ["md5", "crc32"],
        });
        model.setText("abc");
        await hasher.done();
        model.copyAll();
        expect(clipboard.texts).toEqual([`MD5: ${valueOf("md5")}\nCRC-32: ${valueOf("crc32")}`]);
        await flush();
        expect(model.view.copiedAll).toBe(true);
        expect(events).toContainEqual({ type: "copy", algorithm: "all" });
    });

    it("leaves out the algorithms without an HMAC when copying every value", async () => {
        const { model, hasher, clipboard } = setUp({ ...DEFAULT_PREFERENCES, algorithms: ["md5", "crc32"] });
        model.setKey("k");
        model.setText("abc");
        await hasher.done();
        model.copyAll();
        expect(clipboard.texts).toEqual([`MD5: ${valueOf("md5")}`]);
    });

    it("says the browser refused, a moment, and counts nothing", async () => {
        const { model, hasher, clipboard, timers, events } = setUp();
        clipboard.allow = false;
        model.setText("abc");
        await hasher.done();
        model.copy("md5");
        await flush();
        expect(model.view.copyFailed).toBe(true);
        expect(model.view.rows[0]!.copied).toBe(false);
        expect(events.filter((event) => event.type === "copy")).toEqual([]);
        timers.advance(2000);
        expect(model.view.copyFailed).toBe(false);
    });

    it("can copy a row only while it shows a value of what is there now", async () => {
        const { model, hasher, timers } = setUp({ ...DEFAULT_PREFERENCES, algorithms: ["sha256", "crc32"] });
        const can = () => model.view.rows.map((row) => row.canCopy);
        expect([can(), model.view.canCopyAll]).toEqual([[false, false], false]);
        model.setText("abc");
        await hasher.done();
        expect([can(), model.view.canCopyAll]).toEqual([[true, true], true]);
        // The values before stay a moment, greyed: they are not what is typed now.
        model.setText("abcd");
        expect([can(), model.view.canCopyAll]).toEqual([[false, false], false]);
        timers.advance(10_000);
        await hasher.done(1);
        // With a key the checksum has no value; the hash has.
        model.setKey("k");
        await hasher.done(2);
        expect([can(), model.view.canCopyAll]).toEqual([[true, false], true]);
    });

    it("copies nothing while there is no value", () => {
        const { model, clipboard } = setUp();
        model.copy("md5");
        model.copyAll();
        model.setText("abc");
        model.copy("md5");
        model.copy("crc32");
        expect(clipboard.texts).toEqual([]);
    });
});

describe("HashModel — comparing a pasted value", () => {
    it("finds the algorithm it is the value of", async () => {
        const { model, hasher } = setUp();
        model.setText("abc");
        await hasher.done();
        model.setExpected(`  ${valueOf("sha256").toUpperCase()}  file.iso`);
        expect(model.view.check).toEqual({ kind: "match", algorithms: ["sha256"] });
        expect(model.view.rows.map((row) => row.matched)).toEqual([false, false, true, false]);
        expect(model.view.expected).toBe(`  ${valueOf("sha256").toUpperCase()}  file.iso`);
    });

    it("says it differs from the values of its length", async () => {
        const { model, hasher } = setUp();
        model.setText("abc");
        await hasher.done();
        model.setExpected("ab".repeat(32));
        expect(model.view.check).toEqual({ kind: "mismatch", algorithms: ["sha256"] });
        expect(model.view.rows.some((row) => row.matched)).toBe(false);
    });

    it("waits for the hashing before it says anything but a match", async () => {
        const { model, hasher } = setUp();
        model.setExpected("ab".repeat(32));
        expect(model.view.check).toEqual({ kind: "waiting" });
        model.setText("abc");
        expect(model.view.check).toEqual({ kind: "waiting" });
        await hasher.done();
        expect(model.view.check).toEqual({ kind: "mismatch", algorithms: ["sha256"] });
        // After a stop, nothing more is said.
        model.setText("abcd");
        model.cancel();
        expect(model.view.check).toEqual({ kind: "waiting" });
    });

    it("finds a match in the values already known while more are hashed", async () => {
        const { model, hasher } = setUp();
        model.setText("abc");
        await hasher.done();
        model.toggle("sha3-256", true);
        model.setExpected(valueOf("md5"));
        expect(model.view.phase).toBe("hashing");
        expect(model.view.check).toEqual({ kind: "match", algorithms: ["md5"] });
    });

    it("names the algorithms it could be that are off, and hashes them when turned on", async () => {
        const { model, hasher } = setUp();
        model.setText("abc");
        await hasher.done();
        model.setExpected(`SHA3-256 (file) = ${valueOf("sha3-256")}`);
        expect(model.view.check).toEqual({ kind: "not-computed", algorithms: ["sha3-256"] });
        model.turnOn(["sha3-256"]);
        expect(hasher.last.request.algorithms).toEqual(["sha3-256"]);
        await hasher.done();
        expect(model.view.check).toEqual({ kind: "match", algorithms: ["sha3-256"] });
    });

    it("offers to turn algorithms on only when the value could be one that is off", async () => {
        const { model, hasher } = setUp();
        expect(model.view.offered).toEqual([]);
        model.setText("abc");
        await hasher.done();
        model.setExpected(valueOf("md5"));
        expect(model.view.offered).toEqual([]);
        model.setExpected("00".repeat(16));
        expect(model.view.check?.kind).toBe("mismatch");
        expect(model.view.offered).toEqual([]);
        model.setExpected("ab".repeat(4));
        expect(model.view.offered).toEqual(["crc32", "crc32c", "adler32", "xxh32"]);
        model.setExpected("");
        expect(model.view.offered).toEqual([]);
    });

    it("names every algorithm of its length when it has no label", async () => {
        const { model, hasher } = setUp();
        model.setText("abc");
        await hasher.done();
        model.setExpected("ab".repeat(4));
        expect(model.view.check).toEqual({ kind: "not-computed", algorithms: ["crc32", "crc32c", "adler32", "xxh32"] });
    });

    it("says the algorithms of its length have no HMAC when they are on and a key is given", async () => {
        const { model, hasher } = setUp({ ...DEFAULT_PREFERENCES, algorithms: ["md5", "crc32"] });
        model.setKey("k");
        model.setText("abc");
        await hasher.done();
        model.setExpected("CRC32: abcd0123");
        expect(model.view.check).toEqual({ kind: "no-hmac", algorithms: ["crc32"] });
    });

    it("says when nothing in the text is a hash value, or no algorithm gives one that long", () => {
        const { model } = setUp();
        model.setExpected("hello there");
        expect(model.view.check).toEqual({ kind: "unreadable" });
        model.setExpected("ab".repeat(10));
        expect(model.view.check).toEqual({ kind: "unknown-length", bits: 80 });
        model.setExpected("   ");
        expect(model.view.check).toBeNull();
    });
});

describe("HashModel — what is counted", () => {
    it("counts a text once it stayed the same a moment, and each text once", async () => {
        const { model, hasher, timers, events } = setUp();
        model.setText("ab");
        await hasher.done();
        timers.advance(1000);
        model.setText("abc");
        await hasher.done();
        timers.advance(1499);
        expect(events).toEqual([]);
        timers.advance(1);
        expect(events).toEqual([{ type: "hash", method: "text", count: 4, hmac: "false" }]);
        // A choice that hashes no more does not count the same text again.
        model.toggle("sha1", false);
        model.toggle("sha1", true);
        timers.advance(5000);
        expect(events.filter((event) => event.type === "hash")).toHaveLength(1);
        // With a key it is another hash.
        model.setKey("k");
        await hasher.done();
        timers.advance(1500);
        expect(events.at(-1)).toEqual({ type: "hash", method: "text", count: 4, hmac: "true" });
    });

    it("counts nothing when no value is shown — a key, and only algorithms without an HMAC on", async () => {
        const { model, hasher, timers, events } = setUp({ ...DEFAULT_PREFERENCES, algorithms: ["crc32", "xxh64"] });
        model.setKey("k");
        model.setText("abc");
        expect(model.view.phase).toBe("done");
        timers.advance(5000);
        model.chooseFile({ name: "a.bin", size: 10 });
        await flush();
        timers.advance(5000);
        expect(events.filter((event) => event.type === "hash")).toEqual([]);
        // The same text counts once values are shown for it.
        model.clearFile();
        model.setKey("");
        await hasher.done();
        timers.advance(5000);
        expect(events.filter((event) => event.type === "hash")).toEqual([
            { type: "hash", method: "text", count: 2, hmac: "false" },
        ]);
    });

    it("counts a file at once, with how big it is", async () => {
        const { model, hasher, events } = setUp();
        model.chooseFile({ name: "disk.iso", size: 3 * 1024 * 1024 * 1024 });
        await hasher.done();
        expect(events).toEqual([{ type: "hash", method: "file", count: 4, hmac: "false", size: "1gb_or_more" }]);
    });

    it("counts nothing stopped or failed", async () => {
        const { model, hasher, timers, events } = setUp();
        model.chooseFile({ name: "a", size: 1 });
        hasher.last.finish({ kind: "failed", reason: "engine" });
        await flush();
        model.setText("abc");
        model.cancel();
        timers.advance(5000);
        expect(events).toEqual([{ type: "cancel", method: "text" }]);
    });

    it("counts what comparing says once the pasted value stayed the same a moment", async () => {
        const { model, hasher, timers, events } = setUp();
        model.setText("abc");
        await hasher.done();
        timers.advance(1500);
        events.length = 0;
        model.setExpected(valueOf("sha1").slice(0, 10));
        timers.advance(1000);
        model.setExpected(valueOf("sha1"));
        timers.advance(1499);
        expect(events).toEqual([]);
        timers.advance(1);
        expect(events).toEqual([{ type: "verify", result: "match", algorithm: "sha1" }]);
    });

    it("counts what comparing says when the hashing is done after the value was pasted", async () => {
        const { model, hasher, timers, events } = setUp();
        model.setExpected("ab".repeat(32));
        timers.advance(1500);
        expect(events).toEqual([]);
        model.chooseFile({ name: "a.iso", size: 10 });
        await hasher.done();
        expect(events).toContainEqual({ type: "verify", result: "mismatch" });
        // Another file, the same verdict: counted once.
        model.chooseFile({ name: "b.iso", size: 10 });
        await hasher.done();
        expect(events.filter((event) => event.type === "verify")).toHaveLength(1);
    });

    it("counts the kinds with underscores", async () => {
        const { model, hasher, timers, events } = setUp();
        model.setText("abc");
        await hasher.done();
        model.setExpected("ab".repeat(4));
        timers.advance(1500);
        model.setExpected("ab".repeat(10));
        timers.advance(1500);
        expect(events.filter((event) => event.type === "verify")).toEqual([
            { type: "verify", result: "not_computed" },
            { type: "verify", result: "unknown_length" },
        ]);
    });

    it("counts a pasted text with no value in it", () => {
        const { model, timers, events } = setUp();
        model.setExpected("not a hash");
        timers.advance(1500);
        expect(events).toEqual([{ type: "verify", result: "unreadable" }]);
    });
});

describe("sizeClass", () => {
    it("puts a size in its class", () => {
        const MIB = 1024 * 1024;
        expect(sizeClass(0)).toBe("under_1mb");
        expect(sizeClass(MIB - 1)).toBe("under_1mb");
        expect(sizeClass(MIB)).toBe("under_100mb");
        expect(sizeClass(100 * MIB)).toBe("under_1gb");
        expect(sizeClass(1024 * MIB - 1)).toBe("under_1gb");
        expect(sizeClass(1024 * MIB)).toBe("1gb_or_more");
    });
});
