import { describe, expect, it } from "vitest";
import {
    ALGORITHMS,
    computable,
    DEFAULT_PREFERENCES,
    Hashing,
    hashRequest,
    inOrder,
    Keeping,
    labelKey,
    labelled,
    type HashRequest,
    type Preferences,
    type PreferencesStore,
} from "$domain";

describe("the algorithms", () => {
    it("have ids and names each once", () => {
        expect(new Set(ALGORITHMS.map((each) => each.id)).size).toBe(ALGORITHMS.length);
        expect(new Set(ALGORITHMS.map((each) => each.name)).size).toBe(ALGORITHMS.length);
    });

    it("know their own names as labels", () => {
        for (const each of ALGORITHMS) expect(labelled(each.name)).toContain(each.id);
    });

    it("keep labels as labelKey writes them", () => {
        for (const each of ALGORITHMS) for (const label of each.labels) expect(labelKey(label)).toBe(label);
    });

    it("take a key as HMAC only when cryptographic", () => {
        for (const each of ALGORITHMS) if (each.hmac) expect(each.kind).toBe("cryptographic");
        expect(ALGORITHMS.filter((each) => each.kind === "cryptographic" && !each.hmac).map((each) => each.id)).toEqual(
            ["shake128", "shake256"],
        );
    });

    it("put ids in the order shown, each once, unknown ones left out", () => {
        expect(inOrder(["sha256", "md5", "nothing", "sha256"])).toEqual(["md5", "sha256"]);
    });
});

describe("hashRequest", () => {
    const settings = { algorithms: ["sha256", "crc32", "md5"] as const, lineEnding: "crlf" as const, key: "" };

    it("asks for a text's bytes as the domain writes them, the algorithms in order", () => {
        expect(hashRequest({ kind: "text", text: "a\nb" }, settings)).toEqual({
            source: { kind: "bytes", bytes: new TextEncoder().encode("a\r\nb") },
            algorithms: ["md5", "sha256", "crc32"],
            key: null,
        });
    });

    it("passes a file on as it is", () => {
        const file = { name: "a.iso" };
        expect(hashRequest({ kind: "file", file }, settings).source).toEqual({ kind: "file", file });
    });

    it("with a key, asks HMAC of the algorithms that take one", () => {
        const request = hashRequest({ kind: "text", text: "" }, { ...settings, key: "시크릿" });
        expect(request.algorithms).toEqual(["md5", "sha256"]);
        expect(request.key).toEqual(new TextEncoder().encode("시크릿"));
        expect(computable({ algorithms: ["crc32", "xxh64", "shake128"], key: "k" })).toEqual([]);
    });
});

describe("Hashing", () => {
    it("asks the port, with progress passed on", () => {
        const asked: HashRequest<string>[] = [];
        const heard: number[] = [];
        let closed = 0;
        const hashing = new Hashing<string>({
            start(request, progress) {
                asked.push(request);
                progress(1, 2);
                return { outcome: Promise.resolve({ kind: "cancelled" }), cancel() {} };
            },
            close() {
                closed += 1;
            },
        });
        hashing.start({ kind: "file", file: "f" }, { algorithms: ["md5"], lineEnding: "lf", key: "" }, (done) =>
            heard.push(done),
        );
        expect(asked).toEqual([{ source: { kind: "file", file: "f" }, algorithms: ["md5"], key: null }]);
        expect(heard).toEqual([1]);
        hashing.close();
        expect(closed).toBe(1);
    });
});

describe("Keeping", () => {
    const store = (kept: Preferences | null) => {
        const saved: Preferences[] = [];
        const listeners: ((preferences: Preferences | null) => void)[] = [];
        const port: PreferencesStore = {
            load: () => kept,
            save: (preferences) => void saved.push(preferences),
            watch: (listener) => {
                listeners.push(listener);
                return () => {};
            },
        };
        return { port, saved, listeners };
    };

    it("gives the defaults when nothing was kept", () => {
        expect(new Keeping(store(null).port).load()).toEqual(DEFAULT_PREFERENCES);
    });

    it("puts kept algorithms in order and falls back to the defaults for none", () => {
        const kept = { ...DEFAULT_PREFERENCES, algorithms: ["sha256", "md5"] as const };
        expect(new Keeping(store(kept).port).load().algorithms).toEqual(["md5", "sha256"]);
        expect(new Keeping(store({ ...kept, algorithms: [] }).port).load()).toEqual({
            ...kept,
            algorithms: DEFAULT_PREFERENCES.algorithms,
        });
    });

    it("saves in order and hears another tab", () => {
        const { port, saved, listeners } = store(null);
        const keeping = new Keeping(port);
        keeping.save({ ...DEFAULT_PREFERENCES, algorithms: ["sha512", "sha1"] });
        expect(saved[0]?.algorithms).toEqual(["sha1", "sha512"]);
        const heard: Preferences[] = [];
        keeping.watch((preferences) => heard.push(preferences));
        listeners[0]?.(null);
        expect(heard).toEqual([DEFAULT_PREFERENCES]);
    });
});
