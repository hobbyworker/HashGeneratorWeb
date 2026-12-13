// Stand-ins for the ports the presentation's model is given, made to behave as the browser's do: a hasher that finishes
// when a test says, a clock a test moves, storage in memory, a clipboard that says yes or no, an address in memory.

import {
    ALGORITHMS,
    Hashing,
    Keeping,
    type AlgorithmId,
    type Hasher,
    type HashJob,
    type HashOutcome,
    type HashRequest,
    type Preferences,
    type PreferencesStore,
    type Progress,
} from "$domain";
import { HashModel, type Address, type AddressPlace, type Clipboard, type HashEvent, type Timers } from "$presentation";

export interface FakeFile {
    readonly name: string;
    readonly size: number;
}

export interface Started {
    readonly request: HashRequest<FakeFile>;
    readonly progress: Progress;
    cancelled: boolean;
    finish(outcome: HashOutcome): void;
}

/** A made-up value of `id`, as long as its real one; `salt` tells inputs apart. */
export function fake(id: AlgorithmId, salt: number): Uint8Array {
    const at = ALGORITHMS.findIndex((each) => each.id === id);
    return new Uint8Array(ALGORITHMS[at]!.bits / 8).fill((at * 7 + salt) & 0xff);
}

/** Lets the promises settled so far run their callbacks. */
export const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

export class FakeHasher implements Hasher<FakeFile> {
    readonly started: Started[] = [];
    closed = false;

    close(): void {
        this.closed = true;
    }

    start(request: HashRequest<FakeFile>, progress: Progress): HashJob {
        let finish: (outcome: HashOutcome) => void = () => {};
        const outcome = new Promise<HashOutcome>((resolve) => {
            finish = resolve;
        });
        const job: Started = { request, progress, cancelled: false, finish };
        this.started.push(job);
        return {
            outcome,
            cancel: () => {
                job.cancelled = true;
                finish({ kind: "cancelled" });
            },
        };
    }

    get last(): Started {
        return this.started.at(-1)!;
    }

    /** Finishes `job` with made-up values of what it was asked. */
    async done(salt = 0, job = this.last): Promise<void> {
        const digests = new Map(job.request.algorithms.map((id) => [id, fake(id, salt)] as const));
        job.finish({ kind: "done", digests });
        await flush();
    }
}

export class FakeTimers implements Timers {
    now = 0;
    readonly #queue: { at: number; run: () => void; live: boolean }[] = [];

    after(ms: number, run: () => void): () => void {
        const timer = { at: this.now + ms, run, live: true };
        this.#queue.push(timer);
        return () => {
            timer.live = false;
        };
    }

    advance(ms: number): void {
        const end = this.now + ms;
        for (;;) {
            const due = this.#queue.filter((each) => each.live && each.at <= end).sort((a, b) => a.at - b.at)[0];
            if (!due) break;
            due.live = false;
            this.now = due.at;
            due.run();
        }
        this.now = end;
    }
}

export class MemoryStore implements PreferencesStore {
    kept: Preferences | null;
    listener: ((preferences: Preferences | null) => void) | null = null;

    constructor(kept: Preferences | null = null) {
        this.kept = kept;
    }

    load(): Preferences | null {
        return this.kept;
    }

    save(preferences: Preferences): void {
        this.kept = preferences;
    }

    watch(listener: (preferences: Preferences | null) => void): () => void {
        this.listener = listener;
        return () => {
            this.listener = null;
        };
    }
}

export class FakeClipboard implements Clipboard {
    readonly texts: string[] = [];
    allow = true;

    write(text: string): Promise<boolean> {
        this.texts.push(text);
        return Promise.resolve(this.allow);
    }
}

export function setUp(kept: Preferences | null = null) {
    const hasher = new FakeHasher();
    const timers = new FakeTimers();
    const store = new MemoryStore(kept);
    const clipboard = new FakeClipboard();
    const model = new HashModel(new Hashing(hasher), new Keeping(store), clipboard, timers);
    const events: HashEvent[] = [];
    model.onEvent((event) => events.push(event));
    return { hasher, timers, store, clipboard, model, events };
}

/** The page's address in memory — the place it keeps, and each one it was given to write. */
export class MemoryAddress implements Address {
    readonly written: AddressPlace[] = [];
    place: AddressPlace;

    constructor(place: AddressPlace = { tab: "hash", algorithm: null }) {
        this.place = place;
    }

    read(): AddressPlace {
        return this.place;
    }

    write(place: AddressPlace): void {
        this.written.push(place);
        this.place = place;
    }
}
