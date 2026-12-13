// What the page and the hashing worker say to each other, and the worker's side of it. Jobs run one at a time; a new one
// cancels those before it, which stop at their next piece.

import type { AlgorithmId } from "$domain";
import { blobPieces, bytePieces, type JobResult, runJob } from "./job";

export type ToWorker =
    | {
          readonly type: "start";
          readonly id: number;
          readonly source:
              { readonly kind: "bytes"; readonly bytes: Uint8Array } | { readonly kind: "file"; readonly file: Blob };
          readonly algorithms: readonly AlgorithmId[];
          readonly key: Uint8Array | null;
      }
    | { readonly type: "cancel"; readonly id: number };

export type FromWorker =
    | { readonly type: "progress"; readonly id: number; readonly done: number; readonly total: number }
    | { readonly type: "result"; readonly id: number; readonly result: JobResult };

/** The worker's global scope, as far as hashing uses it. */
export interface WorkerScope {
    addEventListener(type: "message", listener: (event: MessageEvent<ToWorker>) => void): void;
    postMessage(message: FromWorker): void;
}

/** Answers the page's jobs in `scope`. `pause` gives the event loop a turn between pieces of a text. */
export function serveHashing(scope: WorkerScope, pause: () => Promise<void>): void {
    const cancelled = new Set<number>();
    let queue = Promise.resolve();
    let newest = 0;
    scope.addEventListener("message", ({ data }) => {
        if (data.type === "cancel") {
            cancelled.add(data.id);
            return;
        }
        // Each job cancels the one before, which cancelled the one before it.
        if (newest) cancelled.add(newest);
        newest = data.id;
        const { id, source, algorithms, key } = data;
        const pieces = source.kind === "file" ? blobPieces(source.file) : bytePieces(source.bytes, pause);
        queue = queue.then(async () => {
            let result: JobResult;
            try {
                result = await runJob(
                    algorithms,
                    key,
                    pieces,
                    (done, total) => scope.postMessage({ type: "progress", id, done, total }),
                    () => cancelled.has(id),
                );
            } catch {
                // Whatever broke, the page hears of it and the jobs after this one still run.
                result = { kind: "failed", reason: "engine" };
            }
            cancelled.delete(id);
            scope.postMessage({ type: "result", id, result });
        });
    });
}
