import { describe, expect, it } from "vitest";
import { BrowserAddress, BrowserClipboard, BrowserTimers, PageLanguage, type LanguagePage } from "$data";

describe("BrowserClipboard", () => {
    it("says the text was copied", async () => {
        const copied: string[] = [];
        const clipboard = new BrowserClipboard({ writeText: async (text) => void copied.push(text) });
        expect(await clipboard.write("abc")).toBe(true);
        expect(copied).toEqual(["abc"]);
    });

    it("gives false, not a rejection, when the browser refuses or throws or has no clipboard", async () => {
        const refusing = new BrowserClipboard({ writeText: () => Promise.reject(new Error("NotAllowedError")) });
        const throwing = new BrowserClipboard({
            writeText: () => {
                throw new Error("SecurityError");
            },
        });
        expect(await refusing.write("a")).toBe(false);
        expect(await throwing.write("a")).toBe(false);
        expect(await new BrowserClipboard(undefined).write("a")).toBe(false);
    });

    it("asks the browser at once, inside the press", () => {
        let asked = false;
        const clipboard = new BrowserClipboard({
            writeText: () => {
                asked = true;
                return Promise.resolve();
            },
        });
        void clipboard.write("a");
        expect(asked).toBe(true);
    });
});

describe("BrowserAddress", () => {
    function at(search: string, replaceState?: () => void) {
        const calls: unknown[][] = [];
        const state = { router: 1 };
        const address = new BrowserAddress(
            { pathname: "/ko/services/hash-generator/", search, hash: "#top" },
            { state, replaceState: replaceState ?? ((...args: unknown[]) => void calls.push(args)) },
        );
        return { address, calls, state };
    }

    it("reads the tab and the algorithm the query names", () => {
        expect(at("?utm_source=x&tab=algorithms").address.read()).toEqual({ tab: "algorithms", algorithm: null });
        expect(at("?algorithm=crc32&tab=algorithms").address.read()).toEqual({ tab: "algorithms", algorithm: "crc32" });
        expect(at("?tab=algorithms&algorithm=sha999").address.read()).toEqual({
            tab: "algorithms",
            algorithm: "sha999",
        });
    });

    it("reads the hash generator's tab with no tab, or one it does not know", () => {
        for (const search of ["", "?utm_source=blog", "?tab=hash", "?tab=Algorithms", "?tab="])
            expect(at(search).address.read(), search).toEqual({ tab: "hash", algorithm: null });
        expect(at("?algorithm=sha256").address.read()).toEqual({ tab: "hash", algorithm: "sha256" });
    });

    it("writes its own two parameters, keeping every other, the path, the fragment and the page's history state", () => {
        const { address, calls, state } = at("?utm_source=x&algorithm=md5");
        address.write({ tab: "algorithms", algorithm: "sha256" });
        expect(calls).toEqual([
            [state, "", "/ko/services/hash-generator/?utm_source=x&algorithm=sha256&tab=algorithms#top"],
        ]);
        const fresh = at("?utm_source=x");
        fresh.address.write({ tab: "algorithms", algorithm: null });
        expect(fresh.calls).toEqual([
            [fresh.state, "", "/ko/services/hash-generator/?utm_source=x&tab=algorithms#top"],
        ]);
    });

    it("takes its parameters away, and leaves an address that would not change alone", () => {
        const gone = at("?tab=algorithms&algorithm=md5");
        gone.address.write({ tab: "hash", algorithm: null });
        expect(gone.calls).toEqual([[gone.state, "", "/ko/services/hash-generator/#top"]]);
        const same = at("?q=1");
        same.address.write({ tab: "hash", algorithm: null });
        expect(same.calls).toEqual([]);
    });

    it("reads back what it wrote", () => {
        let search = "?q=1";
        const location = {
            pathname: "/",
            hash: "",
            get search() {
                return search;
            },
        };
        const address = new BrowserAddress(location, {
            state: null,
            replaceState: (_state, _unused, url) =>
                void (search = url.slice(url.indexOf("?") < 0 ? url.length : url.indexOf("?"))),
        });
        for (const place of [
            { tab: "algorithms", algorithm: "blake3" },
            { tab: "algorithms", algorithm: null },
            { tab: "hash", algorithm: null },
        ] as const) {
            address.write(place);
            expect(address.read()).toEqual(place);
        }
        expect(search).toBe("?q=1");
    });

    it("leaves the address as it is when the page will not let it change", () => {
        const { address } = at("", () => {
            throw new Error("SecurityError");
        });
        expect(() => address.write({ tab: "algorithms", algorithm: null })).not.toThrow();
    });
});

describe("BrowserTimers", () => {
    it("runs after the time, and not when stopped", async () => {
        const timers = new BrowserTimers();
        const ran: string[] = [];
        timers.after(1, () => ran.push("kept"));
        const stop = timers.after(1, () => ran.push("stopped"));
        stop();
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(ran).toEqual(["kept"]);
    });
});

describe("PageLanguage", () => {
    /** An element whose nearest `lang` is `lang`. */
    const host = (lang: string | null): Element =>
        ({ closest: () => (lang === null ? null : { getAttribute: () => lang }) }) as unknown as Element;

    it("reads the nearest lang and the browser's languages", () => {
        const page = (lang: string | null): LanguagePage => ({
            host: host(lang),
            root: {} as Node,
            languages: ["ko-KR", "en"],
            observe: () => ({ disconnect() {} }),
        });
        expect(new PageLanguage(page("pt-BR")).read()).toEqual({ declared: "pt-BR", browser: ["ko-KR", "en"] });
        expect(new PageLanguage(page("")).read()).toEqual({ declared: "", browser: ["ko-KR", "en"] });
        expect(new PageLanguage(page(null)).read()).toEqual({ declared: null, browser: ["ko-KR", "en"] });
    });

    it("hears the page change its language, until stopped", () => {
        let changed: (() => void) | null = null;
        let watched: Node | null = null;
        let disconnected = false;
        const root = {} as Node;
        const language = new PageLanguage({
            host: host("ja"),
            root,
            languages: [],
            observe: (node, run) => {
                watched = node;
                changed = run;
                return {
                    disconnect: () => {
                        disconnected = true;
                    },
                };
            },
        });
        const heard: (string | null)[] = [];
        const stop = language.watch((reading) => heard.push(reading.declared));
        expect(watched).toBe(root);
        changed!();
        expect(heard).toEqual(["ja"]);
        stop();
        expect(disconnected).toBe(true);
    });
});
