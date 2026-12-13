// The page's address, through the browser's history. The hash generator's place is two query parameters of its own:
// `?tab=algorithms` opens the explanations and `&algorithm=<id>` one algorithm's page; with no `tab` — or a value it
// does not know — it is the hash generator. They are read, and written without a step in the history — every other
// parameter (the redirects' utm_* among them), the path and the fragment kept. A page that will not let it (a sandboxed
// frame, a document with an opaque origin) throws; the address is then left as it is.

const TAB = "tab";
const ALGORITHM = "algorithm";
/** The value of `tab` that opens the explanations. */
const EXPLANATIONS = "algorithms";

/** The parts of the browser's location and history this uses. */
export interface PageLocation {
    readonly pathname: string;
    readonly search: string;
    readonly hash: string;
}

export interface PageHistory {
    readonly state: unknown;
    replaceState(state: unknown, unused: string, url: string): void;
}

/** A place as the address keeps it — the shape the presentation's Address port gives and takes. */
export interface WrittenPlace {
    readonly tab: "hash" | "algorithms";
    /** The algorithm named, as written; null without one. */
    readonly algorithm: string | null;
}

/** The address of the page — the shape of the presentation's Address port. */
export class BrowserAddress {
    readonly #location: PageLocation;
    readonly #history: PageHistory;

    constructor(location: PageLocation, history: PageHistory) {
        this.#location = location;
        this.#history = history;
    }

    read(): WrittenPlace {
        const params = new URLSearchParams(this.#location.search);
        return { tab: params.get(TAB) === EXPLANATIONS ? "algorithms" : "hash", algorithm: params.get(ALGORITHM) };
    }

    write(place: WrittenPlace): void {
        const params = new URLSearchParams(this.#location.search);
        const set = (name: string, value: string | null) => {
            if (value === null) params.delete(name);
            else params.set(name, value);
        };
        set(TAB, place.tab === "algorithms" ? EXPLANATIONS : null);
        set(ALGORITHM, place.algorithm);
        const query = params.toString();
        const search = query === "" ? "" : `?${query}`;
        if (search === this.#location.search) return;
        try {
            // The page's own state is kept: a router of the page may keep something there.
            this.#history.replaceState(
                this.#history.state,
                "",
                `${this.#location.pathname}${search}${this.#location.hash}`,
            );
        } catch {
            // The page will not let the address change: the tab still opens, only the address stays.
        }
    }
}
