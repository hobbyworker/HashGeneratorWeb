// Hashing: what is hashed and how it is asked of the port that does it — a worker in the browser, so the page never
// stops. `F` is the platform's file; the domain only passes it on.

import { type AlgorithmId, algorithm, inOrder } from "./algorithms";
import { type LineEnding, textBytes, utf8 } from "./text";

/** What someone gave to hash: a text as typed, or a file. */
export type Input<F> = { readonly kind: "text"; readonly text: string } | { readonly kind: "file"; readonly file: F };

/** How to hash it. */
export interface HashSettings {
    /** The algorithms turned on. */
    readonly algorithms: readonly AlgorithmId[];
    readonly lineEnding: LineEnding;
    /** The HMAC key as typed — empty for plain hashes. */
    readonly key: string;
}

/** What the port is asked: the bytes or the file, the algorithms in the order shown, and the HMAC key or none. */
export interface HashRequest<F> {
    readonly source:
        { readonly kind: "bytes"; readonly bytes: Uint8Array } | { readonly kind: "file"; readonly file: F };
    readonly algorithms: readonly AlgorithmId[];
    readonly key: Uint8Array | null;
}

/** Why hashing stopped short: the file could not be read (moved, removed, refused), or the hashing could not start. */
export type HashFailure = "unreadable" | "engine";

export type HashOutcome =
    | { readonly kind: "done"; readonly digests: ReadonlyMap<AlgorithmId, Uint8Array> }
    | { readonly kind: "cancelled" }
    | { readonly kind: "failed"; readonly reason: HashFailure };

/** Hears how many bytes of how many have been hashed. */
export type Progress = (done: number, total: number) => void;

/** Hashing under way: what it comes to, and a way to stop it. */
export interface HashJob {
    readonly outcome: Promise<HashOutcome>;
    cancel(): void;
}

/** The port the hashing goes through. One job at a time: starting one cancels the one before. */
export interface Hasher<F> {
    start(request: HashRequest<F>, progress: Progress): HashJob;
    /** Cancels the job under way and lets go of what hashing holds (a worker); a later start takes it up again. */
    close(): void;
}

/** The algorithms that give a value under `settings`, in the order shown: with a key, only those that take one. */
export function computable(settings: Pick<HashSettings, "algorithms" | "key">): AlgorithmId[] {
    const ids = inOrder(settings.algorithms);
    return settings.key ? ids.filter((id) => algorithm(id).hmac) : ids;
}

/** What to ask the port for `input` under `settings`. */
export function hashRequest<F>(input: Input<F>, settings: HashSettings): HashRequest<F> {
    return {
        source:
            input.kind === "text"
                ? { kind: "bytes", bytes: textBytes(input.text, settings.lineEnding) }
                : { kind: "file", file: input.file },
        algorithms: computable(settings),
        key: settings.key ? utf8(settings.key) : null,
    };
}

/** Hashing a text or a file. */
export class Hashing<F> {
    readonly #hasher: Hasher<F>;

    constructor(hasher: Hasher<F>) {
        this.#hasher = hasher;
    }

    /** Starts hashing `input` under `settings`; the job before, if any, is cancelled. */
    start(input: Input<F>, settings: HashSettings, progress: Progress): HashJob {
        return this.#hasher.start(hashRequest(input, settings), progress);
    }

    /** Stops hashing for good — the page is leaving. */
    close(): void {
        this.#hasher.close();
    }
}
