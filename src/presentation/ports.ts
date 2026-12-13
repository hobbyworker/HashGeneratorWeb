// What the page asks of the outside, beyond the domain's use cases: to copy, and to count time. The data layer
// implements these by their shape — it cannot import this layer — and the composition root's compiler checks they fit.

import type { Tab } from "./events";

/** Puts text on the clipboard. */
export interface Clipboard {
    /**
     * Copies `text`, saying whether the browser let it. Called inside the press that asked for it, before anything is
     * awaited — browsers copy only in the turn of the user's action. It never rejects: a refusal comes back as false.
     */
    write(text: string): Promise<boolean>;
}

/** The page's own time: when a notice goes away, when typing has settled. */
export interface Timers {
    /** Runs `run` after `ms` milliseconds; gives back what stops it (harmless after it ran). */
    after(ms: number, run: () => void): () => void;
}

/** A place as the address keeps it: the tab, and the algorithm named there — which may be one nobody knows. */
export interface AddressPlace {
    readonly tab: Tab;
    /** The algorithm the address names, as written there; null without one. */
    readonly algorithm: string | null;
}

/** The page's address — the hash generator keeps its place there, in parameters of its own, and touches no other. */
export interface Address {
    /** The place the address says. */
    read(): AddressPlace;
    /**
     * Writes `place`, every other parameter left as it is, without a step in the history (Back goes to the page before,
     * not to the tab before). It never throws: a page that will not let it is left as it is.
     */
    write(place: AddressPlace): void;
}
