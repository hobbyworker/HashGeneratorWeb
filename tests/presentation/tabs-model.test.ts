import { describe, expect, it } from "vitest";
import { ALGORITHMS, type AlgorithmId } from "$domain";
import { readPlace, TabsModel, writtenPlace, type AddressPlace, type HashEvent } from "$presentation";
import { MemoryAddress } from "../support/fakes";

const AT_HASH: AddressPlace = { tab: "hash", algorithm: null };
const at = (algorithm: string | null): AddressPlace => ({ tab: "algorithms", algorithm });

function setUp(place: AddressPlace = AT_HASH) {
    const address = new MemoryAddress(place);
    const tabs = new TabsModel(address);
    const events: HashEvent[] = [];
    tabs.onEvent((event) => events.push(event));
    return { address, tabs, events };
}

describe("the place the address keeps", () => {
    it("is the hash generator on its tab, whatever algorithm the address names", () => {
        expect(readPlace(AT_HASH)).toEqual({ tab: "hash", algorithm: null });
        expect(readPlace({ tab: "hash", algorithm: "sha256" })).toEqual({ tab: "hash", algorithm: null });
    });

    it("is the explanations, at an algorithm only if it is one that is known", () => {
        expect(readPlace(at(null))).toEqual({ tab: "algorithms", algorithm: null });
        expect(readPlace(at("sha3-256"))).toEqual({ tab: "algorithms", algorithm: "sha3-256" });
        for (const unknown of ["sha999", "SHA256", "", "constructor", "toString"])
            expect(readPlace(at(unknown)), unknown).toEqual({ tab: "algorithms", algorithm: null });
    });

    it("is written with its algorithm only on the explanations", () => {
        expect(writtenPlace({ tab: "algorithms", algorithm: "blake3" })).toEqual(at("blake3"));
        expect(writtenPlace({ tab: "algorithms", algorithm: null })).toEqual(at(null));
        expect(writtenPlace({ tab: "hash", algorithm: "md5" })).toEqual(AT_HASH);
    });

    it("reads back every place it writes", () => {
        for (const id of ALGORITHMS.map((each) => each.id)) {
            const place = { tab: "algorithms", algorithm: id } as const;
            expect(readPlace(writtenPlace(place))).toEqual(place);
        }
    });
});

describe("TabsModel", () => {
    it("starts where the address says, without touching it or saying anything", () => {
        const { tabs, address, events } = setUp(at("sha256"));
        expect(tabs.view.tab).toBe("algorithms");
        expect(tabs.view.page?.id).toBe("sha256");
        expect(address.written).toEqual([]);
        expect(events).toEqual([]);
        expect(setUp().tabs.view).toMatchObject({ tab: "hash", page: null });
    });

    it("switches tabs from the row of tabs, says so, and keeps the address in step", () => {
        const { tabs, address, events } = setUp();
        tabs.choose("algorithms");
        expect(tabs.view.tab).toBe("algorithms");
        expect(tabs.view.page).toBeNull();
        expect(address.place).toEqual(at(null));
        tabs.choose("algorithms");
        tabs.choose("hash");
        expect(address.place).toEqual(AT_HASH);
        expect(address.written).toHaveLength(2);
        expect(events).toEqual([
            { type: "tab", tab: "algorithms" },
            { type: "tab", tab: "hash" },
        ]);
    });

    it("opens an algorithm's page from where it was asked, once, and goes back to it with the tab", () => {
        const { tabs, address, events } = setUp();
        tabs.explain("sha512-256", "picker");
        tabs.explain("sha512-256", "row");
        expect(tabs.view.tab).toBe("algorithms");
        expect(address.place).toEqual(at("sha512-256"));
        tabs.choose("hash");
        expect(address.place).toEqual(AT_HASH);
        tabs.choose("algorithms");
        expect(tabs.view.page?.id).toBe("sha512-256");
        expect(address.place).toEqual(at("sha512-256"));
        tabs.overview();
        expect(tabs.view.page).toBeNull();
        expect(address.place).toEqual(at(null));
        expect(events).toEqual([
            { type: "explain", algorithm: "sha512-256", placement: "picker" },
            { type: "tab", tab: "hash" },
            { type: "tab", tab: "algorithms" },
        ]);
    });

    it("takes a dropped file only while the hash generator's tab is shown", () => {
        const { tabs } = setUp();
        expect(tabs.view.takesFile).toBe(true);
        tabs.choose("algorithms");
        expect(tabs.view.takesFile).toBe(false);
        tabs.explain("md5", "list");
        expect(tabs.view.takesFile).toBe(false);
        tabs.choose("hash");
        expect(tabs.view.takesFile).toBe(true);
        expect(setUp(at("sha256")).tabs.view.takesFile).toBe(false);
    });

    it("tells those who watch at every change, until they stop", () => {
        const { tabs } = setUp();
        const seen: (AlgorithmId | null)[] = [];
        const stop = tabs.subscribe((view) => seen.push(view.page?.id ?? null));
        tabs.explain("md5", "list");
        stop();
        tabs.explain("sha1", "list");
        expect(seen).toEqual([null, "md5"]);
    });

    it("gives a page its facts, its family by name and the rest of the family in order", () => {
        const { tabs } = setUp(at("sha256"));
        const page = tabs.view.page!;
        expect(page).toMatchObject({ name: "SHA-256", kind: "cryptographic", bits: 256, broken: false });
        expect(page.familyName).toBe("SHA-2");
        expect(page.facts).toMatchObject({ structure: "merkle-damgard", block: 512, rounds: 64 });
        expect(page.siblings.map((each) => each.name)).toEqual([
            "SHA-224",
            "SHA-384",
            "SHA-512",
            "SHA-512/224",
            "SHA-512/256",
        ]);
        tabs.explain("whirlpool", "list");
        expect(tabs.view.page!.siblings).toEqual([]);
    });

    it("lists every algorithm, marking the one explained", () => {
        const { tabs } = setUp(at("crc32"));
        expect(tabs.view.list.map((each) => each.id)).toEqual(ALGORITHMS.map((each) => each.id));
        expect(tabs.view.list.filter((each) => each.current).map((each) => each.id)).toEqual(["crc32"]);
    });

    it("advises SHA-256 for a download, CRC-32 for accidents, and no algorithm here for passwords", () => {
        const advice = Object.fromEntries(
            setUp().tabs.view.advice.map((each) => [each.id, each.algorithms.map((one) => one.name)]),
        );
        expect(advice).toEqual({
            download: ["SHA-256"],
            new: ["SHA-256", "SHA-512", "BLAKE3"],
            errors: ["CRC-32"],
            fast: ["XXH3-128"],
            avoid: ["MD5", "SHA-1"],
            passwords: [],
        });
    });
});
