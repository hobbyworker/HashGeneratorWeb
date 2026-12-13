// The hashing port in the browser: jobs go to a worker, made the first time one is asked for. If the worker cannot be
// made or fails (a page whose CSP refuses it), the job fails as "engine" and the next one tries a new worker.

import type { HashJob, HashOutcome, Hasher, HashRequest, Progress } from "$domain";
import type { FromWorker, ToWorker } from "./hashing-protocol";
import type { JobResult } from "./job";

/** A worker, as far as the hasher uses it. */
export interface HashWorker {
    onmessage: ((event: MessageEvent<FromWorker>) => void) | null;
    onerror: ((event: ErrorEvent) => void) | null;
    postMessage(message: ToWorker): void;
    terminate(): void;
}

/** The hashing worker, a piece built beside the module and found from it. */
export const spawnHashWorker = (): HashWorker =>
    new Worker(new URL("./worker.ts", import.meta.url), { type: "module", name: "hash-generator" });

interface Waiting {
    readonly resolve: (outcome: HashOutcome) => void;
    readonly progress: Progress;
}

export class WorkerHasher implements Hasher<Blob> {
    readonly #spawn: () => HashWorker;
    #worker: HashWorker | null = null;
    #next = 1;
    readonly #waiting = new Map<number, Waiting>();

    constructor(spawn: () => HashWorker) {
        this.#spawn = spawn;
    }

    start(request: HashRequest<Blob>, progress: Progress): HashJob {
        const id = this.#next++;
        const outcome = new Promise<HashOutcome>((resolve) => this.#waiting.set(id, { resolve, progress }));
        const worker = this.#open();
        if (!worker) this.#settle(id, { kind: "failed", reason: "engine" });
        else worker.postMessage({ type: "start", id, ...request });
        return { outcome, cancel: () => this.#worker?.postMessage({ type: "cancel", id }) };
    }

    /** Stops the worker; jobs under way are cancelled. */
    close(): void {
        this.#worker?.terminate();
        this.#worker = null;
        for (const id of [...this.#waiting.keys()]) this.#settle(id, { kind: "cancelled" });
    }

    #open(): HashWorker | null {
        if (this.#worker) return this.#worker;
        let worker: HashWorker;
        try {
            worker = this.#spawn();
        } catch {
            // The page's CSP (worker-src) refused it.
            return null;
        }
        worker.onmessage = ({ data }) => {
            if (data.type === "progress") this.#waiting.get(data.id)?.progress(data.done, data.total);
            else this.#settle(data.id, outcome(data.result));
        };
        worker.onerror = () => {
            worker.terminate();
            if (this.#worker === worker) this.#worker = null;
            for (const id of [...this.#waiting.keys()]) this.#settle(id, { kind: "failed", reason: "engine" });
        };
        this.#worker = worker;
        return worker;
    }

    #settle(id: number, result: HashOutcome): void {
        this.#waiting.get(id)?.resolve(result);
        this.#waiting.delete(id);
    }
}

function outcome(result: JobResult): HashOutcome {
    return result.kind === "done" ? { kind: "done", digests: new Map(result.digests) } : result;
}
