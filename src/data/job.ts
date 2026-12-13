// One hashing job: what is hashed is read once, a piece at a time, and every piece goes to every algorithm — a file is
// never read once per algorithm, nor held whole in memory.

import type { AlgorithmId, HashFailure } from "$domain";
import { createDigester, createHmac } from "./digesters";

/** How much is read at a time: large enough that each algorithm works long stretches, small enough to hold. */
export const PIECE = 4 * 1024 * 1024;

/** What is hashed, a piece at a time. `next` gives null at the end and throws when it cannot read. */
export interface Pieces {
    readonly total: number;
    next(): Promise<Uint8Array | null>;
}

export type JobResult =
    | { readonly kind: "done"; readonly digests: readonly (readonly [AlgorithmId, Uint8Array])[] }
    | { readonly kind: "cancelled" }
    | { readonly kind: "failed"; readonly reason: HashFailure };

/** A file (or any blob), read a piece at a time. */
export function blobPieces(blob: Blob, size = PIECE): Pieces {
    let at = 0;
    return {
        total: blob.size,
        async next() {
            if (at >= blob.size) return null;
            const piece = new Uint8Array(await blob.slice(at, at + size).arrayBuffer());
            // A read that gives nothing before the end would be asked for again without end.
            if (piece.length === 0) throw new Error("the file gave no bytes before its end");
            at += piece.length;
            return piece;
        },
    };
}

/**
 * Bytes already in memory (a text), a piece at a time. Between pieces it waits for `pause` — a turn of the event loop,
 * in which a cancel can arrive.
 */
export function bytePieces(bytes: Uint8Array, pause: () => Promise<void>, size = PIECE): Pieces {
    let at = 0;
    return {
        total: bytes.length,
        async next() {
            if (at >= bytes.length) return null;
            if (at > 0) await pause();
            const piece = bytes.subarray(at, at + size);
            at += piece.length;
            return piece;
        },
    };
}

/** Hashes `pieces` with each of `algorithms` — HMAC with `key` when there is one — until done or `cancelled`. */
export async function runJob(
    algorithms: readonly AlgorithmId[],
    key: Uint8Array | null,
    pieces: Pieces,
    progress: (done: number, total: number) => void,
    cancelled: () => boolean,
): Promise<JobResult> {
    let digesters;
    try {
        digesters = await Promise.all(algorithms.map((id) => (key ? createHmac(id, key) : createDigester(id))));
    } catch {
        // The hashing library's WebAssembly would not compile — a page whose CSP forbids it. The same answer is given
        // below when an algorithm breaks part-way: a job always ends with a result, never with a throw.
        return { kind: "failed", reason: "engine" };
    }
    let done = 0;
    progress(0, pieces.total);
    for (;;) {
        if (cancelled()) return { kind: "cancelled" };
        let piece;
        try {
            piece = await pieces.next();
        } catch {
            // The file moved, was removed or changed, or the browser refused to read it.
            return { kind: "failed", reason: "unreadable" };
        }
        if (cancelled()) return { kind: "cancelled" };
        if (!piece) break;
        try {
            for (const digester of digesters) digester.update(piece);
        } catch {
            return { kind: "failed", reason: "engine" };
        }
        done += piece.length;
        progress(done, pieces.total);
    }
    try {
        return { kind: "done", digests: algorithms.map((id, at) => [id, digesters[at]!.digest()] as const) };
    } catch {
        return { kind: "failed", reason: "engine" };
    }
}
