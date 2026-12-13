// Where the hash generator is: on its own tab, or on the explanations — at one algorithm's page, or at the page about
// hashes in general. The address keeps it (ports.ts; how it is written there is the data layer's), and may name what
// nobody knows: what it names is taken here only if it is known.

import { isAlgorithmId, type AlgorithmId } from "$domain";
import type { Tab } from "./events";
import type { AddressPlace } from "./ports";

/** A tab, and on the explanations the algorithm explained — null for the page about hashes in general. */
export interface Place {
    readonly tab: Tab;
    readonly algorithm: AlgorithmId | null;
}

/** The place the address points at: an algorithm only on the explanations, and only one that is known. */
export function readPlace(written: AddressPlace): Place {
    if (written.tab !== "algorithms") return { tab: "hash", algorithm: null };
    const algorithm = written.algorithm;
    return { tab: "algorithms", algorithm: algorithm !== null && isAlgorithmId(algorithm) ? algorithm : null };
}

/** `place` as the address is to keep it: an algorithm only with the explanations. */
export function writtenPlace(place: Place): AddressPlace {
    return { tab: place.tab, algorithm: place.tab === "algorithms" ? place.algorithm : null };
}
