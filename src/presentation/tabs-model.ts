// The tabs: the hash generator, and the algorithms explained — which tab is open, which algorithm's page, and what that
// page shows. It keeps the address in step, and says when someone chose a tab or opened an explanation. No words, no DOM.

import {
    ALGORITHMS,
    algorithm,
    FAMILY_NAMES,
    factsOf,
    membersOf,
    type AlgorithmId,
    type AlgorithmKind,
    type Facts,
} from "$domain";
import { readPlace, writtenPlace, type Place } from "./address";
import type { ExplainPlacement, HashEvent, Tab } from "./events";
import type { Address } from "./ports";

/** An algorithm, by name. */
export interface Named {
    readonly id: AlgorithmId;
    readonly name: string;
}

/** One algorithm's page. */
export interface AlgorithmPage extends Named {
    readonly kind: AlgorithmKind;
    readonly bits: number;
    readonly broken: boolean;
    readonly hmac: boolean;
    readonly facts: Facts;
    readonly familyName: string;
    /** The others of its family, in the order shown; none for an algorithm alone in its family. */
    readonly siblings: readonly Named[];
}

/** An algorithm in the explanations' list. */
export interface ListEntry extends Named {
    readonly kind: AlgorithmKind;
    /** Its page is the one shown. */
    readonly current: boolean;
}

/** What the page about hashes in general advises, each piece with the algorithms it names. */
export type AdviceId = "download" | "new" | "errors" | "fast" | "avoid" | "passwords";

export interface Advice {
    readonly id: AdviceId;
    readonly algorithms: readonly Named[];
}

export interface TabsView {
    readonly tab: Tab;
    /** A file dropped on the hash generator is taken: its tab is the one shown. On the explanations it is left alone. */
    readonly takesFile: boolean;
    /** The algorithm explained; null for the page about hashes in general. */
    readonly page: AlgorithmPage | null;
    readonly list: readonly ListEntry[];
    readonly advice: readonly Advice[];
}

/**
 * What to choose: a downloaded file is checked with the algorithm its page names (SHA-256 if none); a new value is best
 * a SHA-2 or BLAKE3; accidents alone are caught by CRC-32 (the value of zip and PNG); many files are compared fastest by
 * XXH3-128; MD5 and SHA-1 only to match old values; and passwords by none of these.
 */
const ADVICE: readonly { readonly id: AdviceId; readonly algorithms: readonly AlgorithmId[] }[] = [
    { id: "download", algorithms: ["sha256"] },
    { id: "new", algorithms: ["sha256", "sha512", "blake3"] },
    { id: "errors", algorithms: ["crc32"] },
    { id: "fast", algorithms: ["xxh3-128"] },
    { id: "avoid", algorithms: ["md5", "sha1"] },
    { id: "passwords", algorithms: [] },
];

const named = (id: AlgorithmId): Named => ({ id, name: algorithm(id).name });

type Listener = (view: TabsView) => void;
type EventListener = (event: HashEvent) => void;

export class TabsModel {
    readonly #address: Address;
    readonly #listeners = new Set<Listener>();
    readonly #eventListeners = new Set<EventListener>();
    #place: Place;
    #view: TabsView;

    constructor(address: Address) {
        this.#address = address;
        this.#place = readPlace(address.read());
        this.#view = this.#viewNow();
    }

    get view(): TabsView {
        return this.#view;
    }

    /** `run` now, and at every change until the returned function is called — the store contract Svelte reads. */
    subscribe(run: Listener): () => void {
        run(this.#view);
        this.#listeners.add(run);
        return () => {
            this.#listeners.delete(run);
        };
    }

    /** `listener` hears each thing that happens, until the returned function is called. */
    onEvent(listener: EventListener): () => void {
        this.#eventListeners.add(listener);
        return () => {
            this.#eventListeners.delete(listener);
        };
    }

    /** A tab chosen in the row of tabs. The explanations open at the algorithm they showed last. */
    choose(tab: Tab): void {
        if (tab === this.#place.tab) return;
        this.#go({ ...this.#place, tab });
        this.#emit({ type: "tab", tab });
    }

    /** Opens the page of `id`, from `placement`. */
    explain(id: AlgorithmId, placement: ExplainPlacement): void {
        if (this.#place.tab === "algorithms" && this.#place.algorithm === id) return;
        this.#go({ tab: "algorithms", algorithm: id });
        this.#emit({ type: "explain", algorithm: id, placement });
    }

    /** Opens the page about hashes in general. */
    overview(): void {
        if (this.#place.tab === "algorithms" && this.#place.algorithm === null) return;
        this.#go({ tab: "algorithms", algorithm: null });
    }

    #go(place: Place): void {
        this.#place = place;
        this.#address.write(writtenPlace(place));
        this.#view = this.#viewNow();
        for (const listener of this.#listeners) listener(this.#view);
    }

    #emit(event: HashEvent): void {
        for (const listener of this.#eventListeners) listener(event);
    }

    #viewNow(): TabsView {
        const current = this.#place.algorithm;
        return {
            tab: this.#place.tab,
            takesFile: this.#place.tab === "hash",
            page: current === null ? null : pageOf(current),
            list: ALGORITHMS.map((each) => ({
                id: each.id,
                name: each.name,
                kind: each.kind,
                current: each.id === current,
            })),
            advice: ADVICE.map((each) => ({ id: each.id, algorithms: each.algorithms.map(named) })),
        };
    }
}

function pageOf(id: AlgorithmId): AlgorithmPage {
    const each = algorithm(id);
    const facts = factsOf(id);
    return {
        id,
        name: each.name,
        kind: each.kind,
        bits: each.bits,
        broken: each.broken,
        hmac: each.hmac,
        facts,
        familyName: FAMILY_NAMES[facts.family],
        siblings: membersOf(facts.family)
            .filter((other) => other !== id)
            .map(named),
    };
}
