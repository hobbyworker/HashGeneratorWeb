// What someone chose that outlives the page: the algorithms turned on and how values are written. Never the text, a
// file's name, a value or a key.

import { type AlgorithmId, DEFAULT_ALGORITHMS, inOrder } from "./algorithms";
import { type Notation, PLAIN_NOTATION } from "./notation";
import type { LineEnding } from "./text";

export interface Preferences {
    readonly algorithms: readonly AlgorithmId[];
    readonly notation: Notation;
    readonly lineEnding: LineEnding;
}

export const DEFAULT_PREFERENCES: Preferences = {
    algorithms: DEFAULT_ALGORITHMS,
    notation: PLAIN_NOTATION,
    lineEnding: "lf",
};

/** Where preferences are kept. It reads what it can and gives null for nothing kept or nothing it understands. */
export interface PreferencesStore {
    load(): Preferences | null;
    save(preferences: Preferences): void;
    /** Hears preferences saved elsewhere (another tab); gives back what stops it. */
    watch(listener: (preferences: Preferences | null) => void): () => void;
}

/** Keeping preferences. */
export class Keeping {
    readonly #store: PreferencesStore;

    constructor(store: PreferencesStore) {
        this.#store = store;
    }

    /** What was kept, or the defaults. */
    load(): Preferences {
        return settled(this.#store.load());
    }

    save(preferences: Preferences): void {
        this.#store.save(settled(preferences));
    }

    /** Hears preferences saved in another tab. */
    watch(listener: (preferences: Preferences) => void): () => void {
        return this.#store.watch((preferences) => listener(settled(preferences)));
    }
}

/** `preferences` with its algorithms in order and each once — the defaults for none, or for no algorithm at all. */
function settled(preferences: Preferences | null): Preferences {
    if (!preferences) return DEFAULT_PREFERENCES;
    const algorithms = inOrder(preferences.algorithms);
    return { ...preferences, algorithms: algorithms.length ? algorithms : DEFAULT_ALGORITHMS };
}
